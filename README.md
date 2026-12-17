# Vulpisfoglia 的博客

基于 **Hugo** 的个人博客，样式是一套仿 [pi.website](https://www.pi.website/) 的自定义极简主题（纸白底色、纯黑文字、衬线标题 + 等宽说明、硬边卡片），使用 **GitHub Actions** 自动构建并发布到 **GitHub Pages**。

仓库：<https://github.com/Vulpisf0glia/Vulpisf0glia.github.io>  
线上地址：<https://vulpisf0glia.github.io/>

> 拼写提醒：GitHub 用户名是 **`Vulpisf0glia`**（f 后面是数字 **0**），博客显示名是「Vulpisfoglia」（字母 o）。

## 目录结构

```text
blog/
├── config/_default/
│   ├── config.toml        # 站点标题、baseURL、语言
│   ├── params.toml        # 简介、头像、日期格式、评论、统计
│   ├── menu.toml          # 社交链接（GitHub / RSS，显示在页脚）
│   ├── markup.toml        # Markdown / 数学公式 / 代码高亮
│   └── permalinks.toml    # 链接格式：文章 /p/<slug>/，页面 /<slug>/
├── content/
│   ├── _index.md          # 首页菜单项
│   ├── post/              # 文章（每篇一个文件夹）
│   ├── page/              # 关于 / 友链 / 归档 / 搜索
│   ├── categories/        # 分类（带描述）
│   └── tags/              # 标签
├── assets/
│   └── scss/
│       ├── main.scss      # 全部样式：配色、排版、卡片、响应式
│       ├── _chroma.scss   # 代码高亮配色（自动生成）
│       └── _noto-*.scss   # 中文衬线/黑体字体分片（自动生成）
├── layouts/               # 自定义模板
│   ├── _default/          # baseof / single / list / terms
│   ├── home.html          # 首页（时间线）
│   ├── page/              # archives / links / search
│   ├── _partials/         # head、header、footer、post-item、comments……
│   ├── _markup/           # 提示块 render hook
│   ├── 404.html
│   └── rss.xml
├── static/
│   ├── fonts/             # 自托管字体（Newsreader、IBM Plex Mono、思源宋体/黑体）
│   └── img/               # 头像、favicon
└── .github/workflows/deploy.yml  # GitHub Actions 自动部署
```

## 本地预览（可选）

不装环境也能写：直接在 GitHub 网页上编辑 Markdown 提交，Actions 会自动构建。想在本地看效果再装：

| 工具 | 版本 | 说明 |
| --- | --- | --- |
| [Hugo](https://github.com/gohugoio/hugo/releases) | **0.157+**，本项目用 `0.171.2` | 下载 `hugo_extended_*_windows-amd64.zip`，解压后把 `hugo.exe` 所在目录加入 PATH |
| [Dart Sass](https://github.com/sass/dart-sass/releases) | 本项目用 `1.108.2` | 下载 `dart-sass-*-windows-x64.zip`，解压后把含 `sass.bat` 的目录加入 PATH（需独立版，不是 npm 的纯 JS 版） |

```powershell
hugo version   # 应显示 0.157+
sass --version # 应显示 1.108.2
```

在 `blog/` 目录下启动：

```bash
hugo server -D
```

打开 <http://localhost:1313/>。`-D` 表示连草稿一起显示，改文件会自动刷新。

> 只构建不预览：`hugo --gc --minify`，产物在 `public/`（已被 `.gitignore` 忽略）。
> 换电脑/换环境构建失败时，先跑 `hugo env` 确认 Dart Sass 已被识别。

## 写文章

最省事：复制 `content/post/hello-blog/` 整个文件夹并重命名，再改里面的 `index.md`。

或者（本地装了 Hugo 时）：

```bash
hugo new content post/my-new-post/index.md
```

模板：

```yaml
---
title: 文章标题
description: 一句话摘要，显示在时间线卡片和搜索结果里。
slug: my-new-post            # 决定链接：/p/my-new-post/
date: 2026-12-15 20:00:00+0800
categories:
    - 技术笔记                 # 可选：技术笔记 / 项目作品集 / 生活随笔
tags:
    - Hugo
    - 教程
draft: false                # true = 草稿，本地 -D 可见，不会发布
---

正文用 Markdown 写……
```

- **图片**：把图片放进文章同目录，正文里用 `![说明](cover.jpg)` 引用；
- **数学公式**：含 `$...$` / `$$...$$` 的页面会自动加载 KaTeX 渲染（无需额外开关）；
- **提示块**：`> [!NOTE]` / `> [!TIP]` / `> [!WARNING]` 等会渲染成带标题的卡片；
- **单篇开关**：`comments: false` 关评论；
- **分类**：想加新分类，在 `content/categories/<分类名>/_index.md` 建一个文件（写 `title`、`description`），并把文章的 `categories` 改成同名即可；
- **站内链接**：用 `[关于]({{< relref "/page/about" >}})` 这种 relref 写法，以后改仓库名或换域名也不会断；
- **首页排序**：默认按日期倒序；给文章加 `weight: 1` 可以把它置顶（首页第一条会带黄色 `NEW` 标记）。

## 发布到 GitHub Pages

仓库已经建好并开启 Pages（Source = GitHub Actions），日常只需要：

```bash
git add -A
git commit -m "写点什么"
git push
```

push 到 `main` 后 Actions 会自动构建部署，完成后访问 <https://vulpisf0glia.github.io/>。也可以手动触发：Actions → 对应工作流 → Run workflow。

> 仓库名与用户名一致（`Vulpisf0glia.github.io`），所以是**用户站**，地址是根域名。如果仓库改名成别的名字，会变成项目站（地址多一层仓库名）；工作流里的 `configure-pages` 会自动读取真实地址，但 `config/_default/config.toml` 的 `baseURL` 建议同步改掉，本地预览和 RSS 才准确。

## 要改配置去哪里

| 想改什么 | 位置 |
| --- | --- |
| 站点标题、baseURL、每页文章数 | `config/_default/config.toml` |
| 首页简介（大段文字 + 默认 meta description） | `config/_default/params.toml` → `description` |
| 头像、favicon | 替换 `static/img/avatar.webp`、`static/img/favicon.png`（路径在 `params.toml` 的 `avatar` / `favicon`） |
| 日期格式 | `config/_default/params.toml` → `[dateFormat]`（现在是 ISO 风格 `2026-12-15`） |
| 评论（Giscus） | `config/_default/params.toml` → `[comments]` |
| 访问统计 | `config/_default/params.toml` → `[analytics]` |
| 页脚社交链接 / RSS | `config/_default/menu.toml` |
| 顶部菜单项与顺序 | 各页面 front matter 里的 `menu.main`（`content/_index.md`、`content/page/*/index.md`） |
| 配色、字号、卡片、间距 | `assets/scss/main.scss` 顶部的 `:root` 变量与后面各节 |
| 字体 | `static/fonts/` + `assets/scss/main.scss` 里的 `@font-face` 与 `--font-mono` / `--font-serif` |
| 友链列表 | `content/page/links/index.md` 的 `links:` 列表 |
| 关于页 | `content/page/about/index.md` |

## 样式说明（pi.website 风格）

- **配色**：纸白 `#f5f4ef` 底色、纯黑文字、灰 `#686868` 辅助文字、浅灰时间线 `#d1d5db`、黄色 `#fbd45b` NEW 徽章；都在 `main.scss` 的 `:root` 里，可以整体换肤。
- **布局**：首页 / 归档 / 搜索 / 友链 / 关于是左对齐窄栏（内容 576px，两侧 48px 留白）；文章页居中（内容 720px）。窄屏自动收成单栏。
- **组件**：时间线（竖线 + 7px 小方块节点）、硬边卡片（1px 黑边 + 3px 硬阴影，悬停变 5px）、黄色 NEW 标签、元信息 `Published / Category / Tags` 行、行列表（友链 / 分类 / 标签）与提示块。
- **字体**（全部自托管，SIL OFL 1.1，不依赖 Google Fonts）：
  - 衬线：**Newsreader**（拉丁）+ **Noto Serif SC 思源宋体**（中文）—— 站点标题、文章标题、文章正文；
  - 等宽：**IBM Plex Mono**（拉丁）+ **Noto Sans SC 思源黑体**（中文）—— 列表、导航、元信息、代码；
  - 中文字体按 101 个 `unicode-range` 分片存放，浏览器只下载当前页面用到的字形分片。
- 字体文件与许可证都在 `static/fonts/`；`_noto-*.scss` 与 `_chroma.scss` 是自动生成的，不要手改。

## 评论系统（Giscus）

默认关闭（`[comments] enabled = false`）。`repoID` 已经填好，只差 Discussions 分类的 `categoryID`。开启步骤：

1. 确认仓库为 Public；
2. 仓库 **Settings → General → Features** 勾选 **Discussions**；
3. 安装 Giscus App：<https://github.com/apps/giscus> → 选择 `Vulpisf0glia/Vulpisf0glia.github.io`；
4. 在 Discussions 里新建分类 **`Comments`**（类型选 Open / 开放讨论）；
5. 打开 <https://giscus.app/zh-CN>，仓库填 `Vulpisf0glia/Vulpisf0glia.github.io`，分类选 `Comments`，映射选 pathname，复制 `data-category-id`；
6. 把 `config/_default/params.toml` 的 `[comments] enabled` 改为 `true`，`categoryID` 填上，提交推送即可。

## 访问统计

在 `config/_default/params.toml` 的 `[analytics]` 里三选一（`provider` 填对应名字并填该组字段）：

- **Cloudflare Web Analytics**（推荐，免费无 Cookie）：`provider = "cloudflare"` + `cloudflareToken`；
- **Umami**：`provider = "umami"` + `umamiScript` + `umamiWebsiteId`；
- **Google Analytics 4**：`provider = "google"` + `googleId`（国内访问可能不稳）。

## 自定义域名（以后想做再看）

1. 仓库 **Settings → Pages → Custom domain** 填域名；DNS 加 CNAME 指向 `vulpisf0glia.github.io`（根域名用 A 记录指向 GitHub Pages IP 或 CNAME 展平）；
2. 保存后勾选 **Enforce HTTPS**；
3. 把 `config/_default/config.toml` 的 `baseURL` 改成 `https://你的域名/`。

## 常见问题

| 现象 | 排查 |
| --- | --- |
| Actions 部署失败提示 Pages 未启用 | Settings → Pages 的 Source 是否为 **GitHub Actions** |
| 构建报 SCSS / Sass 错误 | 本地 `sass --version` 是否可用；CI 看 Verify installations 日志 |
| 评论区空白 | `[comments] enabled` 是否为 `true`；`repoID` / `categoryID` 是否填对；仓库公开、Discussions 已开、Giscus App 已授权 |
| 统计没数据 | `provider` 与所填字段是否匹配；Cloudflare 站点域名是否填对 |
| 文章不见了 | `draft: true` 或 `date` 写成了未来时间；`slug` 是否重复 |
| 图片裂了 | 文章图片放同目录；`baseURL` 是否正确；头像/favicon 在 `static/img/` |
| 国内访问慢 | `github.io` 是海外 CDN；可同时部署 Cloudflare Pages 或绑定自定义域名 |
| 页面里出现 `/page/1/` | 隐藏的 `page` 分区生成的分页跳转，正常现象，可忽略 |

## 参考

- [Hugo 文档](https://gohugo.io/documentation/)
- [pi.website（风格参考）](https://www.pi.website/)
- [GitHub Pages 文档](https://docs.github.com/pages)
- [Giscus](https://giscus.app/zh-CN)
