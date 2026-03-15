# 课堂反馈工作台（GitHub + Vercel + Supabase）

本项目结构：
- 前端页面：`index.html / login.html / register.html / feedback.html`
- 前端脚本：`js/auth.js`（调用 `/api/*`）
- API（Vercel Functions）：`/api/*.js`
- 数据库初始化脚本：`supabase/sql/init.sql`

## 1. Supabase 建库

1) 在 Supabase 新建项目
2) 打开 SQL Editor，执行 [`supabase/sql/init.sql`](./supabase/sql/init.sql)
3) 到 `Project Settings -> Database` 复制连接串（Connection string）

建议使用 transaction pooler 或 direct connection，连接串里保留 `sslmode=require`。

## 2. 推到 GitHub

在项目根目录执行：

```bash
cd /Users/zzxr/Desktop/正价反馈/课堂反馈工作台_重建版
git init
git add .
git commit -m "init: vercel + supabase auth app"
# 新建你的 GitHub 仓库后，把 <YOUR_REPO_URL> 换成仓库地址
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

## 3. Vercel 部署

### 方式A：Vercel 网页导入（推荐）
1) 登录 Vercel
2) `Add New -> Project`，选择该 GitHub 仓库
3) Framework 选 `Other`
4) Build Command 留空，Output Directory 留空（根目录静态文件直接部署）
5) 在 Environment Variables 配置：

- `DATABASE_URL` = 你的 Supabase Postgres 连接串
- `JWT_SECRET` = 一段强随机字符串
- `JWT_EXPIRES_IN` = `7d`
- `NODE_ENV` = `production`

6) 点 Deploy

### 方式B：CLI（若本地已安装 vercel）
```bash
vercel
vercel env add DATABASE_URL
vercel env add JWT_SECRET
vercel env add JWT_EXPIRES_IN
vercel env add NODE_ENV
vercel --prod
```

## 4. 部署后验证

- 打开 `/register` 注册账号
- 打开 `/login` 登录
- 登录后进入 `/feedback`
- 打开 `/api/health` 看是否返回 `{ ok: true }`

## 5. 安全与生产建议

- `JWT_SECRET` 必须足够复杂且定期轮换
- 生产必须 HTTPS（Vercel 默认）
- Cookie 已设置 `HttpOnly + SameSite=Lax + Secure(生产)`
- 建议在 Vercel 前加基础限流/防刷策略

## 6. 说明

- 账号信息存储在 Supabase PostgreSQL `public.users` 表
- 前端不保存账号密码，仅依赖服务端签发 Cookie 登录态
