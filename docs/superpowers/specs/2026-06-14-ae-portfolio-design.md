# AE 练习作品集 — 设计文档

**日期:** 2026-06-14  
**项目:** After Effects 练习作品集网站  
**目标:** 在线展示 AE 练习成果，托管于 GitHub Pages

---

## 1. 概述

构建一个暗色电影风格的在线作品集网站，展示 After Effects 练习作品（视频动画 + 静态设计图，共 15+ 件）。使用 11ty 静态站点生成器构建，部署到 GitHub Pages。用户只需添加/编辑 Markdown 文件即可更新作品内容。

## 2. 设计目标

- **展示优先** — 作品是第一主角，网站本身不做过度设计抢风头
- **易于维护** — 新增作品只需添加一个数据文件，无需修改 HTML
- **边学边做** — 技术栈对初学者友好，过程中可学习静态站点构建、Git、前端基础
- **免费托管** — GitHub Pages 免费部署，零运维成本

## 3. 网站结构

### 页面树

```
首页 (index.njk)
 ├─ 作品库 (portfolio.njk)
 │   └─ 作品详情 (work-detail.njk)
 └─ 关于 (about.njk)
```

### 3.1 首页

- **Hero 区域:** 全屏视频背景循环播放（代表作 reel 或精选片段），暗色半透明遮罩覆盖
- **标题覆盖:** 创作者名称 + 一句话简介（如 "Motion Designer / VFX Artist"）
- **精选作品:** Hero 下方展示 4-6 件精选作品卡片（带 `featured: true` 标记）
- **导航栏:** 固定在顶部，包含 Logo、首页、作品库、关于 链接

### 3.2 作品库

- **顶部标签栏:** 横排分类标签（全部 / Motion Graphics / VFX / 角色动画 / 文字动画 / 合成），点击筛选
- **瀑布流网格:** Masonry 布局，卡片高度随封面比例自适应
- **作品卡片:** 封面缩略图 + 标题 + 分类标签，hover 时有微动效
- **空状态:** 当某分类下无作品时显示提示文字

### 3.3 作品详情

- **宽幅媒体区:** 视频（HTML5 `<video>` 或 YouTube/Bilibili 嵌入）或高清图片全宽展示
- **信息区:** 标题、分类标签、描述文字、使用的软件/工具、制作日期
- **导航:** 上一篇 / 下一篇 作品链接，返回作品库链接

### 3.4 关于

- 个人介绍（头像 + 简介文字）
- 技能列表
- 联系方式（Email、社交媒体链接）

## 4. 数据模型

### 作品条目（每个作品一个 Markdown 文件）

```yaml
---
title: "作品标题"
category: "Motion Graphics"       # 主分类
tags: ["AE", "C4D"]               # 软件/工具标签
type: "video"                     # "video" 或 "image"
media:
  type: "embed"                    # "embed"（在线视频嵌入）| "video"（本地MP4）| "image"（图片）
  src: "https://..."               # 嵌入URL 或 本地文件相对路径
  poster: "/assets/works/xxx.jpg"  # 封面缩略图（必填）
description: "作品描述..."
featured: true                    # 是否在首页展示
date: 2026-01-15                  # 制作日期
---
```

### 分类列表

- Motion Graphics（动态图形）
- Visual Effects（视觉特效）
- Character Animation（角色动画）
- Typography Animation（文字动画）
- Compositing（合成）
- Other（其他）

## 5. 视觉设计

### 色彩方案

| 用途 | 色值 |
|------|------|
| 主背景 | `#0a0a0f` 深黑 |
| 卡片/面板背景 | `#14141f` |
| 主文字 | `#e8e8ed` |
| 辅助文字 | `#8888a0` |
| 强调色（标签、链接） | `#ff6b35` 暖橙 |
| 卡片边框 | `#1e1e2e` |

### 字体

- 标题: 系统无衬线字体（优先 Arial/Helvetica → 思源黑体）
- 正文字体: 系统字体，保证加载速度
- 中文优化: 使用系统默认中文字体

