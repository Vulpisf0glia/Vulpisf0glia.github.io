---
title: Markdown 写作速查
description: 这份博客里最常用的 Markdown 语法，以及本站支持的几种增强：提示块、代码高亮、数学公式。
slug: markdown-cheatsheet
date: 2026-12-16 18:30:00+0800
categories:
    - 技术笔记
tags:
    - Markdown
    - 写作
---

这篇文章把写博客时最常用的语法整理在一起，忘了就回来翻一眼。

## 标题与强调

```markdown
# 一级标题（正文中一般从 ## 开始用）
## 二级标题
### 三级标题

**加粗**、*斜体*、~~删除线~~、`行内代码`
```

## 列表

```markdown
- 无序列表
- 第二项
  - 嵌套项

1. 有序列表
2. 第二项
```

## 链接与图片

```markdown
[链接文字](https://example.com)
![图片说明](cover.jpg)
```

## 代码块

用三个反引号包裹，语言名写在后面即可高亮：

````markdown
​```python
def hello(name: str) -> str:
    return f"Hello, {name}!"
```
````

​```python
def hello(name: str) -> str:
    return f"Hello, {name}!"
```

## 表格

| 语法 | 效果 | 备注 |
| --- | --- | --- |
| `**粗体**` | **粗体** | 常用 |
| `` `代码` `` | `代码` | 行内 |
| `> [!TIP]` | 提示块 | 见下文 |

## 提示块（Alert）

本站支持 GitHub 风格的提示块，写法是在引用里加类型标记：

```markdown
> [!NOTE]
> 普通说明。

> [!TIP]
> 小技巧。

> [!IMPORTANT]
> 重要信息。

> [!WARNING]
> 警告。

> [!CAUTION]
> 需要特别小心的地方。
```

渲染效果：

> [!NOTE]
> 普通说明。

> [!TIP]
> 小技巧。

> [!IMPORTANT]
> 重要信息。

> [!WARNING]
> 警告。

> [!CAUTION]
> 需要特别小心的地方。

## 数学公式

行内公式写在一对 `$` 之间，例如 $E = mc^2$；块级公式用 `$$` 包裹：

$$
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
$$

## 引用与分隔线

```markdown
> 这是一段引用。
```

> 这是一段引用。

```markdown
---
```

会显示一条分隔线：

---

## 标题锚点

每个 `##` / `###` 标题都会自动生成锚点（例如 `#标题与强调`），直接在地址栏加上 `#标题` 就能跳到对应小节。
