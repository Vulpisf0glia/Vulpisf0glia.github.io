# Vulpisfoglia 的博客

基于 **Hugo** 的个人博客，自建了一套「研究手记 × 个人博客」的融合主题：取 [pi.website](https://www.pi.website/) 的纸白底色、衬线标题 + 等宽说明、克制的留白与硬边质感，同时保留经典博客的左侧栏、分类颜色、阅读时长、上下篇、搜索与深浅色切换。使用 **GitHub Actions** 自动构建并发布到 **GitHub Pages**。

仓库：<https://github.com/Vulpisf0glia/Vulpisf0glia.github.io>  
线上地址：<https://vulpisf0glia.github.io/>

> 拼写提醒：GitHub 用户名是 **`Vulpisf0glia`**（f 后面是数字 **0**），博客显示名是「Vulpisfoglia」（字母 o）。

## 目录结构

```text
blog/
├── config/_default/
│   ├── config.toml        # 站点标题、baseURL、语言
│   ├── params.toml        # 简介、签名、头像、日期格式、评论、统计
│   ├── menu.toml          # 页脚社交链接（GitHub / RSS）
│   ├── markup.toml        # Markdown / 数学公式 / 代码高亮
│   └── permalinks.toml    # 链接格式：文章 /p/<slug>/，页面 /<slug>/
├── content/
│   ├── _index.md          # 首页菜单项
│   ├── post/              # 文章（每篇一个文件夹）
│   ├── page/              # 关于 / 友链 / 归档 / 搜索
│   ├── categories/        # 分类（颜色 + 描述 + 排序权重）
│   └── tags/              # 标签
├── assets/
│   └── scss/
│       ├── main.scss      # 全部样式：两套配色、布局、卡片、正文、响应式
│       ├── _chroma.scss   # 代码高亮（浅色，自动生成）
│       ├── _chroma-dark.scss  # 代码高亮（深色，自动生成）
│       └── _noto.scss     # 中文字体子集的字形范围（自动生成）
├── scripts/subset-fonts.mjs  # 按站点内容生成中文字体子集
├── layouts/               # 自定义模板
│   ├── _default/          # baseof / single / list / terms
│   ├── home.html          # 首页
│   ├── page/              # archives / links / search
│   ├── _partials/         # head、sidebar、footer、post-item、comments……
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
description: 一句话摘要，显示在卡片和搜索结果里。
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
- **提示块**：`> [!NOTE]` / `> [!TIP]` / `> [!WARNING]` 等会渲染成带标题的小卡片；
- **阅读时长**：自动按字数计算，显示在卡片和文章页；
- **分类颜色**：在 `content/categories/<分类名>/_index.md` 的 `style.background` 里改，会同步应用到侧边栏圆点、卡片左边框与悬停阴影；
- **单篇开关**：`comments: false` 关评论；
- **首页排序**：默认按日期倒序；给文章加 `weight: 1` 可以把它置顶（置顶的第一条会带黄色 `NEW` 标记）；
- **站内链接**：用 `[关于]({{< relref "/page/about" >}})` 这种 relref 写法，以后改仓库名或换域名也不会断。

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
| 侧边栏签名 | `config/_default/params.toml` → `tagline` |
| 头像、favicon | 替换 `static/img/avatar.webp`、`static/img/favicon.png`（路径在 `params.toml` 的 `avatar` / `favicon`） |
| 日期格式 | `config/_default/params.toml` → `[dateFormat]`（现在是 ISO 风格 `2026-12-15`） |
| 分类顺序 / 颜色 | `content/categories/<分类名>/_index.md` 的 `weight` / `style.background` |
| 评论（Giscus） | `config/_default/params.toml` → `[comments]` |
| 访问统计 | `config/_default/params.toml` → `[analytics]` |
| 顶部导航 / 页脚社交链接 | `content/_index.md`、`content/page/*/index.md` 的 `menu.main`；`config/_default/menu.toml` |
| 浅色/深色配色、字号、间距 | `assets/scss/main.scss` 顶部 `:root` 与 `html[data-theme="dark"]` |
| 字体 | `static/fonts/` + `assets/scss/main.scss` 里的 `@font-face` 与 `--font-mono` / `--font-serif` |
| 友链列表 | `content/page/links/index.md` 的 `links:` 列表 |
| 关于页 | `content/page/about/index.md` |

## 样式说明（融合设计）

- **两套配色**：浅色是纸白 `#f5f4ef` + 纯黑文字，深色是墨黑 `#171614` + 米白文字；都定义在 `main.scss` 的 `:root` / `html[data-theme="dark"]` 里。侧边栏底部的「◐ 深色 / 浅色」可手动切换，默认跟随系统偏好，选择会记在 `localStorage`。
- **布局**：桌面端左侧栏（头像、站名、签名、导航、分类、社交与主题切换，滚动时吸顶）+ 右侧内容栏；窄屏时侧边栏收成顶部信息区。**没有时间线**，文章列表是卡片式排列。
- **文章卡片**：白底 + 左侧 3px 分类色条 + 1px 细边框；悬停时边框变黑、并出现 4px 分类色硬阴影与轻微上移；卡片内依次是分类（彩色小方块 + 名称）、黄色 `NEW`（仅最新一篇）、日期与阅读时长、衬线标题、等宽摘要。
- **文章页**：分类色边标签 + 日期 · 阅读时长 → 衬线大标题 → 衬线导语 → 衬线正文 → `#标签` → 上一篇/下一篇卡片 → 评论（可选）。
- **行列表**：友链、分类、标签页用通栏行列表，悬停有浅色底。
- **字体**（全部自托管，SIL OFL 1.1，不依赖 Google Fonts）：
  - 衬线：**Newsreader**（拉丁）+ **Noto Serif SC 思源宋体**（中文）—— 站名、标题、文章正文；
  - 等宽：**IBM Plex Mono**（拉丁）+ **Noto Sans SC 思源黑体**（中文）—— 导航、卡片元信息、列表、代码；
  - 每种中文字体分为两份。导航、标题和摘要等共用一份，正文其余字形按需加载。字体文件与许可证在 `static/fonts/`，`_noto.scss` 与 `_chroma*.scss` 由脚本生成。

GitHub Actions 发布前会自动更新中文字体。仓库里已包含可供本地预览的子集，直接运行 `hugo server -D` 即可。新增文字中未收录的字会使用系统字体。要在本地更新子集，使用 Node.js 22 或更高版本，在仓库根目录运行 `npm ci`，再运行 `npm run fonts`。

## 评论系统（Giscus）

**已开启**，配置在 `config/_default/params.toml` 的 `[comments]`：

- `repo = "Vulpisf0glia/Vulpisf0glia.github.io"`，`repoID = "R_kgDOWUXT9Q"`
- `category = "Announcements"`，`categoryID = "DIC_kwDOWUXT9c4DNirr"`（Discussions 默认分类；giscus 官方推荐公告型分类，新讨论只能由仓库维护者和 giscus 创建）
- 映射方式 `pathname`（每篇文章对应一条 Discussion）；评论主题跟随页面深浅色切换

前提条件（都已满足）：仓库为 Public、已开启 Discussions、已在 GitHub 上安装 Giscus App 并把本仓库授权给它。

想换讨论分类的话：在 Discussions 里新建一个分类（例如 `Comments`，类型 Open），再改 `params.toml` 的 `category` 和 `categoryID`（可在 <https://giscus.app/zh-CN> 或 <https://giscus.app/api/discussions/categories?repo=Vulpisf0glia%2FVulpisf0glia.github.io> 查到 ID）；也可以重新部署时清掉浏览器缓存后查看效果。

## 访问统计

当前启用的是 **不蒜子（busuanzi）**：免账号、免配置，`provider = "busuanzi"`。它会在 `<head>` 加载 `busuanzi.ibruce.info` 的统计脚本，页脚显示「访问 N 次 · 访客 N 人」（脚本加载失败时这两项自动隐藏，不影响页面）。

想换成别的方案：把 `config/_default/params.toml` 的 `[analytics] provider` 改掉并填对应字段即可（几种方案互斥）：

- **不蒜子**：`provider = "busuanzi"`（当前）；
- **Cloudflare Web Analytics**（免费无 Cookie，数据在 Cloudflare）：`provider = "cloudflare"` + `cloudflareToken`；
- **Umami**：`provider = "umami"` + `umamiScript` + `umamiWebsiteId`；
- **Google Analytics 4**：`provider = "google"` + `googleId`（国内访问可能不稳）。

> 不蒜子属于第三方公共服务，只适合看个大概的访问量；想要更稳更准，建议以后换 Cloudflare Web Analytics。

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
| 深色模式颜色不对 | 检查 `main.scss` 的 `html[data-theme="dark"]` 变量；清一下站点 `localStorage.theme` 重试 |
| 国内访问慢 | `github.io` 是海外 CDN；可同时部署 Cloudflare Pages 或绑定自定义域名 |
| 页面里出现 `/page/1/` | 隐藏的 `page` 分区生成的分页跳转，正常现象，可忽略 |

## 参考

- [Hugo 文档](https://gohugo.io/documentation/)
- [pi.website（风格参考）](https://www.pi.website/)
- [GitHub Pages 文档](https://docs.github.com/pages)
- [Giscus](https://giscus.app/zh-CN)
