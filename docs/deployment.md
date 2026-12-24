# 部署手册 · 优先现有 Caddy

## 1. 发布静态产物
在 CI 或本地运行 make setup / make check / make build。每个 app 的 dist 可独立发布。避免在已有服务器安装 Node 或启动常驻应用运行时。路径 /srv/vlb/web、/srv/vlb/demo、/srv/vlb/identity 是 **Caddy 可见路径**，不是要求在现有宿主盲目创建；Docker Caddy 应只读挂载实际宿主目录。发布已校验的版本归档，保留旧版及 SHA256，原子切换目录（确保容器可见）后 smoke test；失败恢复上版文件/配置。

在正式 Git 仓库完成检查后：`make release APP=web REF=$(git rev-parse HEAD)`；先保证工作树对应此提交。发布候选 tar.gz、SHA256SUMS 和 release.json，审核人/真实环境记录另补；不自动上传、不部署。对于纯静态应用无需 Dockerfile 或 OCI 镜像。

## 2. Caddy 站点
deploy/caddy/sites.caddy 提供 vlb.cn 与 demo.vlb.cn 独立站点示例，合并已有域名块，不重复定义。现有 auth.vlb.cn 不要整块替换。deploy/caddy/identity.routes.caddy 是 **候选路由片段**，只允许在政策确认与测试通过后加入已有 auth 站点 route 最前、现有 Casdoor fallback 之前：
~~~caddyfile
# 示意：在你已有 auth.vlb.cn 站点内
route {
  import /path/to/identity.routes.caddy
  # 保留原本的全部 fallback 代理/安全配置，不用猜的 upstream 替换
}
~~~
仅 /、/about、/privacy、/terms、/contact 和 /identity-assets/* 接管；?lang=en 选择英文。其余 /login、/api/*、/callback、/.well-known/* 必须保持原配置。根路径可能影响 Casdoor，须先确认真实依赖，无法确认就不要启用。原草案运营主体、Google 数据、实际 scopes、使用目的、存储、保留、删除、共享、跨境、联系邮箱、适用法律、日期等必须负责人审核；不擅自确认或用于 OAuth 审核。Google 审核、Headplane SSO 尚未在实际环境验证。

确保 DNS/TLS、现有镜像/域名配置；备份实际 Caddy 配置再执行 caddy validate，确认通过后 reload。仅在授权的非生产测试入口对照原 OIDC discovery、callback、登录、API、SSO，再审批上线。CSP 由示例提供，正式线上测试，不把 demo 调用误当真实 HTTP，/api/demo/* 预期 404。回滚仅恢复旧文件与旧配置并 validate/reload。

## 3. 可选 Compose 本地预览
build 后 cd deploy；cp .env.example .env，填写实际审核确认 Caddy 固定 tag+manifest digest（不猜测）。docker compose config/pull/up -d；本地端口 18080、18081、18082。独立预览只在 loopback 暴露；Identity fallback 明确 404 不连接 Casdoor。128 MiB / 0.5 CPU 是限制而非实测；线上首选不用它。Caddy 和 Docker 可执行文件在本次环境不可用，未 runtime 验证。

## 4. Umami
默认不加载脚本，不配置额外服务。若复用已有 stats.vlb.cn，按 docs/standards/umami-original-integration.md 的事件白名单与官方 tracker 文档调整，先检查实际 tracker、CSP、隐私说明；demo build 的 window.vlbTrack hook 默认不定义。只发产品/操作/场景枚举，不发输入、token 或日志。默认不采集 URL/query/referrer；任何自动采集风险未验收前保持关闭。禁止在前端嵌入管理 API key。

## 5. 品牌官网 GitHub Pages（选用）

在 ivlb/ivlb.github.io 的 Settings → Pages 中选择 GitHub Actions；.github/workflows/pages.yml 仅发布 apps/web/dist。首次设置后手动 Run workflow，验收默认站点，再在 Settings → Pages 添加 vlb.cn 并核验域名所有权/DNS/TLS。禁止将 Identity 草案或 Demo 上传到同一个 Pages 发布物。现有 Caddy 继续承接 demo.vlb.cn、auth.vlb.cn。

### vlb.cn 自定义域

1. 先核对既有子域的 Pages 归属，再在 ivlb 的组织 Pages 设置中发起域名验证，按 GitHub 生成的 TXT 值配置 DNS（不要自行猜测值）。
2. 仓库 Settings → Pages → Custom domain 填写 vlb.cn。GitHub Actions 发布不需要在源码中添加 CNAME 文件。
3. DNS 根记录 @ 的 A 值按 GitHub 官方文档配置（185.199.108.153、185.199.109.153、185.199.110.153、185.199.111.153）；如使用 www，设置 CNAME 为 ivlb.github.io。替换冲突的旧根/www 记录，保留其它业务子域与邮件记录；若存在原有域名绑定或指向根域名的业务别名，先迁移/确认相应入口，不把通配记录指向 Pages。
4. DNS 检查通过后启用 Enforce HTTPS，检查首页、/privacy/、/terms/、404 和现有各业务子域。必要时恢复旧 DNS 和 Pages 绑定。

参考：https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

官网条款与隐私路由是静态 HTML，无需 SPA 回退或新增 API。Web 1.1.2 按运营者确认的 VLB、support@vlb.cn 与 Google 基本账号资料范围，发布覆盖官网及 VLB Identity 的中英文政策，移除 noindex 与审核标识。政策所载的用途限制、数据保留与人工删除请求机制需要运营者实际执行，并在授权范围发生变化前更新。auth.vlb.cn 认证服务和旧 Identity 候选草案不在本次部署范围。

### Google 品牌审核入口验证

Web 1.1.1 生产首页预渲染完整 HTML，robots.txt 明确允许抓取；从公网检查 GET、HEAD、TLS、静态资源及隐私链接。Search Console 的「网址检查 → 测试实际网址」用于识别 Google 真实抓取错误，而非仅模拟 User-Agent。1.1.2 公开法律页已去掉草案 noindex：使用最终路径 https://vlb.cn/privacy/、https://vlb.cn/terms/ 复测；Search Console 可抓取、可索引和 OAuth 审核通过是三个不同结论。
