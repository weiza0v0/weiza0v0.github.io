# 个人主页与交互式技术博客

Astro + TypeScript + MDX；KaTeX 数学公式、Shiki 代码高亮、站点地图、明暗主题、响应式布局、文章目录、标签筛选、按年归档和标题/摘要/标签搜索。交互组件使用原生 SVG 和 TypeScript，不依赖 React。

## 本地启动

建议 Node.js 24 LTS（`.nvmrc` 已配置）。

```sh
npm ci
npm run dev
```

打开终端显示的本地地址，通常为 http://localhost:4321 。示例文章位于 `/blog/rope/`。

```sh
npm run check
npm run build
npm run preview
```

`dist/` 是静态构建结果。无需服务端运行环境。

## 写文章

在 `src/content/blog/<文章名>/index.mdx` 写正文。文章专属组件、图片与工具函数都放在同一个文章目录下。例如新增 `src/content/blog/hello/index.mdx`，会自动生成 `/blog/hello/`，列表、年份归档与标签同步更新。

```mdx
---
title: '文章标题'
description: '文章摘要'
date: '2026-12-07'
tags: ['数学']
---

## 第一节

行内公式 $e^{i\pi}+1=0$。
```

需要交互时，在该文章的 `components/` 中创建组件，并在正文里导入：

```mdx
import Demo from './components/Demo.astro';

<Demo />
```

文章无需设置 `layout`，动态路由统一使用文章布局。二级标题自动生成文章目录。块级公式使用成对的 `$$`，代码围栏指定语言即可高亮。搜索匹配标题、摘要和标签，不索引正文。

专属图片放在文章的 `assets/` 内，可使用 `![图片说明](./assets/example.png)` 引用。工具函数按需放在文章目录的 `utils.ts`，由专属组件相对导入；不需要时不用创建空文件。

## 项目结构

```text
src/
├── content.config.ts           # 文章 schema 与 loader
├── content/blog/
│   └── rope/
│       ├── index.mdx           # 正文与元数据
│       ├── components/
│       │   └── Rotation.astro  # 文章专属旋转与多频率演示
│       └── assets/            # 文章专属图片等资源
├── components/                # 确有复用需求时添加公共组件
├── layouts/                   # 全站与文章布局
├── pages/
│   ├── index.astro
│   └── blog/
│       ├── index.astro         # 搜索、标签与年份归档
│       └── [...slug].astro     # 从集合生成文章静态路由
└── styles/
```

- loader 只匹配 `**/index.mdx`，不会将组件、图片、工具函数当作文章。
- 文件夹路径生成文章 ID，例如 `rope/index.mdx` → `rope`，`series/topic/index.mdx` → `series/topic`。请使用小写、以连字符分词的目录名。
- `title`、`description`、`date` 必填；日期写为带引号的 `YYYY-MM-DD`；`tags` 可省略，默认空数组。
- 专属组件保留在文章目录。多个文章出现相同需求后，再提取到 `components/visualization/` 或 `components/ui/`。
- `public/` 放全站公共静态资源；`.github/workflows/deploy.yml` 负责检查、构建与 GitHub Pages 部署。

未来可在文章组件内按需使用 Canvas/Three.js，当前 SVG 示例无需额外渲染框架或 Three.js 依赖。组件脚本只在使用它的页面加载。

预览含 `.astro` 组件的 MDX 时，使用 `npm run dev` 和文章页面地址。通用 MDX Preview 插件无法编译 Astro 组件。

## 部署到 GitHub Pages

站点地址已按当前目录名设置为 `https://weiza0v0.github.io`。**请先确认 GitHub 用户名确实为 `weiza0v0`**；如果不同，需要同时修改 `astro.config.mjs` 的 `site` 和 `public/robots.txt`。

1. 在 GitHub 创建公开仓库 `weiza0v0.github.io`。
2. 将此项目提交并推送到 `main`：

   ```sh
   git add .
   git commit -m "Set up Astro academic website"
   git remote add origin https://github.com/weiza0v0/weiza0v0.github.io.git
   git push -u origin main
   ```

3. 在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
4. 在 **Actions** 查看部署结果。可手动运行 `Deploy to GitHub Pages`；之后每次推送 `main` 自动发布。

本地配置不代表远程仓库或部署已经创建。使用其他仓库名作为项目站点时，还需要配置 Astro 的 `base`，并统一修改所有站内链接与资源路径；当前项目按用户根站点部署。

## 个性化

修改 `Base.astro` 中的站点名称与导航、`index.astro` 中的介绍，以及 Research / Projects / About 页面。页面中的身份信息仅采用目录用户名；研究经历和联系方式未虚构。发布前替换待补充信息。
