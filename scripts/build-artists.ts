import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const sourcePath = "/Users/joe/Downloads/1260位绘图艺术家名单.md";
const targetCount = 500;
const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = join(rootDir, "data", "artists.generated.ts");

type SourceArtist = {
  order: number;
  raw: string;
  name: string;
  chineseName: string;
  bold: boolean;
  movement: string;
  movementZh: string;
  isOther: boolean;
  key: string;
};

const chineseNameOverrides: Record<string, string> = {
  "a. j. casson": "A. J. 卡森",
  "a j casson": "A. J. 卡森",
  "abbott fuller graves": "阿博特·富勒·格雷夫斯",
  "adrian tomine": "阿德里安·托米内",
  "afarin sajedi": "阿法琳·萨杰迪",
  "agnes martin": "艾格尼丝·马丁",
  "agnès varda": "阿涅斯·瓦尔达",
  "agnes varda": "阿涅斯·瓦尔达",
  "akos major": "阿科斯·马约尔",
  "albert benois": "阿尔伯特·贝努瓦",
  "albert joseph moore": "阿尔伯特·约瑟夫·摩尔",
  "albert uderzo": "阿尔贝·乌德佐",
  "alberto giacometti": "阿尔贝托·贾科梅蒂",
  "aleksandr deyneka": "亚历山大·杰伊涅卡",
  "alex ross": "亚历克斯·罗斯",
  "alex gross": "亚历克斯·格罗斯",
  "alexei savrasov": "阿列克谢·萨夫拉索夫",
  "alexander calder": "亚历山大·考尔德",
  "alexander mcqueen": "亚历山大·麦昆",
  "alessandro gottardo": "亚历山德罗·戈塔多",
  "alice neel": "爱丽丝·尼尔",
  "alyssa monks": "艾丽莎·蒙克斯",
  "alena aenami": "阿莱娜·阿埃纳米",
  "amedeo modigliani": "阿梅代奥·莫迪利亚尼",
  "andrew wyeth": "安德鲁·怀斯",
  "andy warhol": "安迪·沃霍尔",
  "angela barrett": "安吉拉·巴雷特",
  "angus mckie": "安格斯·麦基",
  "anish kapoor": "安尼施·卡普尔",
  "annibale carracci": "安尼巴莱·卡拉奇",
  "ansel adams": "安塞尔·亚当斯",
  "antony gormley": "安东尼·葛姆雷",
  "aries moross": "阿里斯·莫罗斯",
  "aristide maillol": "阿里斯蒂德·马约尔",
  "arshile gorky": "阿希尔·戈尔基",
  "arthur adams": "阿瑟·亚当斯",
  "atey ghailan": "阿泰·盖兰",
  "aubrey beardsley": "奥伯利·比亚兹莱",
  "august rodin": "奥古斯特·罗丹",
  "auguste macke": "奥古斯特·马克",
  "balthus": "巴尔蒂斯",
  "barbara hepworth": "芭芭拉·赫普沃斯",
  "barnett newman": "巴尼特·纽曼",
  "barry blitt": "巴里·布利特",
  "barry mcgee": "巴里·麦吉",
  "basquiat": "巴斯奎特",
  "beatrix potter": "碧雅翠丝·波特",
  "ben shahn": "本·沙恩",
  "bernie wrightson": "伯尼·赖特森",
  "berthe morisot": "贝尔特·莫里索",
  "beeple": "比普尔",
  "bill henson": "比尔·亨森",
  "bill viola": "比尔·维奥拉",
  "bill watterson": "比尔·沃特森",
  "blexbolex": "布莱克斯博莱克斯",
  "brian froude": "布赖恩·弗劳德",
  "brian froud": "布赖恩·弗劳德",
  "brian kesinger": "布赖恩·凯辛格",
  "bridget riley": "布里奇特·赖利",
  "camille pissarro": "卡米耶·毕沙罗",
  "camille walala": "卡米耶·瓦拉拉",
  "candido portinari": "坎迪多·波尔蒂纳里",
  "carel willink": "卡雷尔·威林克",
  "caravaggio": "卡拉瓦乔",
  "carsten höller": "卡斯滕·霍勒",
  "carsten holler": "卡斯滕·霍勒",
  "caspar david friedrich": "卡斯帕·大卫·弗里德里希",
  "catherine opie": "凯瑟琳·奥佩",
  "cecily brown": "塞西莉·布朗",
  "charles burchfield": "查尔斯·伯奇菲尔德",
  "charles rennie mackintosh": "查尔斯·雷尼·麦金托什",
  "childe hassam": "蔡尔德·哈萨姆",
  "chris ofili": "克里斯·奥菲利",
  "chris ware": "克里斯·韦尔",
  "christian boltanski": "克里斯蒂安·博尔坦斯基",
  "claude monet": "克劳德·莫奈",
  "dan matutina": "丹·马图蒂纳",
  "daniel arsham": "丹尼尔·阿尔轩",
  "edward gorey": "爱德华·戈里",
  "edward hopper": "爱德华·霍珀",
  "e.h. shepard": "E. H. 谢泼德",
  "e h shepard": "E. H. 谢泼德",
  "ellen jewett": "艾伦·朱厄特",
  "ernst barlach": "恩斯特·巴拉赫",
  "ernst fuchs": "恩斯特·福克斯",
  "ernst haeckel": "恩斯特·海克尔",
  "ernst haas": "恩斯特·哈斯",
  "esther pissarro": "埃丝特·毕沙罗",
  "eyvind earle": "艾文德·厄尔",
  "frank frazetta": "弗兰克·弗雷泽塔",
  "franklin booth": "富兰克林·布斯",
  "gabriel pacheco": "加布里埃尔·帕切科",
  "gary bunt": "加里·邦特",
  "george barbier": "乔治·巴比耶",
  "gemma correll": "杰玛·科雷尔",
  "giorgio de chirico": "乔治·德·基里科",
  "goro fujita": "藤田五郎",
  "grandma moses": "摩西奶奶",
  "gustav klimt": "古斯塔夫·克里姆特",
  "h.r. giger": "H. R. 吉格尔",
  "h r giger": "H. R. 吉格尔",
  "harrison fisher": "哈里森·费舍尔",
  "harriet lee-merrion": "哈丽特·李-梅里恩",
  "henri matisse": "亨利·马蒂斯",
  "ilya kuvshinov": "伊利亚·库夫希诺夫",
  "ian mcque": "伊恩·麦奎",
  "j.c. leyendecker": "J. C. 莱恩德克",
  "j c leyendecker": "J. C. 莱恩德克",
  "jc leyendecker": "J. C. 莱恩德克",
  "johannes vermeer": "约翰内斯·维米尔",
  "josh adamski": "乔什·亚当斯基",
  "jean giraud (moebius)": "让·吉罗（墨比斯）",
  "jean giraud moebius": "让·吉罗（墨比斯）",
  "leonardo da vinci": "列奥纳多·达·芬奇",
  "loish (alexandra dibina)": "洛伊什（亚历山德拉·迪比娜）",
  "loish alexandra dibina": "洛伊什（亚历山德拉·迪比娜）",
  "lois van baarle loish": "洛伊丝·范·巴勒（Loish）",
  "lucy grossmith": "露西·格罗斯史密斯",
  "m.c. escher": "M. C. 埃舍尔",
  "m c escher": "M. C. 埃舍尔",
  "marc chagall": "马克·夏加尔",
  "maxfield parrish": "马克斯菲尔德·帕里什",
  "michelangelo": "米开朗基罗",
  "norman rockwell": "诺曼·洛克威尔",
  "pablo picasso": "巴勃罗·毕加索",
  "pascal campion": "帕斯卡尔·坎皮恩",
  "pascale campion": "帕斯卡尔·坎皮恩",
  "paul gauguin": "保罗·高更",
  "raphael lacoste": "拉斐尔·拉科斯特",
  "raphael soyer": "拉斐尔·索耶",
  "rene magritte": "勒内·马格里特",
  "salvador dalí": "萨尔瓦多·达利",
  "salvador dali": "萨尔瓦多·达利",
  "sandro botticelli": "桑德罗·波提切利",
  "shepard fairey": "谢泼德·费尔雷",
  "steve mccurry": "史蒂夫·麦凯瑞",
  "syd mead": "席德·米德",
  "tim burton": "蒂姆·伯顿",
  "utagawa kunisada": "歌川国贞",
  "wes anderson": "韦斯·安德森",
  "winslow homer": "温斯洛·霍默",
  "zaha hadid": "扎哈·哈迪德",
  "zdzisław beksiński": "兹齐斯瓦夫·贝克辛斯基",
  "zdzislaw beksinski": "兹齐斯瓦夫·贝克辛斯基",
  "marc simonetti": "马克·西蒙内蒂",
  "randolph caldecott": "伦道夫·凯迪克",
  "fernando amorsolo": "费尔南多·阿莫索罗",
  "artgerm stanley lau": "Artgerm（刘丕政）",
  "mead schaeffer": "米德·谢弗",
  "sparth nicolas bouvier": "Sparth（尼古拉·布维耶）",
  "frank xavier leyendecker": "弗兰克·泽维尔·莱恩德克",
  "harriet lee merrion": "哈丽特·李-梅里恩",
  "karl blossfeldt": "卡尔·布洛斯菲尔特",
  "rebecca guay": "丽贝卡·盖伊",
  "james abbott mcneill whistler": "詹姆斯·阿博特·麦克尼尔·惠斯勒",
  "john singer sargent": "约翰·辛格·萨金特",
  "jon klassen": "乔恩·克拉森",
  "aaron douglas": "亚伦·道格拉斯",
  "kawacy": "卡瓦西",
  "nicholas hely hutchinson": "尼古拉斯·赫利·哈钦森",
  "adam hughes": "亚当·休斯",
  "w heath robinson": "W. 希思·罗宾逊"
};

