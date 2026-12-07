# Heruo 博客

Heruo 的个人博客，部署于 https://heruoqwq.github.io/ 。

首页读取 Heruo OJ 中账号 ID 1 的公开文章。管理页面通过原有后端验证站长密码，并读取、发表和编辑账号 ID 1 的文章和草稿。正文支持 Markdown、LaTeX 和可折叠提示块。

在首页点「管理登录」，输入原有管理密码即可写文章。新发布的文章存入原有文章数据库。

## 本地预览

```sh
npm ci
npm run dev
```

仓库的 Pages 发布来源选择 GitHub Actions。每次提交到 `main` 会自动重新发布前端页面。
