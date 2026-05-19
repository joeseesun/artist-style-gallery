# Qiaomu Artist Style

> 用同一句提示词，看 383 位画家风格的差异。

<p align="center">
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjoeseesun%2Fqiaomu-artist-style&project-name=qiaomu-artist-style&repository-name=qiaomu-artist-style"><img alt="Deploy with Vercel" src="https://vercel.com/button" /></a>
  <a href="https://github.com/joeseesun/qiaomu-artist-style/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/joeseesun/qiaomu-artist-style?style=for-the-badge&labelColor=1d1a16&color=a83b2d&logo=github&logoColor=white" /></a>
  <a href="https://github.com/joeseesun/qiaomu-artist-style/network/members"><img alt="Forks" src="https://img.shields.io/github/forks/joeseesun/qiaomu-artist-style?style=for-the-badge&labelColor=1d1a16&color=2f6f5e&logo=github&logoColor=white" /></a>
  <a href="https://github.com/joeseesun/qiaomu-artist-style/issues"><img alt="Issues" src="https://img.shields.io/github/issues/joeseesun/qiaomu-artist-style?style=for-the-badge&labelColor=1d1a16&color=355c7d&logo=github&logoColor=white" /></a>
  <a href="https://github.com/joeseesun/qiaomu-artist-style/commits/main"><img alt="Last commit" src="https://img.shields.io/github/last-commit/joeseesun/qiaomu-artist-style?style=for-the-badge&labelColor=1d1a16&color=e8ddce&logo=git&logoColor=1d1a16" /></a>
</p>

<p align="center">
  <img src="docs/assets/product-screenshot.png" alt="Qiaomu Artist Style 产品截图：画家风格图鉴、统一提示词、搜索筛选和图片网格" width="100%" />
</p>

这是一个画家风格对照网站：所有图片都使用同一个场景提示词，只替换画家名字，方便直观看到不同艺术家的构图、色彩、笔触和情绪差异。

当前从 `/Users/joe/Downloads/1260位绘图艺术家名单.md` 中筛选 500 位画家尝试生成，并只保留已生成本地 WebP 图片的 383 位画家。页面不展示无图作者。

## 样例风格

统一提示词：

```text
远处是山，近处是深林和小溪，{画家名字}风格的一幅画
```

| Alphonse Mucha | Claude Monet | Katsushika Hokusai | Andy Warhol |
|---|---|---|---|
| <img src="docs/assets/samples/alphonse-mucha.webp" alt="阿尔丰斯·穆夏风格样例" width="180" /> | <img src="docs/assets/samples/claude-monet.webp" alt="克劳德·莫奈风格样例" width="180" /> | <img src="docs/assets/samples/katsushika-hokusai.webp" alt="葛饰北斋风格样例" width="180" /> | <img src="docs/assets/samples/andy-warhol.webp" alt="安迪·沃霍尔风格样例" width="180" /> |
| 装饰线条、海报构图、精致插画感 | 光色变化、可见笔触、空气感 | 东方线条、留白、平面构图 | 高识别符号、强烈色块 |

## 功能

- 搜索画家英文名、中文名和风格标签
- 按流派筛选
- 收藏喜欢的风格，保存在本地浏览器
- 点击缩略图进入 lightbox 查看
- 用方向键左右切换图片
- 一键复制画家名称提示词
- 每张图片展示中文翻译、原始风格名和属性信息

## 移动端

页面是移动端友好的：小屏下会切成单列图片流，筛选标签横向滑动，lightbox 会把大图和详情上下排列，避免横向溢出。

<p align="center">
  <img src="docs/assets/mobile-screenshot.png" alt="Qiaomu Artist Style 移动端截图" width="360" />
</p>

## 一键部署

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjoeseesun%2Fqiaomu-artist-style&project-name=qiaomu-artist-style&repository-name=qiaomu-artist-style)

部署说明：

1. 点击按钮。
2. 登录 Vercel 并选择你的 GitHub 账号。
3. 保持默认配置，直接 Deploy。

部署时不需要环境变量，因为当前页面直接读取仓库内的静态 WebP 图片。

## 本地开发

```bash
npm install
npm run dev
```

## 改成你的同场景图库

这个项目的核心是“同一个场景 + 不同艺术家风格”。要改成其他主题，只需要先改一行配置：

```ts
// data/site-config.ts
promptTemplate: "一只在窗台睡觉的加菲猫，{artist}风格的一幅画"
```

然后重新生成图片：

```bash
export HIAPI_API_KEY="your_key"
npm run generate:images -- --limit=12 --force=true
```

说明：

- `{artist}` 是占位符，脚本会替换成每位画家的英文名。
- 不加 `--force=true` 时，脚本会跳过已有 WebP。
- 想保留旧图，请先备份 `public/generated/`，再强制重生成。

## 自动更新截图

README 顶部的产品截图由 Playwright 自动生成。先启动本地服务，再运行截图脚本：

```bash
npm run build
npm run start
SCREENSHOT_URL=http://127.0.0.1:3000 npm run capture:screenshots
```

截图会写入：

- `docs/assets/product-screenshot.png`
- `docs/assets/artist-card-sample.png`
- `docs/assets/mobile-screenshot.png`

## 生成图片

图片由 HiAPI 生成后保存为静态资源。只有重新补图时才需要本地配置 API key；部署和浏览不需要。

```bash
export HIAPI_API_KEY="your_key"
npm run generate:images -- --limit=12
```

脚本会跳过已经存在的 WebP 文件。生成结果位于 `public/generated/`。建议分批生成，避免 HiAPI 单次批量超时：

```bash
npm run generate:images -- --offset=12 --limit=25
npm run generate:images -- --offset=37 --limit=25
```

可选参数：

- `--limit=25`：本批最多处理多少位画家
- `--offset=50`：从第几个画家开始
- `--quality=82`：WebP 压缩质量
- `--force=true`：覆盖已有 WebP，适合改了统一场景后重生成
- `--stop-on-error=true`：单个画家失败时立即停止，默认会记录失败并继续后面的队列

最终站点数据只包含有本地 WebP 图片的作者，不展示无图占位卡。无图作者已备份到 `docs/generated-artists.md`，后续补图后可重新收口数据。

## 作者名单

重新从原始名单生成 500 人数据：

```bash
npm run build:artists
```

当前筛选规则：

1. 固定保留最初测试的 6 位画家。
2. 优先选择已经归类到明确风格分类的艺术家。
3. 优先保留名单中带中文名或加粗标注的艺术家。
4. 最后按原始名单顺序补足到 500 位。

最终上线名单：

- 原始筛选：500 位
- 已生成并保留：383 位
- 未生成并备份：117 位，见 `docs/generated-artists.md`

## Star History

<a href="https://www.star-history.com/#joeseesun/qiaomu-artist-style&Date">
  <img src="https://api.star-history.com/svg?repos=joeseesun/qiaomu-artist-style&type=Date" alt="Star History Chart" />
</a>

## Troubleshooting

| 问题 | 处理方式 |
|---|---|
| Vercel 部署后图片 404 | 确认 `public/generated/` 已提交到 GitHub，站点数据只应引用存在的 WebP。 |
| README 截图脚本提示缺少浏览器 | 运行 `npx playwright install chromium` 后再执行 `npm run capture:screenshots`。 |
| 重新生成图片速度慢 | 分批运行 `generate:images`，脚本会自动跳过已经存在的 WebP。 |
