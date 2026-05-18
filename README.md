# Artist Style Gallery

同一提示词下的画家风格浏览图库。当前从 `/Users/joe/Downloads/1260位绘图艺术家名单.md` 中筛选 500 位画家尝试生成，并只保留已生成本地 WebP 图片的 383 位画家。页面支持搜索、流派筛选、收藏、lightbox 查看、方向键切换和复制提示词。

统一提示词：

```text
远处是山，近处是深林和小溪，{画家名字}风格的一幅画
```

## Local Development

```bash
npm install
npm run dev
```

## Generate Images

图片由 HiAPI 生成后保存为静态资源，不需要在 Vercel 运行时暴露 API key。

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

## Deploy

部署到 Vercel 时不需要配置环境变量，因为当前页面直接读取仓库内的静态图片。

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-org/artist-style-gallery)

如果你把项目推到自己的 GitHub 仓库，请把上面的 `repository-url` 改成实际地址。