const categoryCues: Record<string, string> = {
  "东方美学：国画与浮世绘": "东方线条、留白、平面构图与自然意象",
  "印象派与后印象派": "光色变化、可见笔触和空气感",
  "古典主义与文艺复兴": "严谨构图、体积塑造和古典明暗",
  "建筑设计与流动空间": "空间秩序、结构线条与环境尺度",
  "当代插画与数字绘画": "鲜明造型、叙事插画和数字绘画质感",
  "摄影与电影感叙事": "镜头感、光影叙事和电影化场景",
  "日式漫画与动画大师": "动画分镜、清晰轮廓和角色化场景语言",
  "波普艺术与当代街头": "高识别符号、强烈色块和街头图像语汇",
  "科幻、赛博朋克与概念设计": "未来结构、机械细节和概念设定感",
  "装饰艺术与黄金插画时代": "装饰线条、海报构图和精致插画感",
  "超现实主义": "梦境逻辑、异质组合和超现实空间",
  "其他风格/混合跨界/待细分": "综合视觉风格，用同一场景观察个人化图像语言"
};

const categoryAliases: Record<string, string> = {
  "Others & Cross-disciplinary": "Others",
  "Oriental Aesthetics": "Oriental",
  "Impressionism & Post-Impressionism": "Impressionism",
  "Classical & Renaissance": "Classical",
  "Architecture & Space Design": "Architecture",
  "Contemporary & Digital Illustration": "Digital Illustration",
  "Photography & Cinematographic": "Cinematic",
  "Anime & Manga Masters": "Anime & Manga",
  "Pop Art & Street Art": "Pop & Street",
  "Sci-Fi & Concept Art": "Sci-Fi",
  "Art Nouveau & Golden Illustration": "Art Nouveau",
  Surrealism: "Surrealism"
};

