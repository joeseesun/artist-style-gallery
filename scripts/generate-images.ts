import { existsSync, mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { artists, getPrompt, siteConfig } from "../data/artists";

type HiApiContentPart = {
  type?: string;
  text?: string;
  image_url?: {
    url?: string;
  };
};

type HiApiResponse = {
  choices?: Array<{
    message?: {
      content?: string | HiApiContentPart[];
    };
  }>;
};

type OpenAiImagesResponse = {
  data?: Array<{
    b64_json?: string;
    url?: string;
    revised_prompt?: string;
  }>;
};

type ExtractedImage =
  | {
      kind: "url";
      value: string;
    }
  | {
      kind: "data";
      mimeType: string;
      base64: string;
    };

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = join(rootDir, "public", "generated");
const staleLockMs = 20 * 60 * 1000;
const args = new Map(
  process.argv.slice(2).map((arg) => {
    const [key, value = "true"] = arg.replace(/^--/, "").split("=");
    return [key, value];
  })
);
const limit = args.has("limit") ? Number(args.get("limit")) : artists.length;
const offset = args.has("offset") ? Number(args.get("offset")) : 0;
const webpQuality = args.has("quality") ? String(args.get("quality")) : "82";
const stopOnError = args.get("stop-on-error") === "true";
const force = args.get("force") === "true";
const attempts = args.has("attempts") ? Number(args.get("attempts")) : 3;
const timeoutMs = args.has("timeout") ? Number(args.get("timeout")) : 180_000;
const concurrency = args.has("concurrency") ? Number(args.get("concurrency")) : 1;
const provider = args.get("provider") || "hiapi-chat";
const model = args.get("model") || (provider === "tuzi" ? "gpt-image-2" : "gpt-image-2");
const ids = args
  .get("ids")
  ?.split(",")
  .map((id) => id.trim())
  .filter(Boolean);

const providerConfig = resolveProviderConfig(provider);

if (!Number.isInteger(limit) || limit < 1) {
  throw new Error("--limit must be a positive integer.");
}

if (!Number.isInteger(offset) || offset < 0) {
  throw new Error("--offset must be a non-negative integer.");
}

if (!Number.isInteger(attempts) || attempts < 1) {
  throw new Error("--attempts must be a positive integer.");
}

if (!Number.isInteger(timeoutMs) || timeoutMs < 1_000) {
  throw new Error("--timeout must be an integer greater than or equal to 1000.");
}

if (!Number.isInteger(concurrency) || concurrency < 1) {
  throw new Error("--concurrency must be a positive integer.");
}

mkdirSync(outputDir, { recursive: true });

function resolveProviderConfig(providerId: string) {
  if (providerId === "tuzi") {
    return {
      id: "tuzi",
      baseUrl: (process.env.TUZI_BASE_URL || "https://api.tu-zi.com/v1").replace(/\/+$/, ""),
      apiKey: process.env.TUZI_API_KEY || ""
    };
  }

  if (providerId === "hiapi-chat") {
    return {
      id: "hiapi-chat",
      baseUrl: (process.env.HIAPI_BASE_URL || "https://api.hiapi.ai/v1").replace(/\/+$/, ""),
      apiKey: process.env.HIAPI_API_KEY || ""
    };
  }

  if (providerId === "openrouter") {
    return {
      id: "openrouter",
      baseUrl: (process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1").replace(/\/+$/, ""),
      apiKey: process.env.OPENROUTER_API_KEY || ""
    };
  }

  if (providerId === "shengsuanyun") {
    return {
      id: "shengsuanyun",
      baseUrl: (process.env.SHENGSUANYUN_BASE_URL || "https://router.shengsuanyun.com/api/v1").replace(/\/+$/, ""),
      apiKey: process.env.SHENGSUANYUN_API_KEY || ""
    };
  }

  throw new Error(
    `Unknown provider: ${providerId}. Use --provider=hiapi-chat, --provider=tuzi, --provider=openrouter, or --provider=shengsuanyun.`
  );
}

if (!providerConfig.apiKey) {
  const envName =
    providerConfig.id === "tuzi"
      ? "TUZI_API_KEY"
      : providerConfig.id === "openrouter"
        ? "OPENROUTER_API_KEY"
        : providerConfig.id === "shengsuanyun"
          ? "SHENGSUANYUN_API_KEY"
        : "HIAPI_API_KEY";
  throw new Error(`Missing ${envName}. Export it before running this provider.`);
}

function extractImage(response: HiApiResponse): ExtractedImage {
  const content = response.choices?.[0]?.message?.content;

  if (Array.isArray(content)) {
    const imagePart = content.find((part) => part.image_url?.url || part.type?.includes("image"));
    if (imagePart?.image_url?.url) {
      return parseImageReference(imagePart.image_url.url);
    }

    const textReference = content.find((part) => part.text?.includes("http") || part.text?.includes("data:image"))?.text;
    if (textReference) {
      return parseImageReference(textReference);
    }
  }

  if (typeof content === "string") {
    return parseImageReference(content);
  }

  throw new Error(`No image reference found in HiAPI response: ${JSON.stringify(response).slice(0, 600)}`);
}

function extractOpenAiImage(response: OpenAiImagesResponse): ExtractedImage {
  const payload = response.data?.[0];
  if (!payload) {
    throw new Error(`No image data found in image response: ${JSON.stringify(response).slice(0, 600)}`);
  }

  if (payload.b64_json) {
    return {
      kind: "data",
      mimeType: "image/png",
      base64: payload.b64_json
    };
  }

  if (payload.url) {
    return parseImageReference(payload.url);
  }

  throw new Error(`No image URL or base64 found in image response: ${JSON.stringify(response).slice(0, 600)}`);
}

function parseImageReference(value: string): ExtractedImage {
  const dataUri = value.match(/data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)/);
  if (dataUri) {
    return {
      kind: "data",
      mimeType: dataUri[1],
      base64: dataUri[2]
    };
  }

  const match = value.match(/https?:\/\/[^\s)"']+/);
  if (!match) {
    throw new Error(`No image URL or data URI found in response content: ${value.slice(0, 300)}`);
  }

  return {
    kind: "url",
    value: match[0]
  };
}

async function requestImage(prompt: string) {
  if (providerConfig.id === "tuzi") {
    return requestOpenAiCompatibleImage(prompt);
  }

  if (providerConfig.id === "openrouter") {
    return requestOpenRouterImage(prompt);
  }

  if (providerConfig.id === "shengsuanyun") {
    return requestShengsuanyunImage(prompt);
  }

  return requestHiApiChatImage(prompt);
}

async function requestHiApiChatImage(prompt: string) {
  const response = await fetch(`${providerConfig.baseUrl}/chat/completions`, {
    method: "POST",
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      Authorization: `Bearer ${providerConfig.apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      stream: false,
      messages: [{ role: "user", content: prompt }],
      extra_body: {
        google: {
          image_config: { aspect_ratio: "1:1", image_size: "1K" }
        }
      }
    })
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`HiAPI request failed with ${response.status}: ${body.slice(0, 800)}`);
  }

  return extractImage((await response.json()) as HiApiResponse);
}

async function requestOpenRouterImage(prompt: string) {
  const response = await fetch(`${providerConfig.baseUrl}/chat/completions`, {
    method: "POST",
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      Authorization: `Bearer ${providerConfig.apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:3057",
      "X-Title": siteConfig.name
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
      modalities: ["image", "text"]
    })
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`OpenRouter request failed with ${response.status}: ${body.slice(0, 800)}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{
      message?: {
        images?: Array<{
          image_url?: { url?: string };
          imageUrl?: { url?: string };
        }>;
      };
    }>;
  };
  const imageUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url || data.choices?.[0]?.message?.images?.[0]?.imageUrl?.url;

  if (!imageUrl) {
    throw new Error(`No image found in OpenRouter response: ${JSON.stringify(data).slice(0, 600)}`);
  }

  return parseImageReference(imageUrl);
}

async function requestShengsuanyunImage(prompt: string) {
  const createResponse = await fetch(`${providerConfig.baseUrl}/tasks/generations`, {
    method: "POST",
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      Authorization: `Bearer ${providerConfig.apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      background: "auto",
      model,
      moderation: "auto",
      n: 1,
      output_compression: 100,
      prompt,
      quality: "auto",
      size: "1024x1024"
    })
  });

  if (!createResponse.ok) {
    const body = await createResponse.text();
    throw new Error(`Shengsuanyun task create failed with ${createResponse.status}: ${body.slice(0, 800)}`);
  }

  const created = (await createResponse.json()) as {
    data?: {
      request_id?: string;
      status?: string;
    };
  };
  const requestId = created.data?.request_id;
  if (!requestId) {
    throw new Error(`No request_id found in Shengsuanyun response: ${JSON.stringify(created).slice(0, 600)}`);
  }

  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    await new Promise((resolve) => setTimeout(resolve, 5000));

    const pollResponse = await fetch(`${providerConfig.baseUrl}/tasks/generations/${requestId}`, {
      headers: { Authorization: `Bearer ${providerConfig.apiKey}` },
      signal: AbortSignal.timeout(30000)
    });

    if (!pollResponse.ok) {
      const body = await pollResponse.text();
      throw new Error(`Shengsuanyun task poll failed with ${pollResponse.status}: ${body.slice(0, 800)}`);
    }

    const task = (await pollResponse.json()) as {
      data?: {
        status?: string;
        fail_reason?: string;
        progress?: string;
        data?: {
          image_urls?: string[];
        };
      };
    };
    const status = String(task.data?.status || "").toUpperCase();
    const imageUrl = task.data?.data?.image_urls?.[0];

    if (imageUrl) {
      return parseImageReference(imageUrl);
    }

    if (["FAILED", "FAILURE", "CANCELED", "CANCELLED"].includes(status)) {
      throw new Error(`Shengsuanyun task failed: ${task.data?.fail_reason || status}`);
    }
  }

  throw new Error(`Shengsuanyun task timed out after ${timeoutMs}ms.`);
}

