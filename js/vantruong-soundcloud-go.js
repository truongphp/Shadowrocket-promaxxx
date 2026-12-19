/* ============================================================
   vantruong-soundcloud-go.js  ·  Văn Trường (self-host)
   App  : SoundCloud (iOS)
   Việc : vá /configuration/ios -> bật gói Go+
          (offline_sync, no_audio_ads, hq_audio)
   Ghi chú: chỉ sửa JSON trả về cho máy. Không gửi dữ liệu đi đâu.
   ============================================================ */
(function () {
  var obj;
  try {
    obj = JSON.parse($response.body);
  } catch (e) {
    return $done({});
  }
  if (!obj || typeof obj !== "object") return $done({});

  obj.plan = {
    vendor: "apple",
    id: "high_tier",
    manageable: true,
    plan_upsells: [],
    plan_id: "go-plus",
    upsells: [],
    plan_name: "SoundCloud Go+"
  };

  obj.features = [
    { name: "offline_sync", enabled: true, plans: ["mid_tier", "high_tier"] },
    { name: "no_audio_ads", enabled: true, plans: ["mid_tier", "high_tier"] },
    { name: "hq_audio", enabled: true, plans: ["high_tier"] },
    { name: "system_playlist_in_library", enabled: true, plans: [] },
    { name: "ads_krux", enabled: false, plans: [] },
    { name: "new_home", enabled: true, plans: [] },
    { name: "spotlight", enabled: false, plans: [] }
  ];

  $done({ body: JSON.stringify(obj) });
})();
