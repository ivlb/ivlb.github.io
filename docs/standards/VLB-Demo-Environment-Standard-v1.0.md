# VLB Demo Environment Standard v1.0

**状态：设计基线 / 可运行浏览器原型 / 待生产验收**  
2026-12-24 · 适用范围：VLB、NovaStack、Xfer、AISTD 及后续产品  
版本：1.0.0；非 AISTD 官方规范版本，不改写 AISTD 仓库或快照。

## 1. 决策摘要

Demo 是产品的独立能力，而非生产环境的只读账号。统一入口建议 `https://demo.vlb.cn`，默认浏览器内模拟、公开免登录、每页面独立状态。使用现有 Caddy 直接提供 HTML，未来真实产品前端可以继承适配器契约，不必长期维护另一套完整产品。正常发布链路仍由各产品负责。

| 决策 | 基线 |
|---|---|
| 默认模式 | MOCK：静态文件 + 浏览器内虚拟 API；零新增常驻应用/数据库 |
| 独立运行 | 原型单 HTML 可直接打开，不加载外部资源 |
| 真执行 | 默认不存在；只有审批后进入隔离沙箱（非生产） |
| 登录 | 公共模拟无需 Casdoor；隔离沙箱可选单独 Casdoor 应用/组织及授权，不共享生产管理员身份 |
| 数据 | 固定、版本化合成种子；每个页面内独立副本；刷新或显式重置即恢复 |
| 统计 | 可复用 Umami；默认关闭，明确事件白名单；失败不影响产品 |
| 资源 | 复用 Caddy；可选独立 Caddy 容器预算 128 MiB / 0.5 CPU（限制值，不是实测）；禁止默认增加 Redis、队列、数据库、K8s 或 Java 服务 |
| 发布 | 固定版本+镜像 digest；现有 Gitea/Woodpecker 任选，先检查再发布；支持回滚 |
| 安全 | 不使用真实 registry、SSH、runner、设备、OAuth 凭据，不读写生产数据库，不允许实际支付 |

## 2. 已核验的 AISTD 依据