async function requestOpenAiCompatibleImage(prompt: string) {
  const response = await fetch(`${providerConfig.baseUrl}/images/generations`, {
    method: "POST",
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      Authorization: `Bearer ${providerConfig.apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      prompt,
      n: 1,
      size: "1024x1024",
      response_format: "b64_json"
    })
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Image request failed with ${response.status}: ${body.slice(0, 800)}`);
  }

  return extractOpenAiImage((await response.json()) as OpenAiImagesResponse);
}

async function saveImage(image: ExtractedImage, outputPath: string) {
  if (image.kind === "data") {
    writeFileSync(outputPath, Buffer.from(image.base64, "base64"));
    return;
  }

  await downloadImage(image.value, outputPath);
}

async function downloadImage(url: string, outputPath: string) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Image download failed with ${response.status}: ${await response.text()}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  writeFileSync(outputPath, buffer);
}

function convertToWebp(inputPath: string, outputPath: string) {
  execFileSync("cwebp", ["-quiet", "-q", webpQuality, inputPath, "-o", outputPath], {
    stdio: "inherit"
  });
}

async function withRetry<T>(task: () => Promise<T>, label: string, attempts = 3): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await task();
    } catch (error) {
      lastError = error;
      if (attempt < attempts) {
        const delay = attempt * 2500;
        console.warn(`${label} failed on attempt ${attempt}. Retrying in ${delay}ms.`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
}

async function generateArtist(artist: (typeof artists)[number]) {
  const outputPath = join(outputDir, `${artist.id}.webp`);
  const tempPath = join(outputDir, `${artist.id}.tmp.png`);
  const lockPath = join(outputDir, `${artist.id}.lock`);

  if (existsSync(outputPath) && !force) {
    console.log(`Skip ${artist.displayName}: already generated.`);
    return null;
  }

  const releaseLock = await acquireGenerationLock(lockPath, outputPath, artist.displayName);
  if (!releaseLock) {
    return null;
  }

  const prompt = getPrompt(artist.name);
  console.log(`Generate ${artist.displayName} via ${providerConfig.id}: ${prompt}`);

  try {
    await withRetry(async () => {
      try {
        const image = await requestImage(prompt);
        await saveImage(image, tempPath);
        convertToWebp(tempPath, outputPath);
      } finally {
        rmSync(tempPath, { force: true });
      }
    }, artist.displayName, attempts);
    console.log(`Saved ${artist.displayName}: ${outputPath}`);
    return null;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const failure = `${artist.displayName}: ${message}`;
    console.error(`Skip ${failure}`);

    if (stopOnError) {
      throw error;
    }

    return failure;
  } finally {
    releaseLock();
  }
}

async function acquireGenerationLock(lockPath: string, outputPath: string, displayName: string) {
  while (true) {
    if (existsSync(outputPath) && !force) {
      console.log(`Skip ${displayName}: already generated.`);
      return null;
    }

    try {
      mkdirSync(lockPath);
      writeFileSync(join(lockPath, "owner.txt"), `${process.pid}\n${new Date().toISOString()}\n`);
      return () => rmSync(lockPath, { recursive: true, force: true });
    } catch (error) {
      if (!isFileExistsError(error)) {
        throw error;
      }

      clearStaleLock(lockPath);
      if (!existsSync(lockPath)) {
        continue;
      }

      console.log(`Wait ${displayName}: another worker is generating it.`);
      await waitForExistingGeneration(lockPath, outputPath);
    }
  }
}

async function waitForExistingGeneration(lockPath: string, outputPath: string) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs + 30_000) {
    if (existsSync(outputPath)) {
      return;
    }

    if (!existsSync(lockPath)) {
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 2500));
  }
}

