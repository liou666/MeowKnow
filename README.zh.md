<p align="center">
  <img src="public/logo.png" width="100" height="100" alt="猫知道">
</p>

<h1 align="center">猫知道 MeowKnow</h1>

<p align="center">
  <strong>遇见每一只猫，了解它是谁</strong>
</p>

---

猫知道是一款 AI 驱动的猫咪品种识别应用。识别猫咪、收集图鉴，打造你的专属收藏。

## 主要功能

- **猫咪图鉴** - 收集遇见的每一只猫，打造独一无二的个人图鉴
- **智能识别** - 拍照即可识别猫咪品种，AI 秒级响应
- **品种百科** - 了解 70+ 品种的性格、习性与养护知识
- **iCloud 同步** - 数据安全存储，多设备无缝同步

## 下载

[![Download on the App Store](https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg)](https://apps.apple.com/app/id6758228626)

**免费使用 · iOS 17.0 及以上**

## 网站

[meowknow.app/zh](https://meowknow.app/zh)

## 联系我们

如有问题或建议，欢迎通过 App 内反馈功能联系我们。

---

[English](./README.md)

## 开发与部署

技术栈：TanStack Start、TanStack Router、React、Tailwind CSS、Cloudflare Workers。需要 Node.js 22.12+ 和 pnpm 10。

```sh
pnpm install --frozen-lockfile
pnpm cf-typegen
pnpm dev
```

将 `.env.example` 复制为 `.env.local`，设置公开的 Google Analytics 测量 ID `VITE_GA_ID`。迁移期间也兼容旧的 `NEXT_PUBLIC_GA_ID`，两者均在构建时写入。已移除 Vercel Analytics。

```sh
pnpm build
pnpm typecheck
pnpm lint
pnpm test
pnpm preview --port 4173 --strictPort
# 保持预览服务运行，在另一终端执行：
pnpm test:smoke
```

页面由 Workers 服务端渲染，首屏 HTML 包含正文和 SEO 元信息。保留 `/`、`/zh`、`/fr` 及各语言的隐私、条款、支持页面；无语言前缀的网址使用语言 Cookie 和浏览器语言进行识别，`/en` 网址重定向到无前缀的规范地址。HTML 不使用共享缓存，避免串语言。静态资源由 Cloudflare 直接提供，带哈希的资源缓存一年；演示视频通过 Worker 支持 Safari 所需的分段请求。

运行 `pnpm exec wrangler login` 后，使用 `pnpm run deploy` 构建并部署。`wrangler.jsonc` 是部署配置源文件，Cloudflare Vite 插件会在 `dist/server/` 生成实际部署配置。部署后用 `pnpm test:smoke https://<部署域名>` 检查；规范网址始终指向正式域名 `https://meowknow.app`。

如需推送代码自动部署，在 **Cloudflare Workers Builds** 连接本仓库，选择 Node.js 22，构建命令 `pnpm build`、部署命令 `pnpm exec wrangler deploy`，构建变量设置 `VITE_GA_ID`，项目根目录选择仓库根目录。正式域名 `meowknow.app` 和 `www.meowknow.app` 已在 `wrangler.jsonc` 声明；`www` 的页面访问会跳转到主域名。
