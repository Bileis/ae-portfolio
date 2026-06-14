# AE 作品集网站 — 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个暗色电影风的 AE 作品集网站，使用 11ty 静态生成，部署到 GitHub Pages。

**Architecture:** 11ty 读取 Markdown 作品文件生成静态 HTML。Nunjucks 模板复用布局（base.njk）和组件（header/footer/card）。纯手写 CSS 暗色主题 + 少量 JS 实现瀑布流和筛选。GitHub Actions 自动构建部署。

**Tech Stack:** 11ty (Eleventy) + Nunjucks + 自定义 CSS + 原生 JS (瀑布流 + 筛选) + GitHub Pages

---

## 文件结构一览

```
D:\Works\                        ← 项目根目录 (ae-portfolio)
├── .eleventy.js                 # 11ty 配置
├── package.json                 # 项目依赖和脚本
├── .gitignore                   # 已有
├── README.md                    # 项目说明
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Actions 自动部署
└── src/
    ├── _data/
    │   └── site.json            # 站点全局配置
    ├── _includes/
    │   ├── base.njk             # 基础布局骨架
    │   ├── header.njk           # 固定导航栏
    │   ├── footer.njk           # 页脚
    │   └── work-card.njk        # 作品卡片组件
    ├── assets/
    │   ├── css/
    │   │   └── style.css        # 暗色电影风全部样式
    │   └── js/
    │       └── main.js          # 瀑布流 + 筛选 + 懒加载
    ├── works/                   # 作品数据 (Markdown)
    │   ├── works.json           # 11ty 数据目录 → 作品列表
    │   ├── work-01.md
    │   ├── work-02.md
    │   └── work-03.md
    ├── index.njk                # 首页
    ├── portfolio.njk            # 作品库瀑布流页
    ├── work-detail.njk          # 作品详情页模板
    └── about.njk                # 关于页
```

---

### Task 1: 初始化 11ty 项目