const duplicateAliases: Record<string, string> = {
  basquiat: "jean michel basquiat",
  "casper david friedrich": "caspar david friedrich",
  hiroshige: "utagawa hiroshige",
  kunisada: "utagawa kunisada",
  kandinsky: "wassily kandinsky",
  lichtenstein: "roy lichtenstein",
  "anna mary robertson moses": "grandma moses",
  "j c leyendecker": "j c leyendecker",
  "jc leyendecker": "j c leyendecker",
  "mœbius": "jean giraud moebius",
  moebius: "jean giraud moebius",
  mondrian: "piet mondrian",
  "pascale campion": "pascal campion",
  "paul gustave doré": "gustave dore",
  "paul gustave dore": "gustave dore",
  "rene magritte": "rene magritte",
  "rené magritte": "rene magritte",
  "salvador dalí": "salvador dali",
  "salvador dali": "salvador dali"
};

const seedArtists = [
  "Alphonse Mucha",
  "Claude Monet",
  "Vincent van Gogh",
  "Katsushika Hokusai",
  "Rembrandt",
  "Salvador Dali"
];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/ł/g, "l")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function canonicalKey(name: string) {
  const normalized = normalize(name);
  return duplicateAliases[normalized] ?? normalized;
}

function slugify(value: string) {
  return normalize(value).replace(/\s+/g, "-");
}

