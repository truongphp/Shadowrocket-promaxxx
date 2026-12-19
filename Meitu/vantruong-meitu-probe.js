/*
 * Meitu quốc tế — VIP patch (Shadowrocket http-response)
 * Bundle: com.meitu.mtxx — Meitu 12.22.x (App Store VN)
 *
 * Host thật của bản quốc tế (bóc từ MTXX.app/MTXX, 12.22.0):
 *   api.xiuxiu.meitu.com, h5.xiuxiu.meitu.com, intl-api-photo.xiuxiu.meitu.com,
 *   api.account.meitu.com
 *
 * Path VIP thật (JSON, client tự ghép host):
 *   /v2/user/vip_info.json
 *   /v2/user/vip_info_by_group.json
 *   /v2/user/rights_info.json
 *   /v2/user/rights_list.json
 *   /v2/user/login_vip_check.json
 *   /v1/vip/subscription/permission/check.json
 *   /v1/vip/vip_show.json
 *
 * Thay bản cũ 29 KB (jsjiami v5, pattern ^https://api\.xiuxiu\.meitu\.com/v1 — host đúng
 * nhưng path của bản TQ, không khớp build 12.22).
 *
 * Cách dùng: đặt file này vào thư mục script của Shadowrocket, trỏ
 * script-path của dòng [Script] vào đây.
 */

var FLAT = {
  is_vip: 1,
  vip: true,
  isVip: true,
  is_vip_user: true,
  isVipUser: true,
  is_member: true,
  isMember: true,
  member: true,
  active_sub_type: 2,
  sub_type: 2,
  subType: 2,
  sub_type_name: "续期",
  level: 1,
  vip_level: 1,
  vipLevel: 1,
  vip_type: 1,
  valid: true,
  isValid: true,
  use_vip: true,
  have_vip: true,
  have_valid_contract: true,
  haveValidContract: true,
  is_forever: 1,
  forever: true,
  auto_renew: 0,
  expire_time: 32495529599000,
  expireTime: 32495529599000,
  vip_expire_time: 32495529599000,
  invalid_time: 32495529599000,
  expired_time: 32495529599000,
  expire_at: 32495529599000,
  valid_time: 1569664800000,
  has_permission: true,
  have_permission: true,
  permission: true,
  can_use: true,
  canUse: true,
  is_allow: true,
  allow: true
};

// Khoá nhận diện object "giống VIP" — chỉ đè các object có ít nhất một khoá này
var SIGN = [
  "is_vip", "vip", "is_vip_user", "is_member", "vip_level", "vip_level",
  "expire_time", "invalid_time", "expired_time", "have_valid_contract",
  "use_vip", "active_sub_type", "vip_info", "has_permission", "can_use",
  "sub_type", "vip_type", "is_forever"
];

function looksVip(o) {
  if (!o || typeof o !== "object" || Array.isArray(o)) return false;
  for (var i = 0; i < SIGN.length; i++) {
    if (Object.prototype.hasOwnProperty.call(o, SIGN[i])) return true;
  }
  return false;
}

function patchNode(o, depth) {
  if (!o || typeof o !== "object" || depth > 12) return;
  var keys = Object.keys(o);
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    var v = o[k];
    if (v && typeof v === "object") {
      if (Array.isArray(v)) {
        for (var j = 0; j < v.length; j++) {
          if (v[j] && typeof v[j] === "object") {
            if (looksVip(v[j])) Object.assign(v[j], FLAT);
            patchNode(v[j], depth + 1);
          }
        }
      } else {
        if (looksVip(v)) Object.assign(v, FLAT);
        patchNode(v, depth + 1);
      }
    }
  }
}

var body = $response.body;
if (typeof body !== "string" || body.length === 0) {
  $done({});
} else {
  var obj = null;
  try { obj = JSON.parse(body); } catch (e) { obj = null; }

  if (!obj || typeof obj !== "object") {
    // Không phải JSON (protobuf / text) — không đụng, tránh làm app lỗi parse
    $done({});
  } else {
    if (looksVip(obj)) Object.assign(obj, FLAT);
    patchNode(obj, 0);

    if (Array.isArray(obj)) {
      for (var a = 0; a < obj.length; a++) {
        if (looksVip(obj[a])) Object.assign(obj[a], FLAT);
      }
    }

    if (!Array.isArray(obj)) {
      obj.code = 0;
      obj.success = true;
      if (typeof obj.msg === "string" && obj.msg.length === 0) obj.msg = "success";
      if (typeof obj.message === "string" && obj.message.length === 0) obj.message = "success";
    }

    $done({ body: JSON.stringify(obj) });
  }
}
