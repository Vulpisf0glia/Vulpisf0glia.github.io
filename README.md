# Vulpisfoglia 的博客

基于 **Hugo + Stack 主题** 的个人博客，使用 **GitHub Actions** 自动构建并发布到 **GitHub Pages**。

仓库：<https://github.com/Vulpisf0glia/Vulpisf0glia.github.io>  
部署后访问：<https://vulpisf0glia.github.io/>

> **注意拼写**：GitHub 用户名是 **`Vulpisf0glia`**（f 后面是数字 **0**），博客显示名仍是「Vulpisfoglia」（字母 o）。仓库名需要与用户名一致（`Vulpisf0glia.github.io`）才是用户站、才能占用根域名。

- 文章用 Markdown 写，支持分类、标签、归档、搜索、深色模式
- 评论：Giscus（基于 GitHub Discussions，**默认关闭**，填好 ID 后一键开启）
- 访问统计：Cloudflare Web Analytics / Umami / Google Analytics（**默认关闭**）
- 主题已内置在 `themes/hugo-theme-stack/`，**不依赖 submodule 或 Hugo Modules**，构建更稳

## 目录结构

```text
blog/
├── config/_default/
│   ├── config.toml        # 站点标题、baseURL、语言
│   ├── params.toml        # 侧边栏、文章、评论、统计、深色模式
│   ├── menu.toml          # 社交链接与 RSS
│   ├── markup.toml        # Markdown / 代码高亮 / 数学公式
│   ├── permalinks.toml    # 链接格式：文章 /p/<slug>/，页面 /<slug>/
│   └── related.toml       # 相关文章权重
├── content/
│   ├── _index.md          # 首页菜单项
│   ├── post/              # 文章（每篇一个文件夹）
│   ├── page/              # 关于 / 友链 / 归档 / 搜索
│   ├── categories/        # 分类（带颜色徽章）
│   └── tags/              # 标签
├── assets/
│   ├── img/               # 头像、favicon
│   └── scss/custom.scss   # 自定义样式：IBM Plex 字体、字体变量、元信息样式
├── static/fonts/          # 自托管字体：IBM Plex（拉丁）+ noto-sans-sc/（中文分片），含许可证
├── layouts/_partials/head/
│   ├── custom.html        # 首屏 preload（字体 + 头像）+ 访问统计注入（按 params 开关）
│   └── custom-font.html   # 移除了主题默认的 Google Fonts 加载（国内访问更快）
├── themes/hugo-theme-stack/   # 主题源码
└── .github/workflows/deploy.yml  # 自动构建 + 部署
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

## 首次推送到 GitHub Pages

**第一步：把仓库改名为 `Vulpisf0glia.github.io`（重要）**

当前仓库还叫 `Vulpisfoglia.github.io`（字母 o），而用户名是 `Vulpisf0glia`（数字 0）。仓库名和用户名不一致时它只是**项目站**，地址会变成 `https://vulpisf0glia.github.io/Vulpisfoglia.github.io/`；改名后才是用户站，地址就是 <https://vulpisf0glia.github.io/>。

操作：仓库 **Settings → General → Rename repository**，填 `Vulpisf0glia.github.io`（f 后面是数字 0），点 Rename。GitHub 会自动重定向旧地址。

**第二步：推送**

本地 `origin` 已指向 `https://github.com/Vulpisf0glia/Vulpisf0glia.github.io.git`，仓库改名完成后直接推：

```bash
git push -u origin main
```

**第三步：开启 Pages**

1. 打开仓库 **Settings → Pages → Build and deployment**，把 **Source** 设为 **GitHub Actions**；
2. 打开 **Actions** 标签页查看 `Deploy Hugo site to GitHub Pages` 工作流，等它变绿；
3. 访问 <https://vulpisf0glia.github.io/>。

之后每次 push 到 `main` 都会自动重新构建部署。也可以手动触发：Actions → 对应工作流 → Run workflow。