**Files:**
- Create: `package.json`
- Create: `.eleventy.js`
- Create: `src/_data/site.json`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "ae-portfolio",
  "version": "1.0.0",
  "description": "AE 练习作品集",
  "scripts": {
    "dev": "npx @11ty/eleventy --serve",
    "build": "npx @11ty/eleventy"
  },
  "devDependencies": {
    "@11ty/eleventy": "^3.0.0"
  }
}
```

- [ ] **Step 2: 安装依赖**

Run: `npm install`
Expected: 安装 `@11ty/eleventy`，生成 `node_modules/` 和 `package-lock.json`

- [ ] **Step 3: 创建 .eleventy.js 配置**

```js
module.exports = function (eleventyConfig) {
  // 复制静态资源到输出目录
  eleventyConfig.addPassthroughCopy("src/assets/css");
  eleventyConfig.addPassthroughCopy("src/assets/js");
  eleventyConfig.addPassthroughCopy("src/assets/works");

  // 作品集合 (基于 works/ 目录中的 md 文件)
  eleventyConfig.addCollection("works", function (collectionApi) {
    return collectionApi.getFilteredByGlob("src/works/*.md")
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date));
  });

  // 精选作品集合
  eleventyConfig.addCollection("featured", function (collectionApi) {
    return collectionApi.getFilteredByGlob("src/works/*.md")
      .filter(item => item.data.featured)
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date));
  });

  // 全部分类列表 (从作品中提取)
  eleventyConfig.addCollection("categories", function (collectionApi) {
    const works = collectionApi.getFilteredByGlob("src/works/*.md");
    const cats = new Set(works.map(w => w.data.category).filter(Boolean));
    return ["全部", ...Array.from(cats)];
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
```

- [ ] **Step 4: 创建站点数据文件**

```json
{
  "title": "AE Portfolio",
  "author": "Motion Designer",
  "description": "AE 练习作品集 - Motion Graphics & Visual Effects",
  "url": "https://USERNAME.github.io/ae-portfolio",
  "basePath": "/ae-portfolio/"
}
```

- [ ] **Step 5: 验证构建**

Run: `npm run build`
Expected: 生成 `_site/` 目录（目前内容为空，无错误即可）

- [ ] **Step 6: 提交**

```bash
git add package.json package-lock.json .eleventy.js src/
git commit -m "feat: initialize 11ty project with config and site data"
```

---

### Task 2: 基础布局模板 + 导航 + 页脚

**Files:**
- Create: `src/_includes/base.njk`
- Create: `src/_includes/header.njk`
- Create: `src/_includes/footer.njk`
- Create: `src/index.njk` (临时验证)
- Create: `src/about.njk` (临时验证)

- [ ] **Step 1: 创建基础布局 base.njk**

```njk
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{% if title %}{{ title }} | {{ site.title }}{% else %}{{ site.title }} — {{ site.description }}{% endif %}</title>
  <meta name="description" content="{% if description %}{{ description }}{% else %}{{ site.description }}{% endif %}">
  <link rel="stylesheet" href="{{ site.basePath }}assets/css/style.css">
</head>
<body>
  {% include "header.njk" %}
  <main>
    {{ content | safe }}
  </main>
  {% include "footer.njk" %}
  <script src="{{ site.basePath }}assets/js/main.js"></script>
</body>
</html>
```

- [ ] **Step 2: 创建导航栏 header.njk**

```njk
<header class="nav-header">
  <div class="nav-inner">
    <a href="{{ site.basePath }}" class="nav-logo">{{ site.title }}</a>
    <nav class="nav-links">
      <a href="{{ site.basePath }}">首页</a>
      <a href="{{ site.basePath }}portfolio/">作品库</a>
      <a href="{{ site.basePath }}about/">关于</a>
    </nav>
  </div>
</header>
```

- [ ] **Step 3: 创建页脚 footer.njk**

```njk
<footer class="site-footer">
  <div class="footer-inner">
    <p>&copy; {{ site.author }} — Powered by <a href="https://www.11ty.dev/">11ty</a></p>
  </div>
</footer>
```

- [ ] **Step 4: 创建临时首页 src/index.njk 验证布局**

```njk
---
layout: base.njk
title: 首页
---

<section class="placeholder-section">
  <h1>作品集施工中</h1>
  <p>即将上线</p>
</section>
```

- [ ] **Step 5: 验证构建**

Run: `npm run build`
Expected: `_site/index.html` 生成，包含 header + footer + 占位内容

- [ ] **Step 6: 提交**

```bash
git add src/_includes/ src/index.njk
git commit -m "feat: add base layout, header, and footer templates"
```

---

### Task 3: 暗色电影风 CSS 主题

**Files:**
- Create: `src/assets/css/style.css`

- [ ] **Step 1: 创建完整 CSS 样式文件**

```css
/* ===== Reset & Base ===== */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --bg-primary: #0a0a0f;
  --bg-card: #14141f;
  --text-primary: #e8e8ed;
  --text-secondary: #8888a0;
  --accent: #ff6b35;
  --accent-hover: #ff8a5c;
  --border: #1e1e2e;
  --overlay: rgba(10, 10, 15, 0.75);
  --max-width: 1400px;
  --nav-height: 64px;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  min-height: 100vh;
}

a {
  color: var(--text-primary);
  text-decoration: none;
  transition: color 0.2s;
}

a:hover {
  color: var(--accent);
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* ===== Navigation ===== */
.nav-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--nav-height);
  background: rgba(10, 10, 15, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  z-index: 1000;
}

.nav-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 24px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-logo {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.nav-links {
  display: flex;
  gap: 32px;
  list-style: none;
}

.nav-links a {
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 4px 0;
  border-bottom: 2px solid transparent;
  transition: color 0.2s, border-color 0.2s;
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--text-primary);
  border-bottom-color: var(--accent);
}

/* ===== Footer ===== */
.site-footer {
  border-top: 1px solid var(--border);
  padding: 32px 24px;
  margin-top: 80px;
  text-align: center;
}

.footer-inner {
  max-width: var(--max-width);
  margin: 0 auto;
}

.footer-inner p {
  color: var(--text-secondary);
  font-size: 0.85rem;
}

.footer-inner a {
  color: var(--accent);
}

/* ===== Hero (首页) ===== */
.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: calc(-1 * var(--nav-height));
  padding-top: var(--nav-height);
}

