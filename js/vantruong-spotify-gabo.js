/* ============================================================
   vantruong-spotify-gabo.js  ·  Văn Trường (self-host)
   App  : Spotify
   Việc : chặn endpoint /gabo-receiver-service (telemetry quảng cáo)
          -> trả 200 rỗng, app coi như đã gửi xong.
   Ghi chú: script này KHÔNG mở Premium. Premium do
            vantruong-spotify-proto.js lo (vá protobuf).
   ============================================================ */
(function () {
  $done({
    response: {
      status: 200,
      headers: {
        "cache-control": "no-cache",
        "content-length": "0",
        "content-type": "application/octet-stream",
        "x-content-type-options": "nosniff"
      },
      body: ""
    }
  });
})();
