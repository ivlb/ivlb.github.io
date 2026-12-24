# 架构

VLB 是品牌与公共基础设施集合，不是又一个 SaaS 平台。

~~~text
Internet → existing Caddy
  vlb.cn       → /srv/vlb/web       [静态]
  demo.vlb.cn  → /srv/vlb/demo      [浏览器 Mock]
  auth.vlb.cn  → exact public routes [静态候选]
                other routes → existing Casdoor upstream (unchanged)
~~~

app 独立版本、独立构建、独立输出。仅 packages/brand 为共享源。公网 Caddy 直接提供 dist，不需要额外容器。开发 pnpm workspace toolchain 固定 Node 24.24.0、pnpm 11.25.0、React 19.2.3 / React DOM 19.2.3、TS 5.9.3、Vite 7.3.8。原 AISTD 工程标准建议 Astro 内容站，用户明确 React/Vite，因此统一工具链节省维护成本。不存在真实业务 API；demo/contracts/openapi.yaml 是虚拟契约，不创建实际端点。未来需要 Umami 时复用已有服务，至少两个实际使用者才提取 adapter。

补充：母品牌官网可使用 GitHub Pages，组织站点默认 ivlb.github.io，自定义域名 vlb.cn 经审核绑定。Caddy 静态托管方式仍可作为备用，Demo 与 Identity 保持原部署边界。