来源：[helibin/aistd](https://github.com/helibin/aistd) 固定提交 [4e95be75c23316f91adf9b4e5506f938863fb2b3](https://github.com/helibin/aistd/tree/4e95be75c23316f91adf9b4e5506f938863fb2b3)。GitHub 连接器实际读取 README、AGENTS、视觉规范 rev11、site tokens rev5、versioning；实际下载了嵌入 CLI 的两个固定标准 ZIP 并校验 SHA256：

| 快照 | SHA256 |
|---|---|
| engineering-v1.0.zip | `6cad0f6013e8ce7c925041b9d7ad8913d404e184e2828d711bf03edbaadf6cc6` |
| visual-v1.0.zip | `f18ea62a1cb552a43b31e560d03519757523dab819784748eb597bb1b8c757e5` |

CLI 当前仓库版本 0.3.2；Web 0.2.2（不是声称线上运行版本）。主要规范阅读范围：engineering 的 AGENTS、STANDARD、架构、部署、运维、约定、CI/CD；visual 的 AGENTS、VISUAL-STANDARD、VISUAL-QA、GOVERNANCE、CROSS-PLATFORM。站点自身视觉规范与通用产品视觉规范是不同层级。

### 2.1 映射与实施要求

| AISTD 真实要求 | Demo 规则 |
|---|---|
| 模块化单体优先、最少常驻服务 | 首发静态站；若确需服务器 Mock，先 Go 单体；不为架构形式拆服务 |
| React+Vite 默认业务 Web、Astro 内容站、可选目标技术栈 | 原型仅 HTML；正式 Portal 可 Astro 静态站或 React+Vite（交互多时），产品沿用自身栈；不得为演示重写产品 |
| apps 之间不得互相 import；真正 ≥2 消费者才提取公共包 | 产品保留边界；共享 Demo contract/schema/adapter 在真实复用后抽取 |
| contracts/ OpenAPI 契约、配置校验、环境变量大写、.env.example | 附虚拟 OpenAPI 起点；正式实现补请求/响应细化 schema 与契约测试；配置启动时拒绝无效模式 |
| request ID、UTC RFC3339、W3C trace、健康检查 | 原型请求检查器使用虚拟 ID；正式服务生成 request ID、时间、trace，日志脱敏，统一 /healthz /readyz |
| make setup/check/build；独立 app 版本、变更记录、镜像 digest | Codex 按实际 repo 当前规则修改；每个受影响 app 版本/changelog/change fragment；原始规范 ZIP 不变 |
| CLI init/create、doctor、dry-run 语义 | 命令文本预览，不执行；doctor 仅完整性，不是 conformance；不声称生成文件、不安装依赖、不覆盖现有文件 |
| 产品独立视觉、语义 token、状态、响应式、AA | VLB 橙黑品牌；站点导航和工具工作台区分；键盘/移动端/对比度最终验收 |
| UI 不用跨平台机械复用 | Web 共享语义 token 和交互状态，不强行给移动/桌面套 Web 壳 |

AISTD 源链接（均为固定提交）：
- [README](https://github.com/helibin/aistd/blob/4e95be75c23316f91adf9b4e5506f938863fb2b3/README.md)
- [AGENTS](https://github.com/helibin/aistd/blob/4e95be75c23316f91adf9b4e5506f938863fb2b3/AGENTS.md)
- [站点视觉规范](https://github.com/helibin/aistd/blob/4e95be75c23316f91adf9b4e5506f938863fb2b3/docs/design/visual-spec.md)
- [版本规范](https://github.com/helibin/aistd/blob/4e95be75c23316f91adf9b4e5506f938863fb2b3/docs/versioning.md)

NovaStack/Xfer 产品内部仓库未在本次读取，以下业务名和接口是建议映射，不是既有 API 声明。正式接入必须先 read-only 审阅各项目 AGENTS、源码、真实 schema 与执行入口。

## 3. VLB 基础设施架构

现有信息来自历史上下文：VLB 公网 Caddy、Headscale/Tailscale 内网、Zot/Harbor、现有 CI、Prometheus/Grafana/VictoriaLogs、Casdoor auth.vlb.cn；不假设任一当前域名、端口、镜像版本或线上状态已被实地验证。

~~~mermaid
flowchart LR
  U[公开访问者] --> C[现有公网 Caddy]
  C --> S[Demo Portal 静态 HTML]
  S --> M[浏览器内 Mock Adapter]
  M --> D[页面独立种子]
  S -. 可选白名单事件 .-> A[Umami]
  C -. 审批后独立入口 .-> I[隔离 Demo VM]
  I --> R[专用临时实例与合成数据]
  R -. 禁止访问 .- P[生产与 Headscale 内网]
~~~

| 域名 | 角色 | 阶段 |
|---|---|---|
| demo.vlb.cn | Portal 与三个模拟产品入口 | P1 |
| demo.vlb.cn/#novastack | NovaStack 体验 | P1 |
| demo.vlb.cn/#xfer | Xfer 体验 | P1 |
| demo.vlb.cn/#aistd | AISTD 体验 | P1 |
| novastack.demo.vlb.cn 等 | 可选品牌短入口重定向 | P2（非必需） |
| stats.vlb.cn | Umami 建议域名；已有则复用 | P2 |
| sandbox.demo.vlb.cn | 独立真实实例入口（另行审批） | P3 |

域名、证书、DNS 均待实际确认（多级子域名需要各自匹配证书）。生产 auth.vlb.cn、hub.vlb.cn 等不接入公开 demo 执行路径。Caddy 代理和数据网络分离；如果 Caddy 在容器内运行，挂载静态文件至容器可见目录，禁止把宿主 127.0.0.1 误认为 Caddy 容器里的地址。

## 4. 统一 Demo Portal 高保真交互规范

原型见 index.html（另提供独立 HTML）。它是完整流程的可交互原型，不是 NovaStack/Xfer/AISTD 实际生产页面。采用文字 VLB 字标和单字母产品识别块，未声称重绘用户确认的正式 SVG。发布前替换已审核 VLB 与应用资产。

### 4.1 视觉决策

A：全深色工程控制台，高密度、全局工具感，但非技术访客阅读成本高。  
B：深色品牌入口 + 浅色交互工作台，清楚区分入口和工程操作。**选 B**；继承 VLB 橙黑，视觉层不模仿 AISTD 官网冰蓝配色。界面避免填充型徽章、装饰性编号、渐变与无关图片。

| 层级 | Token / 值 |
|---|---|
| primitive | orange #FF6819; ink #242424; paper #FAF8F4; white #FFFFFF; dark #1D1E20 |
| semantic | background paper / surface white / text ink / accent orange / action ink / feedback success #17664B / danger #A82626 |
| component | 主按钮 ink/white；品牌 CTA orange/深字；focus ring 2px orange；tool radius 6px |
| layout | max-width 1320；gutter 48/32/20；间距 4/8/12/16/24/32/48 |
| typography | system sans + 中文系统字体；控制台等宽；主标题 34–61px；工具标题 24px；正文 14–16px |
| interaction | 按钮至少 44px（桌面主 CTA 48px），选择器 48px（正式版按站点工具规范复核 52px）；键盘 focus、状态文本不只依赖颜色 |

响应式：1440 三栏（侧导航/操作/检查器）；768 检查器移到底部；390/320 单列，导航横向换行，不应横向溢出。完整 AA 对比度、视觉截图检查、键盘路径、触屏、浏览器矩阵尚待运行验收。

### 4.2 交互矩阵

| 屏幕 | 操作 | 反馈 | 执行边界 |
|---|---|---|---|
| Portal 首页 | 选产品、读取环境状态 | 进入工作台，URL hash 保持 | 不调用生产 |
| NovaStack 流水线 | 模拟运行 | 等待、成功、日志、虚拟产物 | 无 runner、无 git clone |
| NovaStack Release Hub | 模拟发布 | 归档记录变化 | 不推镜像、不部署 |
| NovaStack 服务器 | 查看清单 | 文档保留 IP 192.0.2.x | 不开放 SSH、终端、安装 |
| Xfer 路由 | 模拟 OCI 事件 | 队列新增并进入任务 | 不接真实 Webhook |
| Xfer 任务 | 重试失败 | 状态更新、事件追加 | 不访问真实 registry |
| Xfer 日志 | 看虚拟事件 | 结构化模拟内容 | 无 secret、实际镜像 digest/凭据 |
| AISTD 项目生成 | 名称、目标、栈、预览、复制 | 命令文本、校验失败 | 无 Shell、无文件写入 |
| AISTD doctor | 运行模拟检查 | 两个模拟 ZIP 完整性结果 | 不代表真实项目合规 |
| AISTD 规范快照 | 查证固定 SHA | 显示实际核验值 | 不下载/解包 |
| 通用场景 | 正常/空/失败；重试；重置 | 503/422/200 虚拟状态、确认弹窗 | 不全局影响访客 |

正式版应为每个屏幕补 loading、empty、error、disabled、成功、权限不足、长内容、键盘等验收截图与规范；P1 原型已有主要状态，权限不足不适用于公开 MOCK（P3必测）。复制按钮需浏览器 Clipboard 权限，失败提示手动选择；脱机模式不依赖它。

## 5. 演示模式与接口

### 5.1 适配器

正式产品实现建议保留生产 service/use-case，替换外部网关而不是 UI 分支散落。禁止代码用“请求参数 demo=true”切换生产后端。前端的 MOCK build 不含生产 URL、生产 API key、生产 SDK endpoint 或真实执行器；正式后端在启动时验证环境，未知模式拒绝启动。模式常量：
- MOCK_BROWSER：本版本；virtual request/response，离线。
- MOCK_SERVER：仅当多个客户端共用契约、需要服务端测试时；独立小 Go 服务，按 session 隔离。
- SANDBOX：真实软件进程，仅在独立租用环境执行；允许范围必须审核。
- PRODUCTION：独立域名、凭据、部署；不在 Demo UI 提供切换入口。

建议接口（实现语言自适应）：

~~~ts
type Product = 'novastack' | 'xfer' | 'aistd';
type Scenario = 'normal' | 'empty' | 'error';
type DemoMode = 'MOCK_BROWSER' | 'MOCK_SERVER' | 'SANDBOX';
interface DemoAdapter {
  read(product: Product, view: string): Promise<DemoEnvelope>;
  perform(product: Product, action: string, input: unknown): Promise<DemoEnvelope>;
  reset(product: Product): Promise<DemoEnvelope>;
}
interface DemoEnvelope {
  mock: boolean; data?: unknown; code?: string; message?: string;
}
~~~

SANDBOX 请求与 MOCK 使用不同 origin/adapter；mock 字段不得作为真实授权信号。正式服务的后端强制 RBAC、session scope、rate limit 与服务端 allowlist。浏览器内原型采用 read()/act() 与虚拟请求检查器，无 fetch、没有路由服务器；并非真实 HTTP 实现。附 contracts/openapi.yaml 描述逻辑接口（MVP 通用 envelope，正式实现需逐资源定义强类型 schema 和 request body）；访问网站 /api/demo/... 返回 404 是预期行为。

### 5.2 Mock API 路线表

| GET /api/demo/v1/{product}/{view} | POST action |
|---|---|
| novastack/pipeline, release, servers | run, publish, reset |
| xfer/routes, jobs, events | enqueue, retry, reset |
| aistd/create, doctor, standards | preview, doctor-run, reset |

状态：200（固定合成响应）；422（AISTD 名称验证）；503（故障注入）。正式服务扩展 400、401、403、409、429，重置代际冲突用 409。虚拟 request id 仅诊断，不能用于真实授权。
AISTD 支持的示例：
~~~bash
aistd create --name demo-app --targets api,web --api-stack nestjs --web-stack vue
aistd create --name demo-app --targets admin --admin-stack vben
aistd init --dir .
aistd doctor --dir .
~~~
当前页面生成前两类命令；init/doctor 实际运行必须用户主动在自己的环境完成。严格名称白名单是 Demo 额外约束，不宣称与所有 CLI 合法名称完全等价。

### 5.3 推广到未来产品
Lumimax：合成设备与称重/识别事件，禁止 MQTT 真实指令、真实食品/健康数据和真实设备序列号；支付只模拟订单状态与 webhook 验签测试样例，真实渠道使用独立官方测试环境；严禁到账/退款真实执行。NovaStack 组织与 Release Hub 保持既有产品层次，Xfer 同步作为独立产品，不把其代码硬绑 NovaStack。 

## 6. 种子、重置与会话

- seeds/v1.json 由实际 HTML 嵌入种子导出，作为起始 fixture。标注 seed version=1（文件名），后续固定版本、确定性 ID、禁止生产数据脱敏后直接搬用；仅合成数据。
- 原型每个浏览器页面内存 clone，不写 Cookie、localStorage、IndexedDB 或 DB；Tab A 与 B 独立；同页产品切换保留各自状态，单产品 reset 不影响其他产品；刷新全部恢复。未设置后台 TTL（页面关闭/刷新即释放），不承诺页面停留时间自动清理。空场景是视图覆盖层；在某些写操作后回到 normal，以演示首条记录。
- 重置过程：确认 → 清除当前产品可变状态/表单 → 恢复种子 → normal → 记录虚拟响应；模拟动作期间禁用重置及切换，避免竞态。正式版需支持取消和焦点恢复。 
- 服务端升级：随机不可预测 session ID，cookie HttpOnly/Secure/SameSite（仅沙箱域，非父域）；session 作用域键 (product,session_id,generation)；重置原子事务 generation+1、取消挂起任务、重建种子、过期 worker 凭 generation fencing 不写新会话。建议 TTL 30 分钟空闲、最长 2 小时（需验证容量），清理经既有 cron/CI 或请求惰性执行；不能用共享全局定时清库。禁止 session 枚举。
- 真执行沙箱重置：删除专属 namespace/VM/registry repo/volume；退出后撤销临时 token；孤儿清理与审计关联 run/session；销毁失败隔离实例、不可复用；删除命令仅允许专用资源白名单。

## 7. 真实实例隔离与安全验收

默认不部署真实实例。任何可运行真实构建、命令、镜像同步的演示必须单独威胁建模、审批与资源预算。优先一次性 VM（独立主机/账号）；不得与生产 VLB Tailnet、生产 runner、NAS、管理网共享信任或凭据。

| 边界 | 要求 |
|---|---|
| 网络 | 专用子网/防火墙默认拒绝出口，仅明确允许沙箱资源；阻止 RFC1918/ULA、宿主机/元数据地址、内网 DNS、生产 registry 与 Tailnet；核对 IPv4/IPv6；Docker internal 网络本身不替代防火墙 |
| 运行 | 禁止 docker.sock、privileged、宿主挂载、host network/PID、真实 SSH、任意 shell、真实管理员；不接受任意仓库 URL/镜像/脚本；容器最小权限、只读 FS、cap_drop、pids/memory/CPU 限制 |
| 身份 | 公共 MOCK 无身份；SANDBOX 独立 OIDC client/组织/角色（有必要时），不转发生产管理 token；独立 cookie domain/origin、CSRF、审计 |
| 数据 | 独立 DB、独立 registry/bucket/凭据、无生产克隆、无敏感日志；专用 namespace；数据库与存储端口不对公网 |
| 操作 | 正常场景只允许预置任务；短期 token、限时、每会话并发≤1、全局有效实例≤2（初始建议，非容量测算），超额 429；kill switch |
| 售卖/识别等 | 不承接真实支付、通知、设备控制；第三方 provider sandbox 也须明确 allowlist，成本上限 |
| 攻击面 | SSRF/重定向/DNS rebinding、命令注入、资源耗尽、跨租户对象引用、重放、越权、日志注入、XSS、CSRF；拒绝并审计 |
| 观测 | 复用 VictoriaLogs/Prometheus 可选，只上报服务端脱敏固定字段；不要把访问者真实输入、日志、token 收进平台 |

私有产品真实实例隔离验收用两独立会话并发、IPv4+IPv6 出口探测、生产地址不可达、过期任务无法回写、重置原子性、账号权限绕过/速率测试。必须获得运维负责人确认后才开放 P3。

## 8. 部署：优先无新增常驻服务

### 8.1 现有 Caddy 静态托管（推荐）

先将 `index.html` 下发至现有 Caddy 可读的静态根目录，勿覆盖生产站。拟使用 `/data/www/vlb-demo`，若 Caddy 容器化需只读挂载实际目录。DNS 指向现有公网入口，验证证书策略后 include deploy/Caddyfile.edge 的 demo.vlb.cn 块。Caddyfile 提供 /healthz 与精确静态路径；不暴露内部文件、API、种子 JSON 和测试文档。默认 CSP 阻断 connect-src、禁止 iframe 等；内联脚本为了单文件原型允许 unsafe-inline，正式版拆成带版本静态 JS 并使用 self/hash CSP，避免长期保留 unsafe-inline。统计启用会单独修改 CSP。

~~~bash
# 示例，在实际主机上确认权限和路径后执行
mkdir -p /data/www/vlb-demo
install -m 0644 index.html /data/www/vlb-demo/index.html
# 在现有 Caddyfile include 站点配置后：
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile
curl -fsS https://demo.vlb.cn/healthz
curl -I https://demo.vlb.cn/
# 预期 404：浏览器 Mock 无服务端 API
curl -s -o /dev/null -w '%{http_code}\n' https://demo.vlb.cn/api/demo/v1/novastack/pipeline
~~~

若由 Docker 部署 Caddy，使用实际容器名和配置路径执行 validate/reload，不复制示例宿主命令。发布可用版本目录 + 原子切换 symlink（确保容器挂载视图有效）或临时文件原子 rename；保留上一个已验收版本。配置错时不 reload，回滚上版文件/配置再校验。

### 8.2 可选 Docker Compose

`deploy/compose.yaml` 提供一个 Caddy 容器独立静态服务，绑定宿主 127.0.0.1:18090，不直接暴露公网；不带 DB、队列、守护进程。128 MiB/0.5 CPU/pids 64 为配置预算，并非实测。使用 pin `registry/name:具体版本@sha256:实际清单摘要`；本次未联网拉镜像或查询实际镜像 digest，禁止编造。先在信任仓库获取目标架构 digest，填 .env，验证：

~~~bash
cd deploy
cp .env.example .env
# 编辑 CADDY_IMAGE，填入经过验证的固定 tag+digest
docker compose config
docker compose pull
docker compose up -d
curl -fsS http://127.0.0.1:18090/healthz
docker compose ps
docker stats --no-stream
~~~

已有反代的 Caddy 需选择直接静态或 reverse_proxy 方案之一，不重复定义同域名。若 Caddy 本身容器化，另行建立仅站点共享的网络，使用 portal:8080，移除宿主端口（验收后）。镜像源遵循 VLB 国内/海外流程，可用现有 hub.vlb.cn 可信镜像同步，但绝不让访客触发 Xfer 实际同步。此 Compose 是轻量静态服务，不是运行任意构建任务的安全沙箱。
官方 Caddy 文档：[file_server](https://caddyserver.com/docs/caddyfile/directives/file_server)、[root](https://caddyserver.com/docs/caddyfile/directives/root)、[reverse_proxy](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy)。

## 9. Umami 统计

目标：知道产品访问、关键操作率、错误场景使用率、重置次数，而不是跟踪个人。现有 Umami 没有则先不安装；独立评估与跨产品共用，拒绝为 Demo 新增 DB。统计站点唯一 ID，默认 tracker 自动采集关闭 `data-auto-track="false"`；启用需实际检查请求内容、CSP、隐私告知、数据保留（建议 90 天按运营决策）。域名 stats.vlb.cn 为建议。原型预留 vlbTrack hook 并白名单入口，默认无请求。
 
| 事件 | 参数（枚举） | 目的 |
|---|---|---|
| demo_product | product, scenario | 产品选择 |
| demo_action | product, scenario | 模拟操作完成 |
| demo_scenario | product, scenario | 场景切换 |
| demo_reset | product, scenario | 当前产品重置 |

不采集项目名、命令文本、会话 ID、模拟 request ID、token、用户自定义字段及完整 URL/查询/引用来源（验收验证，Umami 可能自动提供上下文）。无 Consent 默认仅在满足实际适用政策时启用，不把示例当作法律结论。统计异常不应阻塞互动。检查实际 tracker 版本对象式 payload；若不能明确控制 URL/referrer，坚持关闭。配置示例见 deploy/umami-integration.md；官方 [tracker configuration](https://docs.umami.is/docs/tracker-configuration)、[track events](https://docs.umami.is/docs/track-events)、[tracker functions](https://docs.umami.is/docs/tracker-functions)。

## 10. 实施阶段与验收

| 阶段 | 任务 | 验收 / 放行条件 |
|---|---|---|
| P0 规范与原型 | 固定 AISTD 快照、定义契约、种子、UI | SHA 一致；三产品独立；主要交互真实可用；浏览器截图/AA/键盘尚需正式验收 |
| P1 公共 MOCK | 部署静态 Portal、产品链接、Caddy headers | 200 首页/healthz、未知 API 404、无 HTTP 执行、无 Cookies/Storage、刷新重置、跨 Tab 隔离、404/503 虚拟检查器；无新增常驻服务 |
| P2 正式产品适配 | 读取实际源码，逐产品适配；Umami 可选 | 契约测试、从真实 UI 的 Demo 入口进入；禁止任意执行；模拟数据清晰；真实环境 API 不变化；统计事件仅白名单 |
| P3 隔离真实沙箱 | 经审批，独立 VM、凭据、网络、清理 | 安全测试全部通过；资源/时长/并发限制、重置 fencing、审计、kill switch；失败不开放 |
| P4 推广 | Lumimax 等项目接入 | 新产品准入清单，至少一个用户可理解场景，演示数据审核，现有服务无回归 |

验收细目：
- 流水线 run 增一条模拟记录、日志不包含真实访问、Release Hub 无发布；服务器没有执行控件。
- Xfer 事件产生任务；失败重试变成功；无生产 registry DNS/HTTP。
- AISTD 名称非法返回 422，选择 admin 只生成 admin flags；模拟 doctor 不混同合规；固定 ZIP SHA 匹配。
- 正常、empty、error、loading、reset/取消；无 JS 错误，键盘 focus、320/390/768/1440 无溢出。
- 浏览器网络面板验证无生产请求、默认没 Umami；两 Tab 操作不串；刷新恢复。
- 现有 Caddy 配置 validate / reload、TLS、CSP、反代、API 404、回滚演练。独立 Compose 实际 docker compose config/up/health/stats。
- 安全审查：发布目录仅 index/版本静态资产；无 secret/凭据/实际公网与内网地址；禁止从未信任参数触发 shell 或远程请求；日志不带 PII。
- 可选 Umami：tracker 实际事件只枚举；断网后主功能仍可用；统计关闭时 CSP connect-src none。

## 11. 当前验证状态与限制

已核验：AISTD 仓库提交及官方标准 ZIP 的 SHA256，官方 Caddy/Umami 文档概念；原型种子导出；YAML 可解析；Node VM 测试（详见 tests/logic-result.txt，测试 fake DOM 中的实际内联脚本）。 
待核验：Chromium 实际二进制在执行环境缺失，真实浏览器渲染、交互端到端、截图、AA 与四宽度布局尚未执行；tests/test_portal.py 为可运行验收脚本，需安装 Playwright Chromium。Docker/Caddy 可执行文件未安装，因此未做 Compose runtime、Caddy validate、镜像 tag/digest、域名/TLS/防火墙、Umami 实际网络验证。未读取 NovaStack/Xfer 当前源码或连接 VLB 生产基础设施。附带的部署与接口契约是实施基线，不是已上线系统。所有产品模拟行为和数值为合成示例。

## 12. 交付目录

- index.html：独立离线 Portal、高保真交互原型
- contracts/openapi.yaml：虚拟接口契约起点；generate.py 生成
- seeds/v1.json：种子
- deploy/compose.yaml、.env.example、Caddyfile.container、Caddyfile.edge
- deploy/umami-integration.md：可选统计
- tests/：逻辑测试、浏览器验收脚本、测试结果
- CODEX-TASK.md：正式落地任务书
- design-tokens.json：VLB 提议 token
- README.md：快速开始

首发建议只发静态 Portal，待用户确认体验流程，再按实际产品仓库分批接入。不要为 Demo 建一套新的 PaaS。
