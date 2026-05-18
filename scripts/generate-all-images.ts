import { createWriteStream, existsSync, mkdirSync, rmSync, statSync } from "node:fs";
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { artists } from "../data/artists";

type ProviderId = "openrouter" | "hiapi-chat";

type ProviderConfig = {
  id: ProviderId;
  model: string;
  concurrency: number;
  timeout: number;
  attempts: number;
  envName: string;
};

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = join(rootDir, "public", "generated");
const logDir = join(rootDir, "logs");
const tsxBin = join(rootDir, "node_modules", ".bin", "tsx");
const staleLockMs = 20 * 60 * 1000;
const args = new Map(
  process.argv.slice(2).map((arg) => {
    const [key, value = "true"] = arg.replace(/^--/, "").split("=");
    return [key, value];
  })
);

const allProviderConfigs = [
  {
    id: "openrouter",
    model: args.get("openrouter-model") || "openai/gpt-5.4-image-2",
    concurrency: numberArg("openrouter-concurrency", 2),
    timeout: numberArg("openrouter-timeout", 300_000),
    attempts: numberArg("openrouter-attempts", numberArg("attempts", 1)),
    envName: "OPENROUTER_API_KEY"
  },
  {
    id: "hiapi-chat",
    model: args.get("hiapi-model") || "gpt-image-2",
    concurrency: numberArg("hiapi-concurrency", 2),
    timeout: numberArg("hiapi-timeout", 180_000),
    attempts: numberArg("hiapi-attempts", numberArg("attempts", 1)),
    envName: "HIAPI_API_KEY"
  }
] satisfies ProviderConfig[];
const providerConfigs = allProviderConfigs.filter((provider) => provider.concurrency > 0);

const maxArtists = numberArg("limit", Number.POSITIVE_INFINITY);
const offset = numberArg("offset", 0);
const logPath = join(logDir, `generate-all-${new Date().toISOString().replace(/[:.]/g, "-")}.log`);

mkdirSync(outputDir, { recursive: true });
mkdirSync(logDir, { recursive: true });

const logStream = createWriteStream(logPath, { flags: "a" });
const missing = artists
  .filter((artist) => !existsSync(outputPathFor(artist.id)))
  .slice(offset, Number.isFinite(maxArtists) ? offset + maxArtists : undefined);
const pending = [...missing];
const inFlight = new Set<string>();
const completed = new Set<string>();
const exhausted = new Map<string, string[]>();
const failures = new Map<string, Set<ProviderId>>();
const disabledProviders = new Map<ProviderId, string>();

let usableProviders: ProviderConfig[] = [];

main().catch((error) => {
  log(error instanceof Error ? error.stack || error.message : String(error));
  logStream.end();
  process.exitCode = 1;
});

async function main() {
  if (missing.length === 0) {
    log("No missing images.");
    logStream.end();
    return;
  }

  usableProviders = providerConfigs.filter((provider) => {
    if (process.env[provider.envName]) {
      return true;
    }
    log(`Skip provider ${provider.id}: missing ${provider.envName}.`);
    return false;
  });

  if (usableProviders.length === 0) {
    throw new Error("No usable providers. Export OPENROUTER_API_KEY and/or HIAPI_API_KEY.");
  }

  log(`Generate all started.`);
  log(`Missing images: ${missing.length}.`);
  log(
    `Providers: ${usableProviders
      .map((provider) => `${provider.id}x${provider.concurrency}, attempts=${provider.attempts}`)
      .join("; ")}.`
  );
  log(`Log file: ${logPath}`);

  await Promise.all(
    usableProviders.flatMap((provider) =>
      Array.from({ length: provider.concurrency }, (_, index) => runWorker(provider, index + 1))
    )
  );

  log(`Generate all finished.`);
  log(`Completed this run: ${completed.size}.`);
  log(`Still missing/exhausted: ${exhausted.size}.`);

  if (exhausted.size > 0) {
    for (const [id, reasons] of exhausted.entries()) {
      log(`EXHAUSTED ${id}: ${reasons.join(" | ")}`);
    }
  }

  logStream.end();
}

function numberArg(name: string, fallback: number) {
  if (!args.has(name)) {
    return fallback;
  }

  const value = Number(args.get(name));
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`--${name} must be a non-negative number.`);
  }
  return value;
}

function outputPathFor(id: string) {
  return join(outputDir, `${id}.webp`);
}

function lockPathFor(id: string) {
  return join(outputDir, `${id}.lock`);
}

