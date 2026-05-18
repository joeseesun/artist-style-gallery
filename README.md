# Artist Style Gallery

> 用同一句提示词，看 383 位画家风格的差异。

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjoeseesun%2Fartist-style-gallery&project-name=artist-style-gallery&repository-name=artist-style-gallery)

点击上面的按钮即可把这个图库部署到你自己的 Vercel。项目已经包含生成好的静态图片，不需要配置 HiAPI、OpenRouter 或其他生图 API key。

## 这是什么

这是一个画家风格对照网站：所有图片都使用同一个场景提示词，只替换画家名字，方便直观看到不同艺术家的构图、色彩和笔触差异。

统一提示词：

```text
远处是山，近处是深林和小溪，{画家名字}风格的一幅画
```

当前从 `/Users/joe/Downloads/1260位绘图艺术家名单.md` 中筛选 500 位画家尝试生成，并只保留已生成本地 WebP 图片的 383 位画家。页面不展示无图作者。

## 功能

- 搜索画家英文名、中文名和风格标签
- 按流派筛选
- 收藏喜欢的风格
- 点击缩略图进入 lightbox 查看
- 用方向键左右切换图片
- 一键复制画家名称提示词
- 每张图片展示中文翻译、原始风格名和属性信息

## 一键部署

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjoeseesun%2Fartist-style-gallery&project-name=artist-style-gallery&repository-name=artist-style-gallery)

部署说明：

1. 点击按钮。
2. 登录 Vercel 并选择你的 GitHub 账号。
3. 保持默认配置，直接 Deploy。

部署时不需要环境变量，因为当前页面直接读取仓库内的静态 WebP 图片。

## Local Development

```bash
npm install
npm run dev
```

## Generate Images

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
- `--stop-on-error=true`：单个画家失败时立即停止，默认会记录失败并继续后面的队列

最终站点数据只包含有本地 WebP 图片的作者，不展示无图占位卡。无图作者已备份到 `docs/generated-artists.md`，后续补图后可重新收口数据。

## Artist List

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