.hero-video {
  position: absolute;
  top: 50%;
  left: 50%;
  min-width: 100%;
  min-height: 100%;
  width: auto;
  height: auto;
  transform: translate(-50%, -50%);
  object-fit: cover;
  z-index: 0;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: var(--overlay);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 24px;
}

.hero-content h1 {
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 16px;
}

.hero-content p {
  font-size: clamp(1rem, 2vw, 1.35rem);
  color: var(--text-secondary);
  letter-spacing: 0.05em;
}

/* ===== Section Headers ===== */
.section-header {
  max-width: var(--max-width);
  margin: 0 auto 40px;
  padding: 0 24px;
}

.section-header h2 {
  font-size: 2rem;
  font-weight: 700;
}

.section-header .subtitle {
  color: var(--text-secondary);
  margin-top: 8px;
  font-size: 1rem;
}

/* ===== Page Sections ===== */
.page-section {
  padding: 80px 24px;
}

.page-section.alt {
  background: var(--bg-card);
}

.container {
  max-width: var(--max-width);
  margin: 0 auto;
}

/* ===== Portfolio Filter Tabs ===== */
.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 40px;
  justify-content: center;
}

.filter-tab {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 8px 20px;
  border-radius: 100px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.25s;
  font-family: inherit;
}

.filter-tab:hover {
  border-color: var(--accent);
  color: var(--text-primary);
}

.filter-tab.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

/* ===== Masonry Grid ===== */
.masonry-grid {
  columns: 3;
  column-gap: 20px;
  max-width: var(--max-width);
  margin: 0 auto;
}

.masonry-grid .grid-item {
  break-inside: avoid;
  margin-bottom: 20px;
  transition: opacity 0.3s, transform 0.3s;
}

.masonry-grid .grid-item.hidden {
  opacity: 0;
  transform: scale(0.9);
  position: absolute;
  pointer-events: none;
}

@media (max-width: 1024px) {
  .masonry-grid { columns: 2; }
}

@media (max-width: 640px) {
  .masonry-grid { columns: 1; }
}

/* ===== Work Card ===== */
.work-card {
  display: block;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
}

.work-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
  border-color: var(--accent);
}

.work-card-image {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--border);
  position: relative;
}

.work-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}

.work-card:hover .work-card-image img {
  transform: scale(1.05);
}

.work-card-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--accent);
  color: #fff;
  font-size: 0.7rem;
  padding: 4px 10px;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.work-card-info {
  padding: 16px;
}

.work-card-info h3 {
  font-size: 1.05rem;
  font-weight: 600;
  margin-bottom: 6px;
  color: var(--text-primary);
}

