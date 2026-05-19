export const siteConfig = {
  name: "Qiaomu Artist Style",
  repository: "joeseesun/qiaomu-artist-style",
  tagline: "用同一句提示词，看 383 位画家风格的差异。",
  description: "同一提示词下的画家风格浏览图库。",
  pageTitle: "画家风格图鉴",
  eyebrow: "Prompt controlled style study",
  lede: "同一个场景，用不同画家的视觉语言生成，直接观察线条、色彩、空间和情绪的差异。",
  // Change this one line to reuse the site for another shared scene.
  // Example: "一只在窗台睡觉的加菲猫，{artist}风格的一幅画"
  promptTemplate: "远处是山，近处是深林和小溪，{artist}风格的一幅画"
};

export function getPrompt(artistName: string) {
  return siteConfig.promptTemplate.replace("{artist}", artistName);
}