function parseArtists(markdown: string): SourceArtist[] {
  const rows: SourceArtist[] = [];
  let movement = "";
  let movementZh = "";
  let isOther = false;

  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(/^##\s+(.+?)\s*\(([^()]*)\)\s*\((\d+)\)/);
    if (heading) {
      movementZh = heading[1];
      movement = categoryAliases[heading[2]] ?? heading[2];
      isOther = movementZh.includes("其他风格");
      continue;
    }

    const row = line.match(/^\d+\.\s+(.+?)\s*$/);
    if (!row) {
      continue;
    }

    const bold = /\*\*/.test(row[1]);
    const raw = row[1].replace(/\*\*/g, "").trim();
    const chineseMatch = raw.match(/^(.*?)\s*[（(]([^()（）]*[\u3400-\u9fff][^()（）]*)[）)]\s*$/);
    const name = (chineseMatch ? chineseMatch[1] : raw).trim();
    const chineseName = chineseMatch ? chineseMatch[2].trim() : chineseNameOverrides[normalize(name)] ?? "";

    rows.push({
      order: rows.length + 1,
      raw,
      name,
      chineseName,
      bold,
      movement,
      movementZh,
      isOther,
      key: canonicalKey(name)
    });
  }

  return rows;
}

function selectArtists(rows: SourceArtist[]) {
  const selected: SourceArtist[] = [];
  const used = new Set<string>();

  function add(artist: SourceArtist | undefined) {
    if (!artist || used.has(artist.key)) {
      return;
    }

    used.add(artist.key);
    selected.push(artist);
  }

  for (const seed of seedArtists) {
    add(rows.find((artist) => artist.key === canonicalKey(seed)));
  }

  for (const artist of rows.filter((item) => !item.isOther)) {
    add(artist);
  }

  for (const artist of rows.filter((item) => item.chineseName)) {
    add(artist);
  }

  for (const artist of rows.filter((item) => item.bold)) {
    add(artist);
  }

  for (const artist of rows) {
    add(artist);
  }

  return selected.slice(0, targetCount);
}

function toCodeString(value: string) {
  return JSON.stringify(value);
}

const markdown = readFileSync(sourcePath, "utf8");
const selectedArtists = selectArtists(parseArtists(markdown));
const missingChineseNames = selectedArtists.filter((artist) => !artist.chineseName);

if (selectedArtists.length !== targetCount) {
  throw new Error(`Expected ${targetCount} artists, got ${selectedArtists.length}.`);
}

if (missingChineseNames.length > 0) {
  throw new Error(
    `Missing Chinese names for ${missingChineseNames.length} selected artists:\n${missingChineseNames
      .map((artist) => `- ${artist.name}`)
      .join("\n")}`
  );
}

const seenIds = new Set<string>();
const artistsCode = selectedArtists
  .map((artist) => {
    let id = slugify(artist.name);
    if (seenIds.has(id)) {
      id = `${id}-${artist.order}`;
    }
    seenIds.add(id);

    const cue = categoryCues[artist.movementZh] ?? categoryCues["其他风格/混合跨界/待细分"];

    return `  {
    id: ${toCodeString(id)},
    name: ${toCodeString(artist.name)},
    chineseName: ${toCodeString(artist.chineseName)},
    displayName: ${toCodeString(artist.name)},
    movement: ${toCodeString(artist.movement)},
    movementZh: ${toCodeString(artist.movementZh)},
    sourceOrder: ${artist.order},
    sourceCategory: ${toCodeString(artist.movement)},
    sourceCategoryZh: ${toCodeString(artist.movementZh)},
    cue: ${toCodeString(cue)},
    image: ${toCodeString(`/generated/${id}.webp`)}
  }`;
  })
  .join(",\n");

writeFileSync(
  outputPath,
  `import type { Artist } from "./artists";\n\nexport const generatedArtists = [\n${artistsCode}\n] satisfies Artist[];\n`
);

console.log(`Generated ${selectedArtists.length} artists at ${outputPath}.`);
