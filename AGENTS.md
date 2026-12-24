# VLB project rules
先读本文件、目标 app/README.md、docs/standards/SOURCES.md、docs/architecture.md、docs/deployment.md 与 docs/design/visual.md。AISTD 固定规范原文在 docs/standards/ 两个 ZIP；只读，不改写。必要时解压到临时目录阅读原文。规则优先级：安全/部署 > 根 AGENTS > app AGENTS > 已有约定。

- 一个仓库、静态优先，pnpm workspace。不要引入 Turborepo、API、DB、队列或预先抽象。React + Vite 是用户明确要求，内容网站不再额外引入 Astro。
- apps 互不 import。packages/brand 已有三个消费方；没有两个实际消费者不新增 package。保留独立产品仓库、helibin.com 发布流程。
- 用户输入不得进入真实执行器；demo 模拟永远不调用 prod、Shell、Docker、SSH、Registry、支付、真实账户。静态公开模式不登录。
- Identity 仅公开说明页面，不能改 OAuth/OIDC 路径、token、登录逻辑、Casdoor upstream；隐私条款仍待运营者批准。禁止把草案用于审核。
- 公开构建不注入 secret；配置示例中只允许必要公共变量。Caddy 部署先验证和备份，未知设置 fail closed。Umami 默认关闭。
- 提交前每个受影响 app 更新 VERSION、package.json version、CHANGELOG.md、changes 片段；共享品牌变化影响消费方。版本/日志不得回写历史。初始 1.0.0 后遵循 SemVer；提交前按需更新 pnpm lock。当前尚未启用自动 pre-commit 钩子，版本一致性检查已接入 make check。
- CI 使用 make setup/check/build；固定工具版本与锁文件，不自动发布；实际流水线 runner 与权限需要验证。
- 变更后维护 task.md，列真实命令/退出码、未验证项；不虚构通过。遵守最小变更，不未经批准 git commit/push/部署或迁移生产配置。
