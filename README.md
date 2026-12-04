# ariza-blog

一个基于 Astro 7 + Tailwind CSS 4 的个人博客，设计风格参考 [zyyo.net](https://zyyo.net/)。

## 本地开发

```bash
pnpm install
pnpm dev
```

预览地址：http://localhost:4321

## 构建

```bash
pnpm check   # 类型检查
pnpm build   # 输出到 dist/
```

## 部署

- 源码托管在 GitHub：`Yukikaze399/ariza-blog`
- 生产域名：`https://ariza.top`（阿里云注册，A 记录 `@ → 216.198.79.1` 指向 Vercel）
- Vercel 导入该仓库后自动部署，配置如下：
  - Framework Preset：Astro
  - Build Command：`pnpm build`
  - Output Directory：`dist`
  - 环境变量：`NODE_VERSION=22`（Production + Preview）
- 推送到 `main` 分支会触发生产部署。

## 内容维护

- 站点名称、简介、社交链接、照片等：`src/data/site.ts`
- 文章：Markdown 文件放在 `src/content/blog/`，frontmatter 字段见 `src/content.config.ts`
- 站点地址：部署完成后更新 `astro.config.mjs` 中的 `site` 字段为实际域名
