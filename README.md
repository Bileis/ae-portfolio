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