function log(message: string) {
  const line = `[${new Date().toISOString()}] ${message}`;
  console.log(line);
  logStream.write(`${line}\n`);
}

function takeNext(provider: ProviderId) {
  if (disabledProviders.has(provider)) {
    return null;
  }

  for (let index = 0; index < pending.length; index += 1) {
    const artist = pending[index];
    if (inFlight.has(artist.id)) {
      continue;
    }
    if (failures.get(artist.id)?.has(provider)) {
      continue;
    }
    if (isLocked(artist.id)) {
      continue;
    }

    pending.splice(index, 1);
    inFlight.add(artist.id);
    return artist;
  }

  return null;
}

function isLocked(id: string) {
  const lockPath = lockPathFor(id);
  if (!existsSync(lockPath)) {
    return false;
  }

  try {
    const stat = statSync(lockPath);
    if (Date.now() - stat.mtimeMs > staleLockMs) {
      rmSync(lockPath, { recursive: true, force: true });
      return false;
    }
  } catch {
    return false;
  }

  return true;
}

function allWorkDone() {
  return pending.length === 0 && inFlight.size === 0;
}

function hasRemainingProvider(id: string) {
  const failed = failures.get(id) || new Set<ProviderId>();
  return usableProviders.some((provider) => !failed.has(provider.id) && !disabledProviders.has(provider.id));
}

async function runWorker(provider: ProviderConfig, workerIndex: number) {
  while (true) {
    if (disabledProviders.has(provider.id)) {
      return;
    }

    const artist = takeNext(provider.id);

    if (!artist) {
      if (allWorkDone()) {
        return;
      }
      await sleep(2000);
      continue;
    }

    try {
      log(`START ${provider.id}#${workerIndex} ${artist.id} ${artist.displayName}`);
      const result = await runSingle(provider, artist.id);

      if (existsSync(outputPathFor(artist.id))) {
        completed.add(artist.id);
        log(`DONE ${provider.id}#${workerIndex} ${artist.id}`);
      } else {
        throw new Error(result || "command ended but output file was not created");
      }
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      log(`FAIL ${provider.id}#${workerIndex} ${artist.id}: ${reason.slice(0, 500)}`);

      const failed = failures.get(artist.id) || new Set<ProviderId>();
      failed.add(provider.id);
      failures.set(artist.id, failed);

      if (isPermanentProviderError(provider.id, reason) && !disabledProviders.has(provider.id)) {
        disabledProviders.set(provider.id, reason);
        log(`DISABLE ${provider.id}: ${reason.slice(0, 500)}`);
      }

      if (hasRemainingProvider(artist.id)) {
        pending.push(artist);
      } else {
        exhausted.set(artist.id, Array.from(failed).map((item) => `${item} failed`));
      }
    } finally {
      inFlight.delete(artist.id);
      logProgress();
    }
  }
}

function isPermanentProviderError(provider: ProviderId, reason: string) {
  if (/missing .*api_key/i.test(reason) || /\b401\b/.test(reason)) {
    return true;
  }

  if (provider === "openrouter") {
    return /not available in your region/i.test(reason);
  }

  return false;
}

function logProgress() {
  log(
    `PROGRESS completed=${completed.size} pending=${pending.length} inFlight=${inFlight.size} exhausted=${exhausted.size} disabled=${
      disabledProviders.size ? Array.from(disabledProviders.keys()).join(",") : "none"
    }`
  );
}

async function runSingle(provider: ProviderConfig, id: string) {
  const childArgs = [
    "scripts/generate-images.ts",
    `--provider=${provider.id}`,
    `--model=${provider.model}`,
    `--ids=${id}`,
    `--attempts=${provider.attempts}`,
    `--timeout=${provider.timeout}`,
    "--concurrency=1",
    "--stop-on-error=true"
  ];

  return new Promise<string>((resolve, reject) => {
    let output = "";
    const child = spawn(tsxBin, childArgs, {
      cwd: rootDir,
      env: process.env,
      stdio: ["ignore", "pipe", "pipe"]
    });

    child.stdout.on("data", (chunk) => {
      const text = String(chunk);
      output += text;
      logStream.write(text);
    });

    child.stderr.on("data", (chunk) => {
      const text = String(chunk);
      output += text;
      logStream.write(text);
    });

    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve(output.trim());
      } else {
        reject(new Error(output.trim() || `generate-images exited with ${code}`));
      }
    });
  });
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
