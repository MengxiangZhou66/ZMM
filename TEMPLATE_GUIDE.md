# 周梦梦作品集网站

这是一个纯静态的视觉设计师作品集网站。首页、作品、关于、联系和作品详情页均使用相对路径，适合本地静态服务器与 GitHub Pages。

## 增加新作品

在 `data/projects.js` 的 `projects` 数组中增加一项，并填写：

- `title`：作品名称
- `category`：分类 ID（须与 `categories` 中的 ID 一致）
- `year`：年份；未知可填写“待补充”
- `cover`：封面图片相对路径
- `images`：详情页图片相对路径数组
- `description`：作品简介
- `role`：本人承担的工作；未知填写“待补充”

图片统一放在 `assets/images/zhou-mengmeng/`，文件名使用英文小写、连字符和序号，例如 `cultural-new-project-01.webp`。优先使用 WebP，保持原图比例。

## 修改基本资料与主题

- `data/profile.js`：姓名、简介、教育背景、能力方向、首屏图和安全的联系文案。
- `css/theme.css`：背景、正文、强调色与字体。
- `css/style.css`：页面布局与响应式样式。

不要在未确认前添加电话、出生日期、微信二维码或其他私人信息。

## 本地预览

运行 `node preview-server.cjs` 后访问 `http://127.0.0.1:8080/`。
