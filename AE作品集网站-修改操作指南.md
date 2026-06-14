# AE 练习作品集网站 — 修改操作指南

**线上地址：** https://bileis.github.io/ae-portfolio/

**GitHub 仓库：** https://github.com/Bileis/ae-portfolio

**技术栈：** 11ty (Eleventy) 静态站点生成器 + Nunjucks 模板 + 纯 CSS 暗色主题 + GitHub Pages

---

## 一、项目文件结构

```
ae-portfolio/
├── .eleventy.js                  # 11ty 构建配置（一般不需要改）
├── package.json                  # 项目依赖定义（不需要改）
├── README.md                     # 项目说明
├── .gitignore                    # Git 忽略规则（不需要改）
├── .github/
│   └── workflows/
│       └── deploy.yml            # GitHub Actions 自动部署配置
└── src/                          # ★ 所有要修改的文件都在这里
    ├── _data/
    │   ├── site.json             # ★ 站点全局信息（名称、作者、URL）
    │   └── build.js              # 构建年份（自动，不需要改）
    ├── _includes/                # 模板组件
    │   ├── base.njk              # ★ HTML 骨架（改 SEO/OG 标签）
    │   ├── header.njk            # ★ 导航栏（改菜单）
    │   ├── footer.njk            # ★ 页脚（改版权信息）
    │   └── work-card.njk         # 作品卡片组件（一般不需要改）
    ├── assets/
    │   ├── css/
    │   │   └── style.css         # ★ 全部样式（改配色、字体等）
    │   └── js/
    │   │   └── main.js           # 筛选逻辑（一般不需要改）
    │   └── works/                # ★ 作品图片/封面文件
    │       └── poster-placeholder.svg
    ├── works/                    # ★ 作品数据文件（每个作品一个 .md）
    │   ├── work-01.md
    │   ├── work-02.md
    │   └── work-03.md
    ├── index.njk                 # ★ 首页模板
    ├── portfolio.njk             # 作品库模板（一般不需要改）
    ├── work-detail.njk           # 作品详情模板（一般不需要改）
    └── about.njk                 # ★ 关于页模板
```

> ★ 标记的是你日常需要修改的文件。

---

## 二、修改个人信息

### 2.1 修改站点名称和作者

**文件：** `src/_data/site.json`

```json
{
  "title": "你的作品集名称",          // ← 改这里
  "author": "你的名字",              // ← 改这里
  "description": "你的描述",          // ← 改这里
  "role": "Motion Designer / VFX",   // ← 改这里
  "url": "https://bileis.github.io/ae-portfolio",
  "basePath": "/ae-portfolio/"
}
```

### 2.2 修改关于页

**文件：** `src/about.njk`

修改内容：
- 头像图片：把 `src/assets/works/poster-placeholder.svg` 替换为你的真实头像，然后改路径
- 个人介绍：修改 `<div class="bio">` 里的两段 `<p>` 文字
- 技能列表：修改 `<div class="skills-list">` 里的技能项
- 联系方式：修改邮箱、GitHub 链接、Bilibili 链接

### 2.3 修改页脚

**文件：** `src/_includes/footer.njk`

页脚自动显示 `© 年份 作者名`，年份自动更新。

---

## 三、如何添加新作品

在 `src/works/` 目录下新建一个 `.md` 文件，文件名随意（如 `work-04.md`）：

```markdown
---
title: "作品标题"
category: "Motion Graphics"       # 分类，可选：Motion Graphics / Visual Effects /
                                   # Character Animation / Typography Animation /
                                   # Compositing / Other
tags: ["AE", "C4D"]               # 使用的软件/工具
media:
  type: "embed"                   # "embed"=嵌入视频 | "video"=本地MP4 | "image"=图片
  src: "https://..."              # B站/YouTube 嵌入链接，或本地文件路径
  poster: "poster.jpg"            # 封面缩略图文件名（放到 src/assets/works/ 下）
description: |
  作品描述文字，支持多行。
  第二行文字。
featured: true                    # true=显示在首页  false=只在作品库
date: 2026-06-15                  # 制作日期
permalink: false                  # ★ 必须保留这行，防止构建冲突
---
```

### 3.1 三种媒体类型

| 类型 | type 值 | src 值写法 | 说明 |
|------|---------|-----------|------|
| B站视频 | `embed` | B站视频的嵌入链接 | 视频放 B站，网站嵌入播放 |
| 本地视频 | `video` | `hero-reel.mp4` | MP4 文件放在 `src/assets/works/` 下 |
| 图片 | `image` | `poster.jpg` | 图片文件放在 `src/assets/works/` 下 |

### 3.2 B站视频嵌入链接获取方法

1. 打开 B站视频播放页
2. 视频下方点 **分享** → 点 **嵌入代码**
3. 复制 `src="..."` 里的 URL（类似 `//player.bilibili.com/player.html?bvid=...`）
4. 前面加上 `https:`

### 3.3 封面图要求

- 尺寸建议：16:9，1200×675 像素
- 格式：JPG 或 WebP
- 放位置：`src/assets/works/` 目录下
- 在作品的 `poster` 字段填文件名即可

---

## 四、修改首页 Hero 视频

**文件：** `src/index.njk` 第 10 行

