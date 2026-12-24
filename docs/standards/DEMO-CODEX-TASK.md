# Codex 实施任务书 · VLB Demo Environment Standard v1.0

## 总目标
落地轻量、免登录、隔离的公开产品 Demo；先发布静态 Portal，再在实际 NovaStack/Xfer/AISTD 仓库中接入统一适配器。不得修改生产运行模式，禁止触发实际构建、部署、镜像同步或真实身份/支付操作。不要提交本原型为完整产品实现。

## 工作前置（必须）
1. 每个仓库先读取 AGENTS.md、README、现有架构/版本/发布规范；输出当前 commit、stack、目录、现有服务调用/执行器入口、变更范围。若无访问权限，停止该产品接入并列阻塞。
2. AISTD 以官方当前仓库快照为准；核对本方案固定提交与实际 checkout 差异。不得改写既有标准 ZIP；demo 是可选扩展。不要在原 repo 未经授权新建组织/仓库、写入 prod 配置或部署。
3. 先查实际产品数据模型、接口与 UI，不假设本原型虚拟接口即真实接口。复用组件和真实页面的交互，不复制或创建功能相同的平行生产系统。
4. 使用独立开发分支；遵守受影响 app 版本、changelog、change fragment、现有 CI 约定；若用户要求只交付方案，不 push/merge。
5. 设计输出需包含两方向（本方案已提供）、token、页面状态、响应式、视觉 QA；正式选择由用户验收。

## T01：静态 Portal（P1）
- 入口 /#novastack、/#xfer、/#aistd；全局环境标识 SIMULATION、真实执行未连接、重置；保留真实 AISTD 命令预览。
- 将原型转换成现有合适 Web stack；若只需原型原样上线，静态 HTML 足够；若建设独立产品 Web，React+Vite（实际 AISTD 标准默认），内容站 Astro 可选。设计系统只共享语义 token，不引入新 UI 框架除非已有。
- 正式上线拆分脚本并配置 CSP self/hash，避免长期 unsafe-inline。静态文件只读，禁目录浏览。
- 完成键盘焦点、弹窗焦点回归、对比度 AA、移动宽度、loading/empty/error/disabled、可见的失败原因、复制失败 fallback。消除表单变更时的 stale 命令；数据种子加载/重置完整。

交付：静态 dist、README、visual QA 截图（1440/768/390/320）、e2e、CI 配置。验收：所有点击可用、无外网执行、无 console error、四宽度不溢出、跨 tab 隔离。

## T02：Demo Contract 与 Adapter（P1/P2）
- contracts/openapi.yaml 为原型起点，补全逐资源 schema、请求体、错误码、分页、幂等；用 spec 驱动 mock/客户端类型。不得把 virtual transport 暴露为真实 API。接口命名与产品实际 schema 核验并记录映射。
- 先在每个 app 内实现适配层；有至少两个实际消费者再抽公共包。各 app 不互相 import。
- 生产 build 与 Demo build 独立，不包含 real endpoint/credentials；未知模式 fail closed。Mock Browser adapter 只访问内存，closed page release，seed 版本化。若服务端必要，Go 模块化单体，独立 session namespace + generation + TTL + cleanup；现有栈已具备能力时不强制改 Go。
- 执行器接口 mock 禁止真实实现导入；测试通过 fake runner/repository/registry/SSH client 断言调用次数 0；不能单靠前端禁用按钮。
- 运行日志仅固定字段 requestId、mode、product、operation、status、UTC timestamp、trace；不打印命令参数、凭据。

交付：契约、fixtures、adapter unit test、contract tests；若真实服务则 healthz/readyz、config validation/.env.example、结构化日志、限制与回滚。

## T03：NovaStack（P2）
- 定位实际 CI 模块与 Release Hub 模块，按产品现有 UI 实现 Demo adapter，不能并入/重命名真实模块。
- 模拟 checkout/build/test/artifact、流水线进度、产物、Release Hub 发布；服务器连接永远禁用，使用保留 IP。
- 失败：编译失败、超时、空项目/无构建；重试仅对虚拟对象；不推送镜像、不启动 runner、不触发 Webhook。
- 验收：正常+错误+空+重置；fake executor 调用为 0；生产 pipeline/release/server 回归。

## T04：Xfer（P2）
- 核对实际 apps/sync 及事件、路由、队列版本；mock OCI event→匹配路由→模拟任务→失败重试→脱敏 log；不要伪造实际 digest/吞吐；如需要展示 digest，用明确标记的 fixture。
- 不调用 Harbor/Zot、registry copier、真实 SQLite/通知 outbox；不接实际 Webhook；不访问网络。
- 验收：正常、失败、retry、重复事件/幂等（正式版）、重置、无匹配路由；生产 sync 回归。

## T05：AISTD（P2）
- 读 CLI flags/help 实际代码与当前 CLI 版本。支持 api,web 与 admin 目标；只显示真实支持的 Go/NestJS/React/Vue/Vben/Soybean 组合；不要对不同目标套同一旗标。
- 不执行 CLI 或 Shell；不读取访客文件；生成命令文本、可选虚拟目录树（必须基于真实模板核对）、doctor 模拟展示完整性而非合规。不得把真实 hash 对应假项目验证结果。
- 遵循 AISTD 本身每 app 版本/changelog/change fragment、make check/build；不替换原规范快照。
- 验收：名称验证、目标切换、复制、模拟 doctor、原标准 ZIP SHA256 不变、生产 CLI tests pass。

## T06：Caddy 与统计（P1/P2）
- 优先现有 Caddy 静态托管；实际路径、网络、DNS/TLS 由 VLB 运维确认；配置 validate、curl、回滚。
- 如选 Compose，固定目标架构 tag+digest，运行 config/pull/up/health、实际 stats，宿主 port 不公网；提交 .env.example 无 secret。
- Umami 仅在已有实例/独立审核后启用；关闭 auto-track；事件如标准，测试请求、隐私与脚本故障。若没有实测、保持默认关闭。
- 交付：部署与回滚说明、Caddy 配置 diff、实际验证日志、资源测量；不直接修改用户现有主机。

## T07：可选沙箱（P3 严格审批后）
收到明确审批前不实现真执行。独立 VM/网络、专用身份和凭据、出口 deny 默认、资源限制、session 隔离、TTL、generation fencing、审计、kill switch。无生产数据、无 docker.sock、无任意代码执行。提交威胁模型和安全验收记录；违规时默认关闭 P3。

## 执行/交付统一规范
- 运行仓库真实的 `make setup`、`make check`、`make build`（如果不支持，报告并适用现有命令，按 AISTD 补齐）；报告命令、退出码、未测原因。
- 测试命令参考本交付 tests/test_logic.cjs 与 tests/test_portal.py。正式版增加真实 transport contract、两会话重置、并发竞争、网络拦截、视觉回归。Docker/Caddy 配置在实际目标环境验证。
- 逐阶段提交，不一次提交大量重构；变更说明：影响 app、版本、验收、风险、回滚步骤。
- 禁止编造当前产品 API、版本、截图、性能数字、部署成功。缺失项在报告以 VERIFIED / PARTIAL / NOT VERIFIED 标记。
- 完成标准：P1/P2/P3 分开签收，不能用 P1 原型通过宣称 P3 安全；若用户只要求 P1，保持不部署任何沙箱。

## 建议仓库布局（待适配实际项目）
```
apps/demo-portal/       # 若确定需要独立 app
contracts/demo/        # API 与 fixture schema
packages/demo-adapter/ # 确有两消费者才抽取
deploy/demo/
docs/demo/
tests/demo/
```
