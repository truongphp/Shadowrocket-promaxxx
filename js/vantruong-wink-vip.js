/* ============================================================
   vantruong-wink-vip.js  ·  Văn Trường (self-host)
   App  : Wink (api-sub.meitu.com)
   Việc : /v2/user/vip_info_by_group.json -> luôn trả VIP còn hạn
   Ghi chú: viết lại sạch, không obfuscate, không gọi server ngoài.
            Mốc hết hạn đặt năm 2998 để app không hỏi lại.
   ============================================================ */
(function () {
  var obj;
  try {
    obj = JSON.parse($response.body);
  } catch (e) {
    return $done({});
  }
  if (!obj || typeof obj !== "object") return $done({});

  if (!obj.data || typeof obj.data !== "object") obj.data = {};

  var far = "32495508000000"; // mốc ms ~ năm 2998

  obj.data.active_sub_type = 2;
  obj.data.active_sub_type_name = "续期";
  obj.data.account_type = 1;
  obj.data.sub_type = 2;
  obj.data.sub_type_name = "续期";
  obj.data.limit_type = 0;
  obj.data.use_vip = true;
  obj.data.is_vip = true;
  obj.data.have_valid_contract = true;
  obj.data.in_trial_period = false;
  obj.data.show_renew_flag = true;
  obj.data.active_promotion_status = 2;
  obj.data.active_promotion_status_list = [2];
  obj.data.current_order_invalid_time = far;
  obj.data.invalid_time = far;
  obj.data.valid_time = obj.data.valid_time || "1569664800000";
  obj.data.active_product_id = "0";
  obj.data.derive_type = 1;
  obj.data.derive_type_name = "普通会员";
  obj.data.membership = {
    id: "4",
    display_name: "Wink会员",
    level: 1,
    level_name: "普通会员"
  };

  $done({ body: JSON.stringify(obj) });
})();
