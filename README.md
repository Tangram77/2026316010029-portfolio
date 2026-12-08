# 卿筱苑的博客

学号：2026316010029

## 项目简介

这是一个基于 HTML、CSS 和原生 JavaScript 的静态个人博客，用于记录技术学习、大学生活与兴趣日常。站点包含首页（精选 + 搜索筛选 + 文章列表）、文章详情页、归档页、关于页与自定义 404 页，支持关键词搜索、分类筛选、深浅主题切换与阅读进度显示。

本博客是《开发工具与工程实践》课程的期末作品，代码托管在公开仓库，部署在 Linux 服务器上由 Nginx 提供服务。

## 技术栈

- HTML5
- CSS3
- JavaScript（原生，无框架依赖）
- Git / SourceTree
- Linux + Nginx

## 目录结构

```text
.
├── index.html            首页
├── archive.html          归档（按时间列出全部文章）
├── about.html            关于我
├── 404.html              自定义错误页
├── style.css             全站样式
├── script.js             主题切换 / 分类筛选 / 目录与上下篇
├── README.md
├── assets/               8 张文章封面（自绘 SVG）
│   ├── cover-git.svg
│   ├── cover-nginx.svg
│   ├── cover-ai.svg
│   ├── cover-final-week.svg
│   ├── cover-junior.svg
│   ├── cover-game.svg
│   ├── cover-anime.svg
│   ├── cover-why-blog.svg
│   ├── diagram-git-timeline.svg   正文示意图
│   ├── diagram-ai-loop.svg
│   └── diagram-deploy-flow.svg
└── posts/                文章页
    ├── git-commits.html
    ├── nginx-deploy.html
    ├── ai-writing.html
    ├── final-week.html
    ├── junior-year.html
    ├── game-design.html
    ├── anime-movie.html
    └── why-blog.html
```

## 页面特性

- **搜索**：首页按标题、摘要与分类关键词实时过滤，可与分类筛选叠加，无结果时给出提示。
- **分类筛选**：首页按技术、生活、兴趣、随笔筛选文章，原生 JavaScript 实现。
- **封面与图示**：8 篇文章各配一张同风格 SVG 封面，首页作缩略图、文章页作头图；技术文章另配自绘流程图。
- **代码复制**：文章页代码块悬停出现「复制」按钮，一键复制命令。
- **文章目录**：文章页根据正文的二级标题自动生成目录，点击可跳转到对应小节。
- **阅读进度**：文章页顶部细进度条随滚动填充，长文阅读时能看到当前位置。
- **同类与上下篇**：文末先给出同分类文章，再按时间给出上一篇 / 下一篇。
- **归档页**：按年月列出全部 8 篇文章，带日期与分类。
- **深浅主题**：导航栏右侧按钮切换，偏好保存在浏览器本地。
- **文章页**：统一排版，支持标题层级、代码块、引用、列表与配图。
- **首屏数据条**：文章数、分类数与最近更新日期。
- **响应式**：桌面双栏、手机单栏，导航自动折叠为菜单按钮。
- **错误页**：`404.html` 供 Nginx 配置 `error_page` 使用。

## 本地预览

直接用浏览器打开 `index.html` 即可，无需安装依赖或构建。若要在本地点开文章、归档等页面跳转，建议在项目目录执行 `python -m http.server 8000` 后访问 `http://127.0.0.1:8000/`，避免部分预览工具的单文件限制。

## 内容说明

- 8 篇文章均已写完，无占位内容。
- 技术类文章基于本次真实项目过程撰写：Git 分次提交、Nginx 部署流程、AI 辅助开发的实际踩坑。
- 生活与兴趣类文章为个人视角的记录与观察，可按自己的真实经历继续修改。
- 部署截图将在服务器上线后补入 `assets/`，并在 Nginx 部署一文中引用。

## 部署说明

1. 准备 Linux 服务器，安装 Nginx。
2. 将本目录上传至站点目录，例如 `/var/www/blog`，推荐使用 `git pull`。
3. 配置 Nginx `root` 指向该目录，执行 `nginx -t` 检查语法。
4. 重载 Nginx，浏览器访问公网 IP 验证首页。

## 仓库地址

https://github.com/Tangram77/2026316010029-portfolio
