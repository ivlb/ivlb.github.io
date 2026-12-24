# @vlb/web

独立部署的静态应用，版本见 VERSION。根目录运行 `pnpm --filter @vlb/web dev` 或 `make run-web`；独立构建 `make build-web`。只发布 dist；部署见 ../../docs/deployment.md。不要引入外部 API、生产凭据或未批准服务。遵守根 AGENTS.md。

法律页面为独立静态入口：`/privacy/`、`/terms/`，覆盖 VLB 官网与 VLB Identity 基本身份认证。运营者确认 VLB、support@vlb.cn 和 Google 基本资料授权；公开政策所载保留、删除及数据用途限制需要运营者实际持续执行。

首页生产构建预渲染 React 内容为无 JS 的 HTML，CSS 与品牌资源仍由 Vite 构建。无需浏览器执行 JS 即可读取产品、Identity 和法律链接；开发模式仍使用 React。
