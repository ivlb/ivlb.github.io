# VLB Identity v1.0 — deployment candidate

## 部署
将 site/ 内容复制到 Caddy 容器内 /srv/vlb-identity（宿主机目录只读挂载）。将 Caddyfile 的 route 合并到现有 auth.vlb.cn 站点，替换 casdoor:8000 为现有 upstream，保留原有 TLS、代理及安全配置。不要重复定义站点。备份原配置，执行 `caddy validate --config /etc/caddy/Caddyfile`，再 reload。独立 Caddy 部署可直接使用该文件，但认证回退仍需可达 Casdoor。

仅精确匹配五个公开路径及专属资源目录；/callback、/login、/api/*、/.well-known/* 等其余请求保持代理。根路径被官网接管，必须验证 Casdoor 是否依赖根路径跳转；若冲突，改用 /identity 作为官网首页并同步所有首页链接及 Google Branding。不要猜测登录路由；官网暂不放登录按钮，用户从接入应用发起认证。

## Google 审核（2026-12-23 查阅）
- https://support.google.com/cloud/answer/13464321
- https://support.google.com/cloud/answer/15549049
- https://support.google.com/cloud/answer/13807376
- https://support.google.com/cloud/answer/13806988

正式首页 https://auth.vlb.cn/；隐私 https://auth.vlb.cn/privacy；条款 https://auth.vlb.cn/terms；授权域 vlb.cn；Dex 回调 https://dex.vlb.cn/callback。首页须公开说明功能及数据用途，隐私链接与控制台一致；域名所有权由项目 owner/editor 在 Search Console 验证。外部生产应用品牌展示需品牌验证；审核期间修改需先取消。正式提交不得使用草案隐私政策。核实 Google 实际请求 scopes、品牌名称及 Logo 一致性；Google 登录按钮如后续添加须符合品牌指南。

## 发布阻断项
- 确认运营主体、支持/隐私邮箱、生效日期、适用法律、实际数据字段、用途、存储、保留、删除、共享、跨境处理、安全措施、用户权利及撤销流程。逐项修改中英文页面并经负责人批准，删除草案提示后才提交审核。
- mark.svg 是按黑橙 V 视觉制作的临时图形，不是已批准原始品牌资产；替换为正式 Logo 并与 Google 控制台一致。
- 确认 Dex 联邦是否已上线，更新计划接入描述。
- 实际 Caddy/Casdoor 配置未提供；未进行真实部署、浏览器截图或 OAuth 回归。

## 验收
对 /、/about、/privacy、/terms、/contact 分别检查 HTTP 200 与 ?lang=en；检查 CSS、SVG、导航、移动端、无登录可访问。对 /.well-known/openid-configuration、/callback、现有登录入口和 API 比较改造前后行为；从 Headplane 完成真实 SSO；确认根路径不影响 Casdoor；失败时恢复原配置并 reload。Google 审核通过与否以控制台为准。
