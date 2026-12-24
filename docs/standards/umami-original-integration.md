# Umami 可选接入
默认原型无任何网络请求、无统计脚本。部署时仅在已审核的同一份 HTML 中，在主脚本前插入：
```html
<script defer src="https://stats.vlb.cn/script.js" data-website-id="REPLACE_WITH_REAL_WEBSITE_UUID" data-auto-track="false" data-domains="demo.vlb.cn"></script>
<script>
window.vlbTrack = (event, product, scenario) => {
  const events = ['demo_product','demo_scenario','demo_action','demo_reset'];
  if (location.hostname !== 'demo.vlb.cn' || !events.includes(event)
      || !['novastack','xfer','aistd'].includes(product)
      || !['normal','empty','error'].includes(scenario)) return;
  if (typeof window.umami?.track === 'function') {
    try { window.umami.track({website: 'REPLACE_WITH_REAL_WEBSITE_UUID', hostname:'demo.vlb.cn', url:'/', title:'VLB Demo Portal', name:event, data:{product, scenario}}); } catch (_) {}
  }
};
document.getElementById('analyticsStatus')?.replaceChildren('按事件采集');
</script>
```
上面的对象式 tracker API 需在实际 Umami 版本验收（尤其 payload 字段与发送成功）；若不支持，则使用官方 `umami.track(event, {product, scenario})` 并先确认 URL / referrer 默认上下文是否符合隐私要求。未验收前保持关闭。脚本放在主脚本前时 analyticsStatus 已在 DOM 中；不要动态输入 website ID。将 CSP 的 script-src 增加 https://stats.vlb.cn，connect-src 从 none 改为 https://stats.vlb.cn，其余保持。URL、hash、referrer 采集用实际 Network 检查，若出现不允许字段停止发布。不要收集名称输入、ID、IP 以外的自定义识别值、token、日志、任意文本；Umami 服务器可能仍处理 IP/UA，请评估隐私告知及保留策略。事件失败不影响 Demo；不要求用户登录。无现成 Umami 时不为 Demo 单独加库或常驻服务。
官方：https://docs.umami.is/docs/tracker-configuration · https://docs.umami.is/docs/track-events · https://docs.umami.is/docs/tracker-functions