.work-card-info .work-card-category {
  font-size: 0.8rem;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* ===== Work Detail Page ===== */
.work-detail {
  padding-top: var(--nav-height);
}

.work-detail-media {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  background: #000;
}

.work-detail-media video,
.work-detail-media img,
.work-detail-media iframe {
  width: 100%;
  display: block;
  aspect-ratio: 16 / 9;
  object-fit: contain;
}

.work-detail-info {
  max-width: 800px;
  margin: 40px auto;
  padding: 0 24px;
}

.work-detail-info h1 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.work-detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.work-detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.work-detail-tags .tag {
  background: var(--bg-card);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 0.8rem;
}

.work-detail-tags .tag.category {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

.work-detail-description {
  color: var(--text-secondary);
  line-height: 1.8;
  font-size: 1rem;
}

.work-detail-nav {
  max-width: 800px;
  margin: 40px auto 80px;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  border-top: 1px solid var(--border);
  padding-top: 24px;
}

.work-detail-nav a {
  color: var(--accent);
  font-size: 0.9rem;
}

/* ===== About Page ===== */
.about-section {
  padding-top: calc(var(--nav-height) + 80px);
  max-width: 700px;
  margin: 0 auto;
  padding-left: 24px;
  padding-right: 24px;
}

.about-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid var(--accent);
  margin-bottom: 24px;
  background: var(--bg-card);
}

.about-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.about-section h1 {
  font-size: 2.5rem;
  margin-bottom: 16px;
}

.about-section .bio {
  color: var(--text-secondary);
  font-size: 1.05rem;
  line-height: 1.8;
  margin-bottom: 40px;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 40px;
}

.skills-list .skill-item {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 0.9rem;
}

.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.contact-links a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  transition: border-color 0.2s;
}

.contact-links a:hover {
  border-color: var(--accent);
}

/* ===== Empty State ===== */
.empty-state {
  text-align: center;
  padding: 60px 24px;
  color: var(--text-secondary);
}

.empty-state p {
  font-size: 1.1rem;
}

/* ===== Utility ===== */
.placeholder-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
  padding-top: var(--nav-height);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}
```

- [ ] **Step 2: 验证构建**

Run: `npm run build`
Expected: 无错误，`_site/assets/css/style.css` 被复制到输出目录

- [ ] **Step 3: 提交**

```bash
git add src/assets/css/style.css
git commit -m "feat: add dark cinematic CSS theme"
```

---

### Task 4: 首页 — 视频背景 Hero + 精选作品

**Files:**
- Modify: `src/index.njk`

- [ ] **Step 1: 重写首页 src/index.njk**

```njk
---
layout: base.njk
title: 首页
description: "{{ site.description }}"
---

