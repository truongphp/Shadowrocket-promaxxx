/* ============================================================
   vantruong-duolingo-max.js  ·  Văn Trường (self-host)
   App  : Duolingo (ios-api-*.duolingo.com / .cn)
   Việc : chèn gói Gold 12 tháng + ép subscriberLevel = GOLD
          (mở Max / bỏ quảng cáo / mở bài học Super)
   Ghi chú: xử lý cả 2 dạng response:
            - dạng thẳng: { user: {...} }
            - dạng batch : { responses: [ { body: "{...}" } ] }
            Không đụng tới tiến độ học, không gửi gì đi đâu.
   ============================================================ */
(function () {
  var now = Math.floor(Date.now() / 1000);

  function goldItem() {
    return {
      id: "gold_subscription",
      purchaseDate: now - 172800,
      purchasePrice: 0,
      subscriptionInfo: {
        expectedExpiration: now + 31536000,
        productId: "com.duolingo.DuolingoMobile.subscription.Gold.TwelveMonth.24Q2Max.168",
        renewer: "APPLE",
        renewing: true,
        tier: "twelve_month",
        type: "gold"
      }
    };
  }

  function applyGold(u) {
    if (!u || typeof u !== "object") return;
    var looksLikeUser = u.shopItems !== undefined || u.subscriberLevel !== undefined || u.id !== undefined;
    if (!looksLikeUser) return;

    if (!Array.isArray(u.shopItems)) u.shopItems = [];
    var dup = false;
    for (var i = 0; i < u.shopItems.length; i++) {
      if (u.shopItems[i] && u.shopItems[i].id === "gold_subscription") dup = true;
    }
    if (!dup) u.shopItems.push(goldItem());

    u.subscriberLevel = "GOLD";

    if (!u.trackingProperties || typeof u.trackingProperties !== "object") u.trackingProperties = {};
    u.trackingProperties.has_item_immersive_subscription = true;
    u.trackingProperties.has_item_premium_subscription = true;
    u.trackingProperties.has_item_live_subscription = true;
    u.trackingProperties.has_item_gold_subscription = true;
    u.trackingProperties.has_item_max_subscription = true;
  }

  var obj;
  try {
    obj = JSON.parse($response.body);
  } catch (e) {
    return $done({});
  }
  if (!obj || typeof obj !== "object") return $done({});

  if (Array.isArray(obj.responses)) {
    for (var i = 0; i < obj.responses.length; i++) {
      var r = obj.responses[i];
      if (!r || typeof r.body !== "string") continue;
      var inner;
      try {
        inner = JSON.parse(r.body);
      } catch (e) {
        continue;
      }
      if (inner && typeof inner === "object") {
        if (inner.user) applyGold(inner.user);
        else applyGold(inner);
        r.body = JSON.stringify(inner);
      }
    }
  }

  if (obj.user) applyGold(obj.user);
  else applyGold(obj);

  $done({ body: JSON.stringify(obj) });
})();