```html
<source src="{{ site.basePath }}assets/works/hero-reel.mp4" type="video/mp4">
```

将 `hero-reel.mp4` 替换为你的代表作视频文件名（MP4 格式），把视频文件放到 `src/assets/works/` 下。

Hero 视频建议：
- 时长 10-30 秒循环片段
- 无声音（`muted` 属性已开启）
- 分辨率 1080p
- 文件大小控制在 20MB 以内

---

## 五、修改页面样式

### 5.1 修改配色

**文件：** `src/assets/css/style.css` 开头部分

```css
:root {
  --bg-primary: #0a0a0f;       /* 主背景色（改这里换整体暗度） */
  --bg-card: #14141f;           /* 卡片背景色 */
  --text-primary: #e8e8ed;     /* 主文字颜色 */
  --text-secondary: #8888a0;   /* 辅助文字颜色 */
  --accent: #ff6b35;           /* ★ 强调色（改这里换主题色） */
  --accent-hover: #ff8a5c;     /* 强调色悬停态 */
  --border: #1e1e2e;           /* 边框颜色 */
}
```

### 5.2 修改字体

**文件：** `src/assets/css/style.css` 第 41 行附近

```css
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
    "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", ...;
}
```

---

## 六、修改导航菜单

**文件：** `src/_includes/header.njk`

```html
<nav class="nav-links">
  <a href="{{ site.basePath }}">首页</a>
  <a href="{{ site.basePath }}portfolio/">作品库</a>
  <a href="{{ site.basePath }}about/">关于</a>
  <!-- 在这里添加新的导航链接 -->
</nav>
```

---

## 七、修改 SEO / 社交分享信息

**文件：** `src/_includes/base.njk` 的 `<head>` 部分

- Open Graph 标签（分享到微信/QQ/Twitter 时的预览卡片）：修改 `og:title`、`og:description` 相关逻辑
- 网站图标（favicon）：第 9 行附近，修改 SVG emoji 为你的自定义图标

---

## 八、本地开发与部署流程

### 8.1 环境准备（首次）

```bash
# 克隆仓库
git clone https://github.com/Bileis/ae-portfolio.git
cd ae-portfolio

# 安装依赖
npm install
```

### 8.2 本地预览

```bash
# 启动开发服务器
npm run dev

# 浏览器打开 http://localhost:8080
# 修改文件后自动刷新
```

### 8.3 提交并部署

```bash
# 1. 添加修改
git add .

# 2. 提交
git commit -m "描述你的修改"

# 3. 推送到 GitHub（自动部署）
git push origin main
```

推送后等待 1-2 分钟，GitHub Actions 自动构建部署。打开 https://github.com/Bileis/ae-portfolio/actions 可以看进度。

---

## 九、修改操作速查表

| 想做什么 | 改哪个文件 | 改什么地方 |
|---------|-----------|-----------|
| 改作者名字 | `src/_data/site.json` | `author` 字段 |
| 改网站标题 | `src/_data/site.json` | `title` 字段 |
| 改角色描述 | `src/_data/site.json` | `role` 字段 |
| 添加新作品 | `src/works/` 下新建 `.md` | 按第三章模板写 |
| 修改现有作品 | `src/works/` 下对应 `.md` | 修改字段内容 |
| 改首页 Hero 视频 | `src/index.njk` | 第 10 行 `<source>` |
| 改关于页文字 | `src/about.njk` | bio/skills/contact |
| 改导航菜单 | `src/_includes/header.njk` | `<nav>` 里的链接 |
| 改页脚信息 | `src/_includes/footer.njk` | 版权文字 |
| 换主题颜色 | `src/assets/css/style.css` | `:root` 里的 `--accent` |
| 换背景颜色 | `src/assets/css/style.css` | `:root` 里的 `--bg-primary` |
| 改 SEO 标签 | `src/_includes/base.njk` | `<head>` 里 og 标签 |
| 上传封面图 | `src/assets/works/` | 图片文件放这 |

---

## 十、常见问题

**Q：推送到 GitHub 后网站没更新？**
A：打开 https://github.com/Bileis/ae-portfolio/actions 看 workflow 是否跑完变绿。绿了后等 1 分钟刷新。

**Q：本地 `npm run dev` 报错？**
A：确认在项目根目录下执行，确认 `npm install` 已跑过。

**Q：视频在网站上播不了？**
A：检查 `src` 链接是否正确。B站嵌入链接要有 `https:` 前缀。

**Q：想修改分类列表？**
A：分类是自动从作品 md 文件的 `category` 字段提取的，不需要单独配置。写新分类名即可。

**Q：想换域名？**
A：改 `src/_data/site.json` 里的 `url` 和 `basePath`。如果用自定义域名，还要在 GitHub Pages 设置里绑定。

---

## 十一、重要提示

1. **每次修改后都要 `git push`**，否则只在本地生效
2. **不要在 GitHub 网页上直接编辑文件**，会和本地冲突。始终在本地改 → 提交 → 推送
3. **视频文件不要直接放仓库**，GitHub 限制单文件 100MB，大视频上传 B站/YouTube
4. **封面图控制在 500KB 以内**，保证加载速度
5. **作品 .md 文件里 `permalink: false` 这行不要删**，否则构建会报错