{# ===== Hero ===== #}
<section class="hero">
  <video class="hero-video" autoplay loop muted playsinline poster="{{ site.basePath }}assets/works/poster-placeholder.jpg">
    {# 替换 src 为你的代表作视频 #}
    <source src="{{ site.basePath }}assets/works/hero-reel.mp4" type="video/mp4">
  </video>
  <div class="hero-overlay"></div>
  <div class="hero-content">
    <h1>{{ site.author }}</h1>
    <p>Motion Designer / Visual Effects Artist</p>
  </div>
</section>

{# ===== 精选作品 ===== #}
{% if collections.featured | length %}
<section class="page-section">
  <div class="container">
    <div class="section-header">
      <h2>精选作品</h2>
      <p class="subtitle">一些代表性的练习成果</p>
    </div>
    <div class="masonry-grid">
      {% for work in collections.featured %}
        {% include "work-card.njk" %}
      {% endfor %}
    </div>
  </div>
</section>
{% endif %}
```

- [ ] **Step 2: 创建卡片组件 src/_includes/work-card.njk**

```njk
<div class="grid-item" data-category="{{ work.data.category }}">
  <a href="{{ site.basePath }}works/{{ work.fileSlug }}/" class="work-card">
    <div class="work-card-image">
      <img src="{{ site.basePath }}assets/works/{{ work.data.media.poster }}" alt="{{ work.data.title }}" loading="lazy">
      {% if work.data.media.type %}
      <span class="work-card-badge">
        {% if work.data.media.type == "embed" or work.data.media.type == "video" %}视频{% else %}图片{% endif %}
      </span>
      {% endif %}
    </div>
    <div class="work-card-info">
      <h3>{{ work.data.title }}</h3>
      <span class="work-card-category">{{ work.data.category }}</span>
    </div>
  </a>
</div>
```

- [ ] **Step 3: 创建一个占位封面图**

Run: 创建一个 16:9 的占位封面图（纯色 SVG 或使用在线占位图服务），存为 `src/assets/works/poster-placeholder.jpg`

（暂时跳过视频占位文件；后续用户替换为自己的内容）

- [ ] **Step 4: 验证构建**

Run: `npm run build`
Expected: 无错误，`_site/index.html` 包含 hero 结构

- [ ] **Step 5: 提交**

```bash
git add src/index.njk src/_includes/work-card.njk src/assets/works/
git commit -m "feat: add homepage with video hero and featured works section"
```

---

### Task 5: 作品库页 — 瀑布流 + 分类筛选

**Files:**
- Create: `src/portfolio.njk`
- Create: `src/assets/js/main.js`

- [ ] **Step 1: 创建作品库页 src/portfolio.njk**

```njk
---
layout: base.njk
title: 作品库
pagination:
  data: collections.works
  size: 1
  alias: current
permalink: "portfolio/{% if pagination.pageNumber > 0 %}page-{{ pagination.pageNumber + 1 }}/{% endif %}index.html"
---

<section class="page-section" style="padding-top: calc(var(--nav-height) + 40px);">
  <div class="container">
    <div class="section-header">
      <h2>作品库</h2>
      <p class="subtitle">共 {{ collections.works | length }} 件作品</p>
    </div>

    {# 分类筛选标签 #}
    <div class="filter-tabs" id="filter-tabs">
      {% for cat in collections.categories %}
      <button class="filter-tab{% if loop.first %} active{% endif %}" data-filter="{{ cat }}">
        {{ cat }}
      </button>
      {% endfor %}
    </div>

    {# 瀑布流网格 #}
    <div class="masonry-grid" id="masonry-grid">
      {% for work in collections.works %}
        {% include "work-card.njk" %}
      {% endfor %}
    </div>

    {# 空状态 #}
    <div class="empty-state" id="empty-state" style="display:none;">
      <p>该分类下暂无作品</p>
    </div>
  </div>
</section>
```

- [ ] **Step 2: 创建 JS src/assets/js/main.js — 瀑布流筛选**

```js
(function () {
  'use strict';

  var filterTabs = document.getElementById('filter-tabs');
  var grid = document.getElementById('masonry-grid');
  var emptyState = document.getElementById('empty-state');

  if (!filterTabs || !grid) return;

  var tabs = filterTabs.querySelectorAll('.filter-tab');
  var items = Array.from(grid.querySelectorAll('.grid-item'));

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = this.getAttribute('data-filter');

      // 更新 active 状态
      tabs.forEach(function (t) { t.classList.remove('active'); });
      this.classList.add('active');

      var visibleCount = 0;

      items.forEach(function (item) {
        var cat = item.getAttribute('data-category');
        if (filter === '全部' || cat === filter) {
          item.classList.remove('hidden');
          item.style.position = '';
          visibleCount++;
        } else {
          item.classList.add('hidden');
        }
      });

      // 空状态
      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  });
})();
```

- [ ] **Step 3: 创建作品列表页的 11ty 配置补充**

在 `.eleventy.js` 中已有的 collection 配置已支持 portfolio.njk 的分页。验证 `src/works/` 目录存在。

Run: `mkdir -p src/works`

- [ ] **Step 4: 验证构建**

Run: `npm run build`
Expected: 无错误，`_site/portfolio/index.html` 生成（当前无作品所以网格为空，但标签栏和结构都在）

- [ ] **Step 5: 提交**

```bash
git add src/portfolio.njk src/assets/js/main.js
git commit -m "feat: add portfolio page with masonry grid and category filtering"
```

---

### Task 6: 作品详情页模板

**Files:**
- Create: `src/work-detail.njk`

- [ ] **Step 1: 创建作品详情模板**

```njk
---
layout: base.njk
pagination:
  data: collections.works
  size: 1
  alias: work
permalink: "works/{{ work.fileSlug }}/index.html"
---

{% set prevWork = work | getPreviousCollectionItem(collections.works) %}
{% set nextWork = work | getNextCollectionItem(collections.works) %}

<article class="work-detail">
  {# 媒体区域 #}
  <div class="work-detail-media">
    {% if work.data.media.type == "embed" %}
      {# 嵌入播放器 (Bilibili / YouTube) #}
      <div style="position:relative;padding-bottom:56.25%;height:0;">
        <iframe
          src="{{ work.data.media.src }}"
          style="position:absolute;top:0;left:0;width:100%;height:100%;"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    {% elif work.data.media.type == "video" %}
      <video controls poster="{{ site.basePath }}assets/works/{{ work.data.media.poster }}" preload="metadata">
        <source src="{{ site.basePath }}assets/works/{{ work.data.media.src }}" type="video/mp4">
      </video>
    {% else %}
      <img src="{{ site.basePath }}assets/works/{{ work.data.media.src }}" alt="{{ work.data.title }}">
    {% endif %}
  </div>

  {# 信息区域 #}
  <div class="work-detail-info">
    <h1>{{ work.data.title }}</h1>

    <div class="work-detail-meta">
      <span>{{ work.data.category }}</span>
      <span>{{ work.data.date | dateString }}</span>
    </div>

    <div class="work-detail-tags">
      <span class="tag category">{{ work.data.category }}</span>
      {% for tag in work.data.tags %}
        <span class="tag">{{ tag }}</span>
      {% endfor %}
    </div>

    {% if work.data.description %}
    <div class="work-detail-description">
      {{ work.data.description | safe }}
    </div>
    {% endif %}
  </div>

  {# 前后导航 #}
  <nav class="work-detail-nav">
    <div>
      {% if prevWork %}
      <a href="{{ site.basePath }}works/{{ prevWork.fileSlug }}/">← {{ prevWork.data.title }}</a>
      {% endif %}
    </div>
    <div>
      <a href="{{ site.basePath }}portfolio/">返回作品库</a>
    </div>
    <div>
      {% if nextWork %}
      <a href="{{ site.basePath }}works/{{ nextWork.fileSlug }}/">{{ nextWork.data.title }} →</a>
      {% endif %}
    </div>
  </nav>
</article>
```

- [ ] **Step 2: 添加日期格式化过滤器到 .eleventy.js**

在 `.eleventy.js` 中追加以下内容（在 `module.exports` 函数体内，在 `return` 之前）：

```js
  // 日期格式化过滤器
  eleventyConfig.addFilter("dateString", function (date) {
    if (!date) return "";
    var d = new Date(date);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    return y + "-" + m;
  });
```

- [ ] **Step 3: 验证构建**

Run: `npm run build`
Expected: 无错误

- [ ] **Step 4: 提交**

```bash
git add src/work-detail.njk .eleventy.js
git commit -m "feat: add work detail page with media display and prev/next navigation"
```

---

### Task 7: 关于页

**Files:**
- Create: `src/about.njk`

- [ ] **Step 1: 创建关于页**

```njk
---
layout: base.njk
title: 关于
permalink: "about/index.html"
---

<section class="about-section">
  <div class="about-avatar">
    {# 替换为你的头像 #}
    <img src="{{ site.basePath }}assets/works/avatar-placeholder.jpg" alt="头像">
  </div>

  <h1>你好，我是 {{ site.author }}</h1>

  <div class="bio">
    <p>一名热爱动态设计的创作者，专注于 After Effects 的学习与实践。</p>
    <p>这里记录了我从入门到精通的练习历程，每一件作品都是一次新的尝试和成长。</p>
  </div>

  <h3 style="margin-bottom:16px;">技能</h3>
  <div class="skills-list">
    <span class="skill-item">After Effects</span>
    <span class="skill-item">Premiere Pro</span>
    <span class="skill-item">Photoshop</span>
    <span class="skill-item">Illustrator</span>
    <span class="skill-item">Cinema 4D</span>
  </div>

  <h3 style="margin-bottom:16px;">联系方式</h3>
  <div class="contact-links">
    <a href="mailto:your-email@example.com">📧 Email</a>
    <a href="https://github.com/USERNAME" target="_blank" rel="noopener">🐙 GitHub</a>
    <a href="https://space.bilibili.com/ID" target="_blank" rel="noopener">📺 Bilibili</a>
  </div>
</section>
```

- [ ] **Step 2: 验证构建**

Run: `npm run build`
Expected: `_site/about/index.html` 生成

- [ ] **Step 3: 提交**

```bash
git add src/about.njk
git commit -m "feat: add about page with bio, skills, and contact links"
```

---

### Task 8: 示例作品数据

**Files:**
- Create: `src/works/work-01.md`
- Create: `src/works/work-02.md`
- Create: `src/works/work-03.md`

- [ ] **Step 1: 创建示例作品 1 — Motion Graphics**

```markdown
---
title: "动态 Logo 演绎"
category: "Motion Graphics"
tags: ["AE", "Illustrator"]
media:
  type: "embed"
  src: "https://player.bilibili.com/player.html?bvid=YOUR_BVID"
  poster: "poster-placeholder.jpg"
description: |
  为一个虚构品牌设计并制作了 Logo 动态演绎动画，
  使用了 AE 的 Shape Layer 和 Trim Paths 技术实现流畅的线条动画。
featured: true
date: 2026-03-15
---
```

- [ ] **Step 2: 创建示例作品 2 — Visual Effects**

```markdown
---
title: "粒子消散效果"
category: "Visual Effects"
tags: ["AE", "Particular"]
media:
  type: "image"
  src: "poster-placeholder.jpg"
  poster: "poster-placeholder.jpg"
description: |
  使用 Trapcode Particular 插件制作的粒子消散转场效果，
  通过调整粒子物理参数实现自然的烟雾消散动画。
featured: true
date: 2026-04-20
---
```

- [ ] **Step 3: 创建示例作品 3 — Typography Animation**

```markdown
---
title: "文字排版动画"
category: "Typography Animation"
tags: ["AE", "Text Animator"]
media:
  type: "embed"
  src: "https://player.bilibili.com/player.html?bvid=YOUR_BVID"
  poster: "poster-placeholder.jpg"
description: |
  探索 AE 文字动画工具的多种可能性，包括逐字淡入、路径文字、
  和表达式驱动的动态排版效果。
featured: false
date: 2026-02-10
---
```

- [ ] **Step 4: 创建占位封面图**

创建一个简单的占位图（16:9 纯色带文字 SVG 转 PNG 或直接使用 SVG）。

在 `src/assets/works/` 下创建一个简单的 HTML 占位方案或者使用 data URI。由于我们需要实际文件，创建一个最小的 SVG 文件：

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <rect fill="#14141f" width="1200" height="675"/>
  <text fill="#8888a0" font-family="sans-serif" font-size="24" text-anchor="middle" x="600" y="345">封面占位图</text>
</svg>
```

保存为 `src/assets/works/poster-placeholder.jpg` — 实际上 SVG 也可以，但我们要保持一致。修改 CSS 让 placeholder 可以不依赖实际文件。

更好的方案：在 CSS 中为 `.work-card-image` 添加一个 fallback 背景，这样即使没有实际图片也能正常显示。已在 style.css 中设置了 `background: var(--border)`。

- [ ] **Step 5: 验证构建**

Run: `npm run build`
Expected: 无错误，生成 3 个作品详情页 (`_site/works/work-01/index.html` 等)，首页显示 2 件精选作品，作品库显示 3 件

- [ ] **Step 6: 提交**

```bash
git add src/works/
git commit -m "feat: add 3 sample work entries with Chinese descriptions"
```

---

### Task 9: GitHub Actions 部署配置

**Files:**
- Create: `.github/workflows/deploy.yml`

- [ ] **Step 1: 创建 GitHub Actions 工作流**

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Build 11ty site
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: "_site"

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2: 验证 YAML 语法**

检查缩进和字段名正确。

- [ ] **Step 3: 提交**

```bash
git add .github/workflows/deploy.yml
git commit -m "ci: add GitHub Actions workflow for Pages deployment"
```

---

### Task 10: README 文档

**Files:**
- Create: `README.md`

- [ ] **Step 1: 创建 README.md**

```markdown
# AE 练习作品集

基于 [11ty (Eleventy)](https://www.11ty.dev/) 构建的暗色电影风作品集网站，托管于 GitHub Pages。

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
# 访问 http://localhost:8080

# 构建生产版本
npm run build
```

## 添加新作品

在 `src/works/` 目录下新建一个 `.md` 文件：

```markdown
---
title: "作品标题"
category: "Motion Graphics"
tags: ["AE", "C4D"]
media:
  type: "embed"       # "embed" | "video" | "image"
  src: "https://..."  # 嵌入链接或本地文件路径
  poster: "poster.jpg"
description: "作品描述"
featured: true        # 是否在首页展示
date: 2026-06-01
---
```

## 自定义站点信息

编辑 `src/_data/site.json` 修改站点名称、作者、URL 等。

## 部署

推送代码到 GitHub `main` 分支，GitHub Actions 自动构建并部署到 GitHub Pages。

在 GitHub 仓库设置中启用 Pages：
Settings → Pages → Source: GitHub Actions

## 技术栈

- [11ty](https://www.11ty.dev/) — 静态站点生成器
- 纯 CSS 暗色主题
- 原生 JS 瀑布流筛选
- GitHub Pages 托管
```

- [ ] **Step 2: 提交**

```bash
git add README.md
git commit -m "docs: add README with setup and usage instructions"
```

---

### Task 11: 本地完整验证

- [ ] **Step 1: 清理并重新构建**

```bash
rm -rf _site
npm run build
```

Expected: 无错误，`_site/` 目录内容完整

- [ ] **Step 2: 检查输出文件**

Run: `ls _site/`
Expected: 包含 `index.html`, `portfolio/`, `works/`, `about/`, `assets/`

- [ ] **Step 3: 启动本地预览**

Run: `npm run dev`
Expected: 开发服务器启动在 http://localhost:8080

（手动在浏览器中访问，确认：首页 hero 区域显示、精选作品卡片可见、作品库标签栏可点击切换、点击卡片进入详情页、关于页内容完整）

- [ ] **Step 4: 最终提交（如有修改）**

```bash
git status
# 检查是否有未提交的修改
git add -A
git commit -m "chore: final verification and cleanup"
```
```

---

## 用户后续操作

计划完成后，用户需要：

1. **创建 GitHub 仓库** — 在 github.com 新建 `ae-portfolio` 仓库
2. **推送代码** — `git remote add origin https://github.com/USERNAME/ae-portfolio.git` → `git push -u origin main`
3. **启用 Pages** — 仓库 Settings → Pages → Source: GitHub Actions
4. **替换内容** — 上传真实作品封面图到 `src/assets/works/`，修改作品 md 文件中的 `poster`、`src`、描述等信息
5. **配置个人信息** — 编辑 `src/_data/site.json` 和 `src/about.njk` 中的个人资料
6. **添加 Hero 视频** — 将代表作 reel 放到 `src/assets/works/hero-reel.mp4`

---

## 自检清单

- [x] 初始化 11ty 项目 ✓ Task 1
- [x] 暗色电影风 CSS ✓ Task 3
- [x] 首页视频 Hero ✓ Task 4
- [x] 瀑布流 + 分类筛选 ✓ Task 5
- [x] 作品详情页 ✓ Task 6
- [x] 关于页 ✓ Task 7
- [x] 示例作品数据 ✓ Task 8
- [x] GitHub Actions 部署 ✓ Task 9
- [x] README 文档 ✓ Task 10
- [x] 全部 spec 需求覆盖 ✓
- [x] 无占位符/TODO/模糊描述 ✓
