# 卿筱苑 · 个人作品集

学号：2026316010029

## 项目简介

这是一个基于 HTML、CSS 和原生 JavaScript 的静态单页作品集，用于展示《开发工具与工程实践》课程中的三项真实实践：个人网站部署实践、Git 版本管理实践、AI 辅助开发实验。页面包含首屏、关于我、项目作品、开发流程、更新动态和联系方式六个板块。

## 技术栈

- HTML5
- CSS3
- JavaScript（原生，无框架依赖）
- Git
- Linux + Nginx

## 目录结构

```text
.
├── index.html
├── style.css
├── script.js
└── README.md
```

## 本地预览

直接用浏览器打开 `index.html` 即可，无需安装依赖或执行构建命令。也可以在 VS Code 中安装 Live Server 插件后预览。

## 版本更新演示

`script.js` 顶部的 `SITE_VERSION` 当前为 `v1.0`，页面「更新动态」区域会显示该版本号。后续演示时只需要修改这一行，再执行 Git 提交推送、服务器更新和浏览器刷新，就能看到版本变化。

## 部署说明

1. 准备一台 Linux 服务器，并安装 Nginx。
2. 将本目录中的文件上传到服务器站点目录，例如 `/var/www/portfolio`；推荐使用 `git pull`。
3. 配置 Nginx 的 `root` 指向该目录，执行 `nginx -t` 检查语法。
4. 重启或重载 Nginx，在浏览器中通过公网 IP 或域名访问首页。

## 待替换信息

- Gitee 或 GitHub 仓库地址
- 联系邮箱
- 服务器公网 IP 或域名
