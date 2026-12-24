# Codex · VLB Monorepo v1.0 实施任务

目标：一个轻量 VLB repo，apps/web、demo、identity 三个独立静态应用，packages/brand，deploy、docs。禁止自动 push、部署，禁止建立后端/DB、Turborepo、个人官网迁移。

1. 先读 AGENTS.md、README.md、docs/standards/SOURCES.md、固定标准 ZIP、task.md。核对实际仓库状态、版本与新增范围。若已有用户代码，先比较并避免覆盖。
2. 运行 make setup → make check → make build；验证依赖 lock、品牌共享、独立 build；使用实际浏览器执行 python3 tests/browser.py（先安装 Playwright Chromium）。不声称通过未运行项。
3. 让 vlb.cn 产品描述、视觉、链接经用户确认。仅将真实产品作为独立入口，不增加后台。按需求修复移动端、键盘、WCAG AA。
4. demo 保留浏览器 Mock，按后续实际需要逐段将 JS adapter 转 TS，不必大规模重写。若接入真实 NovaStack/Xfer/AISTD 项目，先读取其 AGENTS/schema，另行任务；禁止连接 production。验收 3 产品操作、失败重试、非法命令、单产品重置、两 Tab 隔离。
5. identity 原十页保留草案状态；运营者确认政策和 Google 数据处理后才修改。校验现有 Casdoor 路由和 OIDC 回调，不替换真实 proxy 配置。否则不部署根路径。
6. 现有 Caddy 仅合并候选站点，先确认 host/container root、TLS、upstream；实际 validate、smoke、回滚。现有 CI 选择 Gitea/Woodpecker 一种，runner 工具链固定；仅 check/build，发布需单独审批。镜像 digest 由真实 registry 验证，依赖审计与安全门禁；不要求新服务。
7. 每次改动维护对应 VERSION / package.json / CHANGELOG / changes，shared brand 影响全部依赖 app；更新 task.md 和 verification.md。保留已有标准 ZIP SHA，不虚构 CI 或公网结果。交付用户审核，不 commit/push，除非明确授权。
