# VLB Monorepo v1.0

一个仓库，三个轻量应用，统一品牌与部署。**生产只需要 GitHub Pages + 已有 Caddy 的静态文件托管**。不新建 API、数据库、队列、Turborepo 或管理后台；不迁移 helibin.com，不改变 NovaStack/Xfer/AISTD 的独立项目。

| 应用 | 域名 | 发布物 | 本地端口 |
| --- | --- | --- | --- |
| @vlb/web | vlb.cn | apps/web/dist/ | 5173 |
| @vlb/demo | demo.vlb.cn | apps/demo/dist/ | 5174 |
| @vlb/identity | auth.vlb.cn（审查后启用公开页面） | apps/identity/dist/ | 5175 |
| @vlb/brand | 无 | 共享静态品牌资产 | — |

## 快速开始

需要 Node.js 24（验收 24.24.0）、pnpm 11.25.0、make。版本固定在 package.json 与 pnpm-lock.yaml。只批准 esbuild 必需安装脚本。

~~~sh
npm install --global pnpm@11.25.0
make setup
make check
make build
make run-web
# 另开终端，按需运行
make run-demo
make run-identity
~~~

浏览器打开对应 localhost 端口；服务监听 127.0.0.1，不公开 Vite dev server。独立构建：`make build-web`、`make build-demo`、`make build-identity`。CI 同样调用三个 Make 任务。

## 生产发布

官网由 GitHub Actions 构建 apps/web/dist 并发布至 GitHub Pages（默认 ivlb.github.io，配置自定义域名 vlb.cn 后启用 HTTPS）。在 Settings → Pages 中选择 GitHub Actions，先确认 DNS 与现有 Caddy 入口再切换域名。Demo 与 Identity 保留以下 Caddy 部署方式。

先验收，再将对应 dist 发布到现有 Caddy 的 /srv/vlb/{web,demo,identity}（容器内路径；宿主实际挂载路径需确认）。详见 [部署手册](docs/deployment.md)。Identity 静态页默认是待批准草案，不能直接上线或用于 Google 审核。真实 OAuth 路径和 Casdoor upstream 必须保留。

可选本地 Compose 仅启动一个静态 Caddy 预览容器，需填写经过确认的 Caddy 固定 tag+digest。已有 Caddy 时完全不要启动它。

## 边界
- Demo 使用旧原型的虚拟请求与内存数据，完全不接 prod，也不执行 AISTD CLI。React 外壳 + 已验证 JavaScript adapter（渐进迁移，不伪称已全部重写 TypeScript）。
- Identity 使用原中英文内容，经 React 构建时预渲染为十个无 JS 页面；不实现身份认证，认证仍由 Casdoor 提供。
- 官网仅呈现确认过的产品方向，链接域名为现有/规划入口，不表示在线状态。个人官网仅链接。
- Umami 默认关闭；现有第三方服务只维护经审核的部署配置，不迁移真实密码/数据库。此包未新增第三方服务配置实例或运行其容器。

[AISTD 依据](docs/standards/SOURCES.md) · [视觉规范](docs/design/visual.md) · [Codex 任务书](CODEX-TASK.md) · [验收记录](docs/verification.md)
