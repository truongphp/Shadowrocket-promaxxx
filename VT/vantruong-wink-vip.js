/* ============================================================================
 * Wink VIP — script-response-body
 * Endpoint : GET /v2/user/vip_info_by_group.json
 * Host     : api-sub.meitu.com  (thực tế đi qua api-sub-backup.meitu.com,
 *              header x-mt-origin-host: api-sub.meitu.com)
 * Dựng theo response thật của com.meitu.wink 3.25.0 (iOS 26.2), 12/2026.
 *
 * CÁCH DÙNG
 *   Shadowrocket -> Scripts -> + -> Type: response-body
 *   Pattern: ^https?://api-sub(-backup)?\.meitu\.com/v2/user/vip_info_by_group\.json
 *   Script : dán toàn bộ file này
 *
 * ĐỪNG QUÊN
 *   - [MITM] phải có CẢ HAI hostname: api-sub.meitu.com, api-sub-backup.meitu.com
 *   - Tắt hẳn app khỏi đa nhiệm rồi mở lại (response VIP bị cache trong RAM)
 *   - Log: nếu chỉ thấy CONNECT rồi im lặng => app có certificate pinning, dừng ở đây
 * ========================================================================== */

(function () {
  // ── CÔNG TẮC ──────────────────────────────────────────────────────────────
  // EXTENDED = true  : thêm khối field mở rộng (tên gói, hạn dùng, membership)
  //                    -> màn hình thành viên vẽ đầy đủ hơn
  // EXTENDED = false : chỉ sửa 10 field server thật trả về (an toàn nhất)
  // Nếu bật true mà màn hình thành viên hiện sai/lỗi -> đổi lại false.
  var EXTENDED = true;

  // Số ngày "còn hạn" khi EXTENDED. Gói năm Wink = 969.000đ ~ 365 ngày.
  // Đặt 730 (2 năm) là mức trông hợp lý; đừng đặt 2099 — app tự tính và lệch.
  var EXTENDED_DAYS = 730;

  // ──────────────────────────────────────────────────────────────────────────
  var raw = $response.body;
  var obj;

  try {
    obj = JSON.parse(raw);
  } catch (e) {
    $done({ body: raw });
    return;
  }

  if (!obj || obj.code !== 0 || !obj.data) {
    $done({ body: raw });
    return;
  }

  var d = obj.data;

  // ── KHỐI CHÍNH: cờ quyền lợi (schema 3.25.0) ─────────────────────────────
  d.is_vip = true;
  d.use_vip = true;
  d.limit_type = 0;
  d.have_valid_contract = true;
  d.in_trial_period = false;
  d.in_grace_period = false;

  // Dòng "đang gia hạn" trong màn hình thành viên
  d.show_renew_flag = true;
  d.show_renew_flag_abroad = true;

  // account_type / account_id: GIỮ NGUYÊN do server trả — không ghi đè.

  // ── KHỐI MỞ RỘNG (tuỳ chọn) ──────────────────────────────────────────────
  if (EXTENDED) {
    var now = Date.now();
    var expire = now + EXTENDED_DAYS * 86400000;

    d.sub_type = 2;
    d.active_sub_type = 2;
    d.sub_type_name = "Wink会员";
    d.active_sub_type_name = "Wink会员";

    d.membership = {
      id: "4",
      display_name: "Wink会员",
      level: 1,
      level_name: "普通会员"
    };

    // Khớp đúng sản phẩm trong bảng giá thật (179.000đ/tháng)
    d.active_product_id = "com.meitu.wink.autorenew.vip2";
    d.active_sub_order_id = "7069961436604422668";
    d.active_order_id = "7069961436604422668";
    d.current_order_id = "7069961436604422668";

    // Mốc thời gian dạng chuỗi mili-giây (string, không phải number)
    d.valid_time = String(now);
    d.invalid_time = String(expire);
    d.current_order_invalid_time = String(expire);
    d.trial_period_invalid_time = "";
    d.active_promotion_status = 2;
    d.active_promotion_status_list = [2];
    d.derive_type = 1;
    d.derive_type_name = "普通会员";
  }

  $done({ body: JSON.stringify(obj) });
})();