> 如果不想改仓库名，也能部署：工作流里的 `configure-pages` 会自动给出真实的项目站地址，站点会跑在 `https://vulpisf0glia.github.io/Vulpisfoglia.github.io/`。只是要同步调整本地配置（`config.toml` 的 `baseURL` 改成项目站地址，`menu.toml` 的 RSS 改成完整地址），否则本地预览和 RSS 不准。
>
> 站内文章链接用的是 `relref`（见下文「写文章」），仓库改名不需要逐篇修改。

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
description: 一句话摘要，显示在卡片与搜索结果里。
slug: my-new-post            # 决定链接：/p/my-new-post/
date: 2026-12-15 18:00:00+0800
categories:
    - 技术笔记                 # 可选：技术笔记 / 项目作品集 / 生活随笔
tags:
    - Hugo
    - 教程
draft: false                # true = 草稿，本地 -D 可见，不会发布
---

正文用 Markdown 写……
```

- **封面图**：把图片放进文章同目录，在 front matter 写 `image: cover.jpg`；正文里用 `![说明](cover.jpg)`。
- **单篇开关**：`math: true` 开数学公式（全站默认已开）；`comments: false` 关评论；`license: false` 关文章底部的协议声明。
- **草稿**：`draft: true` 时线上不发布；本地 `hugo server -D` 能看到。
- **分类**：想加新分类，在 `content/categories/<分类名>/_index.md` 建一个文件，并把 `categories` 改成同名即可（颜色写在 `style` 里）。
- **站内链接**：建议用 `relref` 而不是手写 `/about/` 这种从根开始的路径——写 `[关于]({{< relref "/page/about" >}})`；归档写 `/page/archives`、搜索写 `/page/search`、分类写 `/categories`。这样以后即使仓库改名、变成项目站或绑定自定义域名，链接也不会断。

## 要改配置去哪里

| 想改什么 | 位置 |
| --- | --- |
| 站点标题、baseURL、每页文章数 | `config/_default/config.toml` |
| 侧边栏头像 / 简介 / emoji | `config/_default/params.toml` → `[sidebar]` |
| 首页右侧小组件（搜索 / 分类 / 标签云） | `config/_default/params.toml` → `[widgets]` |
| 深色模式开关与默认模式 | `config/_default/params.toml` → `[colorScheme]` |
| 评论（Giscus） | `config/_default/params.toml` → `[comments]` |
| 访问统计 | `config/_default/params.toml` → `[analytics]` |
| 社交链接 / RSS | `config/_default/menu.toml` |
| 顶部菜单项、顺序、图标 | 各页面 front matter 的 `menu.main`（`_index.md`、`page/*/index.md`） |
| 颜色、间距等自定义样式 | `assets/scss/custom.scss` |
| 字体（IBM Plex） | `assets/scss/custom.scss` + `static/fonts/`，详见下文「字体」 |
| 头像 / favicon | 替换 `assets/img/avatar.webp`（建议 240×240 WebP，10~20 KB；同步改 `params.toml` 的 `sidebar.avatar` 与 `head/custom.html` 里的 preload 路径）、`assets/img/favicon.png`（建议 96×96 PNG） |

菜单图标可用：`home`、`archives`、`search`、`link`、`user`、`categories`、`tag`、`messages`、`rss` 等（对应 `themes/hugo-theme-stack/assets/icons/`）。

## 字体（IBM Plex 工程师风）

站点字体全部**自托管**（不使用 Google Fonts，国内访问不会被卡住），全部为 SIL Open Font License 1.1 授权：

- **英文 / 数字**：`IBM Plex Sans`（可变字体，字重 100–700，含斜体）——标题与正文同族，靠字重区分层级；
- **中文**：`Noto Sans SC`（思源黑体，可变字重 100–900）——与 IBM Plex 同属中性现代黑体，搭配协调；仓库里按 **101 个 unicode-range 分片**存放，浏览器只下载当前页面用到的字形分片（通常一两百 KB），不会一次拉完整个 4 MB 字库；
- **代码与元信息**：`IBM Plex Mono`——代码块、行内代码，以及日期、阅读时长、标签、分类徽章、页面统计、年份、页脚；代码里的中文注释回退到 Noto Sans SC；
- 每个访问者的中英文显示都一致，不再依赖本机装了哪些字体。

相关文件：

| 内容 | 位置 |
| --- | --- |
| 英文字体文件（拉丁子集约 160 KB） | `static/fonts/*.woff2`，许可证 `static/fonts/LICENSE-IBM-Plex.txt` |
| 中文字体文件（Noto Sans SC，101 个分片共约 4.3 MB） | `static/fonts/noto-sans-sc/*.woff2`，许可证 `static/fonts/LICENSE-NotoSansSC.txt` |
| 中文 `@font-face` 分片规则（自动生成，勿手改） | `assets/scss/_noto-sans-sc.scss` |
| 英文字体 `@font-face`、字体变量、元信息等宽规则 | `assets/scss/custom.scss` |
| 首屏字体预加载（`rel="preload"`，英文两枚） | `layouts/_partials/head/custom.html` |
| 日期格式（ISO 风格 `2026-12-15`） | `config/_default/params.toml` → `[dateFormat]` |

想换字体：把新的 woff2 放进 `static/fonts/`，改 `custom.scss` 里的 `@font-face` 和 `--sys-font-family` / `--base-font-family` / `--code-font-family` 即可；想恢复中文长日期，把 `[dateFormat]` 改回 `":date_long"`。
想换中文字体：替换 `static/fonts/noto-sans-sc/` 的分片并重新生成 `_noto-sans-sc.scss`（或简单起见直接把 `--sys-font-family` 第一个换成新字体名，并删掉 `@import "noto-sans-sc"` 与旧分片）。

## 评论系统（Giscus）

默认是关闭的（`[comments] enabled = false`）。`repoID`（仓库的 node ID）**已经填好**，只差 Discussions 分类的 `categoryID`。开启步骤：

1. 确认仓库为 **Public**；
2. 仓库 **Settings → General → Features** 勾选 **Discussions**；
3. 安装 Giscus App：打开 <https://github.com/apps/giscus> → Install → 选择 `Vulpisf0glia/Vulpisf0glia.github.io` 仓库；
4. 在 Discussions 里新建一个分类，例如 **`Comments`**，类型选 **Open（开放讨论）**（用默认的 `Announcements` 也常能工作，但 Open 最省心）；
5. 打开 <https://giscus.app/zh-CN>，在「仓库」里填 `Vulpisf0glia/Vulpisf0glia.github.io`，分类选 **Comments**，映射选 **pathname**；页面下方会生成一段配置，记下 `data-category-id` 即可（`data-repo-id` 已是 `R_kgDOWUXT9Q`，无需再改）；
6. 修改 `config/_default/params.toml`：

```toml
[comments]
    enabled  = true
    provider = "giscus"

    [comments.giscus]
        repo       = "Vulpisf0glia/Vulpisf0glia.github.io"
        repoID     = "R_kgDOWUXT9Q"
        category   = "Comments"
        categoryID = "上面拿到的 category id"
        # 其余字段已调好，不用动
```

7. 提交后生效。首次有人评论时，Giscus 会自动在 Discussions 里创建对应讨论。

> 如果 `giscus.app` 打不开，可以用 GitHub 的 GraphQL API 拿 ID：创建一个带 `discussions:read` 权限的 fine-grained token，然后请求
> `https://api.github.com/graphql`，查询 `repository(owner:"Vulpisf0glia", name:"Vulpisf0glia.github.io") { id discussionCategories(first:20) { nodes { id name } } }`，`repository.id` 就是 repoID。

## 访问统计

在 `config/_default/params.toml` 的 `[analytics]` 里三选一，`provider` 填对应名字并把那一组字段填上，其余留空。代码在 `layouts/_partials/head/custom.html`，只有 `provider` 匹配且字段非空时才会注入脚本。

**方案 A：Cloudflare Web Analytics（推荐，免费、无 Cookie、不用改 DNS）**

1. 登录 Cloudflare 控制台 → **Analytics & Logs → Web Analytics → Add a site**；
2. 填 `vulpisfoglia.github.io`，拿到 JS 片段里的 `token`；
3. 配置：

```toml
[analytics]
    provider        = "cloudflare"
    cloudflareToken = "你的 token"
```

**方案 B：Umami（自建或 Umami Cloud）**

```toml
[analytics]
    provider       = "umami"
    umamiScript    = "https://你的 umami 地址/script.js"
    umamiWebsiteId = "你的 website id"
```

**方案 C：Google Analytics 4**

```toml
[analytics]
    provider = "google"
    googleId = "G-XXXXXXXXXX"
```

> Google Analytics 在国内可能无法访问，面向国内读者建议用 A 或 B。

## 自定义域名（以后想做再看）

1. 在仓库 **Settings → Pages → Custom domain** 填你的域名，按提示在 DNS 服务商配置：
   - 子域名（如 `blog.example.com`）：加一条 **CNAME** 记录指向 `vulpisf0glia.github.io`；
   - 根域名（如 `example.com`）：加 **A** 记录指向 GitHub Pages 的 IP（`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`），或使用支持 CNAME 展平的 DNS；
2. 保存后回到 Pages 设置勾选 **Enforce HTTPS**；
3. 把 `config/_default/config.toml` 的 `baseURL` 改成 `https://你的域名/`。

## 主题更新

主题是内置的（不是 submodule），升级时手动替换即可：

1. 从 <https://github.com/CaiJimmy/hugo-theme-stack/releases> 下载新版本源码；
2. 备份并替换 `themes/hugo-theme-stack/`；
3. **保留** 根目录下的 `layouts/`、`assets/scss/custom.scss` 和 `config/_default/`，它们会覆盖主题默认值；
4. 本地 `hugo server -D` 验证无误后再推送。

主题要求 Hugo **≥ 0.157**；升级 Hugo 大版本时记得同步检查工作流里的 `HUGO_VERSION`。

## 常见问题

| 现象 | 排查 |
| --- | --- |
| Actions 报 `Get Pages site failed` / 部署失败 | Settings → Pages 的 Source 是否已设为 **GitHub Actions** |
| 构建报 Sass/SCSS 相关错误 | 工作流里 Dart Sass 是否装成功（看 Verify installations 日志）；本地则确认 `sass --version` 可用 |
| 评论区空白 | `[comments] enabled` 是否为 `true`；`repoID` / `categoryID` 是否填了；仓库是否公开、Discussions 是否开启、Giscus App 是否授权到该仓库；`category` 名称是否与所填 ID 对应 |
| 统计没数据 | `provider` 是否与所填字段一致；Cloudflare 里站点域名是否填对 |
| 文章不见了 | `draft: true` 或 `date` 写成了未来时间；`categories`/`tags` 是否正确；`slug` 是否重复 |
| 图片裂了 | 图片是否放在文章同目录；`baseURL` 是否正确；站点公共图片放 `assets/` |
| 国内访问慢 | 已移除 Google Fonts；KaTeX（数学公式）与 Giscus 仍走外部 CDN，按需关闭 `article.math` 或评论即可；彻底解决可换 Cloudflare Pages 并绑定自定义域名 |
| 页面里出现 `/page/1/` | 这是 Hugo 为隐藏的 `page` 分区生成的分页跳转，属正常现象，可忽略 |

## 参考

- [Hugo 文档](https://gohugo.io/documentation/)
- [Stack 主题文档](https://stack.cai.im/zh)
- [GitHub Pages 文档](https://docs.github.com/pages)
- [Giscus](https://giscus.app/zh-CN)