function clearStaleLock(lockPath: string) {
  try {
    const stat = statSync(lockPath);
    if (Date.now() - stat.mtimeMs > staleLockMs) {
      rmSync(lockPath, { recursive: true, force: true });
    }
  } catch {
    // Lock disappeared between existence checks.
  }
}

function isFileExistsError(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "EEXIST";
}

async function runQueue<T, R>(items: T[], worker: (item: T) => Promise<R>) {
  const results: R[] = [];
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < items.length) {
      const item = items[nextIndex];
      nextIndex += 1;
      results.push(await worker(item));
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, runWorker));
  return results;
}

async function main() {
  const artistById = new Map(artists.map((artist) => [artist.id, artist]));
  const selectedArtists = ids
    ? ids.map((id) => {
        const artist = artistById.get(id);
        if (!artist) {
          throw new Error(`Unknown artist id: ${id}`);
        }
        return artist;
      })
    : artists.slice(offset, offset + limit);
  const results = await runQueue(selectedArtists, generateArtist);
  const failures = results.filter((result): result is string => typeof result === "string");

  if (failures.length > 0) {
    console.warn(`Done with ${failures.length} failed image(s):`);
    for (const failure of failures) {
      console.warn(`- ${failure}`);
    }
    return;
  }

  console.log("Done.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
