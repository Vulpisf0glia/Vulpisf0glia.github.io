---
title: 用 Hugo 搭一个 pi.website 风格的博客
description: 这份博客的搭建与使用说明：目录结构、写文章、本地预览、自动部署，以及几个常见坑。
slug: hugo-stack-github-pages
date: 2026-12-15 18:10:00+0800
categories:
    - 技术笔记
tags:
    - Hugo
    - GitHub Pages
    - 建站
    - 教程
---

本站由 **Hugo** 生成，样式是一套仿 [pi.website](https://www.pi.website/) 的自定义极简主题：纸白底色、纯黑文字、衬线标题 + 等宽说明、硬边卡片。源码和文章都在 GitHub 仓库里，push 即上线。

## 整体结构

```text
blog/
├── config/_default/         # 站点配置：标题、简介、评论、统计……
├── content/
│   ├── post/                # 文章（每篇一个文件夹）
│   ├── page/                # 关于、友链、归档、搜索页
│   ├── categories/          # 分类（带描述）
│   └── _index.md            # 首页菜单项
├── assets/
│   ├── img/                 # 头像、favicon
│   └── scss/                # main.scss + 自动生成的字体分片与代码高亮
├── layouts/                 # 自定义模板（baseof、首页、文章、归档、搜索……）
├── static/fonts/            # 自托管字体（Newsreader、IBM Plex Mono、思源宋体/黑体）
└── .github/workflows/deploy.yml  # GitHub Actions 自动部署
```

## 本地预览

需要两个工具：

- **Hugo 0.157+**（建议用 0.171.2；SCSS 需要 Dart Sass）
- **Dart Sass**（官方独立版 `sass` 可执行文件，加入 PATH 即可）

装好后：

```bash
hugo server -D
```

打开 <http://localhost:1313/> 即可预览，`-D` 表示连草稿一起渲染。改文件会自动热更新。

想直接看构建产物：

```bash
hugo --gc --minify
```

输出在 `public/`（已在 `.gitignore` 中忽略）。

## 写新文章

最省事的方式：复制 `content/post/hello-blog/` 重命名文件夹，再改 `index.md`。也可以用 Hugo 命令：

```bash
hugo new content post/my-new-post/index.md
```

文章开头的 front matter 大致这样写：

```yaml
---
title: 文章标题
description: 一句话摘要，会显示在时间线卡片和搜索结果里。
slug: my-new-post
date: 2026-12-15 20:00:00+0800
categories:
    - 技术笔记        # 可选：技术笔记 / 项目作品集 / 生活随笔
tags:
    - Hugo
    - 教程
draft: false         # 草稿写 true，本地 -D 可见，但不会被发布
---
```

- 图片直接放进文章同目录，正文里用 `![说明](cover.jpg)` 引用；
- 含 `$...$` / `$$...$$` 的页面会自动加载 KaTeX 渲染数学公式；
- `comments: false` 可单篇关闭评论；
- 站内链接用 `[文字]({{< relref "/page/about" >}})`（relref），以后改仓库名或换域名也不会断。

## 发布到 GitHub Pages

1. 仓库：<https://github.com/Vulpisf0glia/Vulpisf0glia.github.io>（Public）。用户名是 `Vulpisf0glia`（f 后面是数字 0），仓库名与用户名一致，所以它是**用户站**；
2. 本地已经配好 `origin`，直接推上去：

```bash
git push -u origin main
```

3. 打开仓库 **Settings → Pages → Build and deployment**，Source 选择 **GitHub Actions**；
4. 之后每次 push 到 `main` 分支，Actions 会自动构建部署，完成后访问 <https://vulpisf0glia.github.io/> 。

> [!NOTE]
> 仓库名与用户名一致时是**用户站**，地址是根域名 `https://vulpisf0glia.github.io/`；如果仓库叫别的名字，就会变成项目站，地址多一层仓库名。部署时工作流会通过 `configure-pages` 自动读取真实地址，但 `config/_default/config.toml` 的 `baseURL` 建议同步改掉，本地预览和 RSS 才准确。

## 要改配置去哪里

| 想改什么 | 改哪个文件 |
| --- | --- |
| 站点标题、baseURL | `config/_default/config.toml` |
| 首页简介 | `config/_default/params.toml` 的 `description` |
| 头像、favicon | `assets/img/`，路径在 `params.toml` 的 `avatar` / `favicon` |
| 日期格式 | `config/_default/params.toml` 的 `[dateFormat]` |
| 评论（Giscus） | `config/_default/params.toml` 的 `[comments]` |
| 访问统计 | `config/_default/params.toml` 的 `[analytics]` |
| 社交链接 / RSS | `config/_default/menu.toml` |
| 顶部菜单项 | 各页面 front matter 里的 `menu.main` |
| 配色、排版、卡片样式 | `assets/scss/main.scss` |
| 字体 | `static/fonts/` + `assets/scss/main.scss` 里的 `@font-face` 与 `--font-*` 变量 |

## 常见坑

1. **Dart Sass 没装会构建失败**：Hugo 0.170 起移除了 LibSass，SCSS 必须用 Dart Sass 编译。CI 里工作流已经自动安装。
2. **评论区不显示**：确认 `[comments]` 里 `enabled = true`，且 `repoID`、`categoryID` 已填；仓库要公开，并开启 Discussions、安装 Giscus App。
3. **图片裂了**：检查 `baseURL` 是否写对；文章内图片用同目录相对路径，站点图片放 `assets/` 并用模板引用。
4. **中文链接被转义成 %E4…**：这是浏览器的编码展示，属于正常现象；想要纯英文链接可以给文章设 `slug`。
5. **Actions 部署失败提示页面未启用**：到 Settings → Pages 把 Source 改成 GitHub Actions 再重新运行工作流。
6. **国内访问慢**：`github.io` 走的是海外 CDN，图片/字体都从这里加载；可以把同一份仓库再部署到 Cloudflare Pages，或绑定自定义域名。
7. **换电脑后本地构建失败**：先跑 `hugo env` 看 Dart Sass 是否被识别；没有就把它加入 PATH。

## 参考

- [Hugo 官方文档](https://gohugo.io/documentation/)
- [pi.website（风格参考）](https://www.pi.website/)
- [GitHub Pages 文档](https://docs.github.com/pages)
