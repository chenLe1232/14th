# Next.js Fullstack App (pnpm)

这是一个使用 **Next.js（主流全栈框架）** 搭建的全栈应用示例，包含：

- 前端页面（App Router）
- 后端 API 服务（Route Handlers）
- 简单服务层（`lib/services`）
- 使用 **pnpm** 进行依赖管理

> 构建说明：页面不再依赖构建期请求 `localhost`，避免 `next build` 阶段因本地服务未启动导致失败。

## 1. 本地启动

```bash
cd code-repo
pnpm install
pnpm dev
```

打开：`http://localhost:3000`

接口示例：
- `GET /api/hello`
- `GET /api/health`

## 2. 构建与生产启动

```bash
pnpm build
pnpm start
```

## 3. 推送到 GitHub（新仓库）

先在 GitHub 创建一个空仓库（例如：`next-fullstack-app`），再执行：

```bash
git init
git add .
git commit -m "feat: init next.js fullstack app with pnpm"
git branch -M master
git remote add origin git@github.com:<your-username>/next-fullstack-app.git
git push -u origin master
```

如果你要覆盖远端 `master`（强制推送）：

```bash
git push -f origin master
```

## 4. 项目结构

```text
code-repo/
├─ app/
│  ├─ api/
│  │  ├─ health/route.js
│  │  └─ hello/route.js
│  ├─ layout.js
│  └─ page.js
├─ lib/
│  └─ services/
│     └─ helloService.js
├─ .gitignore
├─ jsconfig.json
├─ next.config.mjs
└─ package.json
```
