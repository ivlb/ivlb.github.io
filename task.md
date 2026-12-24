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
