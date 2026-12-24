# VLB v1.0 task
- [x] 三个原始交付 ZIP 已取回并复用
- [x] AISTD 固定规范 ZIP SHA256 核验
- [x] pnpm workspace、独立 app、品牌共享、静态部署模板、CI 参考
- [x] 官网初稿、Demo 交互、Identity 原十页迁移
- [x] TypeScript + mock 逻辑 + 静态生产构建（详见 verification）
- [x] Chromium 实际浏览器主要交互、四宽度与十页多语言检查
- [ ] 用户审核母品牌文案、正式上线内容及视觉
- [ ] 生产 Caddy validate/实际 TLS、DNS、已有 auth OIDC 回归/回滚
- [ ] 运营者批准 Identity 法律文本，Google 审核
- [ ] 实际 CI runner 与镜像 digest、Umami 可选接入
- [ ] 正式 WCAG AA 全量验收

- [ ] GitHub Pages Source=GitHub Actions、默认站点发布验收、自定义域名/DNS/TLS 切换

## Web 1.1.0 — 法律页面审核稿
- [x] 官网增加 /terms/、/privacy/ 独立静态中英文入口，并在页脚可达。
- [x] 本地 pnpm frozen install、make check、make build 均通过（exit 0）；独立 HTTP 测试确认无尾斜杠跳转、两个页面及 CSS 200、未知路径 404。
- [ ] 本地 Chromium 运行环境缺失二进制，Playwright 下载返回 403；浏览器回归仍待验证。
- [ ] 运营者确认主体、支持/隐私邮箱、实际 Identity 处理规则、正式生效日期；正式批准后去掉 draft/noindex。不能提前提交 OAuth 审核。
- [ ] vlb.cn DNS/TLS 切换与已有业务域名回归。

## Web 1.1.1 — 静态首页
- [x] 首页使用 React 构建时预渲染成完整 HTML，生产不需要 JS；增加 Identity 登录用途说明、直接隐私入口、robots.txt。
- [x] make setup（指定工作区可写 pnpm store）、make check、make build 全部通过；本地 HTTP 验证首页、双法律路由及其尾斜杠跳转、CSS/图片资源及 robots.txt 200、未知路径 404；首页/法律页均无 script。
- [x] 首页与法律 CSS 的 SHA256 与 1.1.0 构建一致。
- [ ] Playwright 浏览器复验未完成：Chromium 启动脚本存在，但真实二进制缺失；新增无 JS 浏览器测试供可用环境执行。
- [ ] Google Search Console 实际网址测试、正式政策确认及最终审核；未变更 Dex/Casdoor 或其认证流程。

## Web 1.1.2 — VLB 正式政策
- [x] 运营者确认 VLB、support@vlb.cn、Google 仅基本账号资料；更新官网与 VLB Identity 中英政策和条款，去掉审核标志、noindex。
- [x] make setup、make check、make build-web 均通过；本地 HTTP 检查完整 HTML/双语联系、无 JS/noindex、尾斜杠、资源、robots.txt 与 404。
- [ ] 运营者须持续履行正式政策承诺，包括邮箱处理账号/数据删除请求、最低限度数据保留、授权及数据用途限制，核对实际认证配置与日志/备份生命周期。未访问生产账号数据库或验证删除、保留流程。
- [ ] 自建服务器更新与 Google 品牌最终审核。未改动 auth.vlb.cn、Dex、Casdoor 或 Identity 候选草案。
