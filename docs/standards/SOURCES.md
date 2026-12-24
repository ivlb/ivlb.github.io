# Source provenance (actual AISTD)
固定提交 [4e95be75c23316f91adf9b4e5506f938863fb2b3](https://github.com/helibin/aistd/tree/4e95be75c23316f91adf9b4e5506f938863fb2b3)。
本轮通过 GitHub connector 重新读取 AGENTS.md、README.md、docs/design/visual-spec.md (rev 11)、docs/versioning.md，并下载实际 apps/cli/internal/standards/assets/ 下两个 ZIP，核验 SHA-256：
- engineering-v1.0.zip: 6cad0f6013e8ce7c925041b9d7ad8913d404e184e2828d711bf03edbaadf6cc6
- visual-v1.0.zip: f18ea62a1cb552a43b31e560d03519757523dab819784748eb597bb1b8c757e5

源 ZIP 保持字节不变，不声称经过 aistd create 或 doctor 自动认证。应用独立 VERSION、CHANGELOG、changes、Make、CI、固定锁文件、静态输出、最小共享和职责隔离来自实际规则。真实 AISTD 仓库提交前逐提交版本升级及 hooks 是其自身规范，本仓库采纳相同版本治理方向，当前仅实现一致性门禁，不声称已实现逐 commit 钩子。

复用现有用户文件：
- VLB-brand-v1.0.zip 当前版本 1，原始品牌资产完整复制。
- vlb-identity-v1.0.zip 版本 0，十页原稿和 CSS 复用，临时 mark 替换为正式 VLB 图标。中英文政策草案未批准。
- VLB-Demo-Environment-v1.0.zip 版本 0，原型 HTML/CSS/JS、seed、OpenAPI 和技术规范复用并适配；原虚拟 API 功能保持，已换品牌图标。旧标准是历史基线，新的部署与使用命令以本仓库 README/deployment.md 为准。

源包 SHA256（按原始文件）：
- VLB-brand-v1.0.zip: 3a84169f483db7c3ad01c61418abc9023a36433e9bd5b75dbb4c814eec506380
- vlb-identity-v1.0.zip: 532870981fba53b32b7a72c3c7032772adaa1e812e0ac4ec2798bc88f77b8141
- VLB-Demo-Environment-v1.0.zip: 7edf234c5ad71eeaa8c85b5102d935693493995bbc7c508d116626a3fd9f0914