### 动效

- 作品卡片 hover: 轻微上浮 + 阴影增强
- 分类标签切换: 瀑布流平滑过渡（CSS transition 或 Isotope.js）
- 页面滚动: 平滑滚动，视差微效果

## 6. 技术架构

### 构建工具

- **11ty (Eleventy)** — 静态站点生成器，零配置起步
- **Nunjucks** — 11ty 默认模板引擎，用于页面模板和布局复用

### 前端依赖

- **Masonry.js** 或 **Isotope.js** — 瀑布流布局 + 筛选动画
- **Plyr** (可选) — 自定义视频播放器皮肤，暗色风格
- **自定义 CSS** — 无 CSS 框架，手写暗色主题样式

### 项目结构

```
ae-portfolio/
├── src/
│   ├── _data/              # 全局数据文件
│   │   └── site.json       # 站点配置
│   ├── _includes/          # 模板组件
│   │   ├── base.njk        # 基础布局
│   │   ├── header.njk      # 导航栏
│   │   ├── footer.njk      # 页脚
│   │   └── work-card.njk   # 作品卡片组件
│   ├── works/              # 作品 Markdown 文件
│   │   ├── work-01.md
│   │   ├── work-02.md
│   │   └── ...
│   ├── assets/             # 静态资源
│   │   ├── css/
│   │   ├── js/
│   │   └── works/          # 作品媒体文件（或外部托管）
│   ├── index.njk           # 首页
│   ├── portfolio.njk       # 作品库
│   ├── about.njk           # 关于页
│   └── work-detail.njk     # 作品详情模板
├── .eleventy.js            # 11ty 配置
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions 部署
├── package.json
└── README.md
```

### 媒体资源策略

**视频:** GitHub 单文件限制 100MB，不建议直接存放视频。采用分层方案：

| 优先级 | 方案 | 适用场景 |
|--------|------|----------|
| 首选 | 上传到 Bilibili / YouTube，嵌入播放器 | 完整作品视频，展示完整动画 |
| 备选 | 转为 GIF/WebP 动图（< 10MB）存放在仓库 | 短循环片段，无需播放器 |
| 补充 | 本地 MP4（< 50MB）+ HTML5 `<video>` | 短小精悍的演示视频 |

**封面图:** 所有作品需提供一张封面缩略图（建议 16:9，1200px 宽），本地托管保证加载速度。

**图片:** 静态作品图片直接存放于 `src/assets/works/`，建议 WebP 格式，单张 < 500KB。

## 7. 部署流程

1. 本地开发: `npm run dev`（11ty 开发服务器）
2. 推送代码: `git push origin main`
3. GitHub Actions 自动构建 11ty 站点
4. 输出目录 `_site/` 部署到 GitHub Pages（`gh-pages` 分支）
5. 访问: `https://<username>.github.io/ae-portfolio/`

## 8. 非功能性需求

- **性能:** 图片懒加载、视频封面预加载、CSS/JS 最小化
- **响应式:** 移动端/平板/桌面三档适配（瀑布流在移动端退化为单列）
- **可访问性:** 语义化 HTML、图片 alt 文本、键盘导航
- **SEO:** 每个作品页面独立 `<title>` 和 meta 描述

---

## 设计决策记录

| 决策 | 选项 | 理由 |
|------|------|------|
| 技术方案 | 11ty > 纯静态 > SPA | 数据驱动 + 学习曲线温和 |
| 视觉风格 | 暗色电影风 | 契合 AE / 动态设计专业感 |
| 作品布局 | 瀑布流网格 | 适应混合比例，空间利用率高 |
| 分类筛选 | 顶部标签栏 | 经典直观，实现简单 |
| 首页 Hero | 全屏视频背景 | 直接展示动态能力，冲击力强 |
| 详情页 | 宽幅媒体在上 | 视频优先，信息跟随内容 |
