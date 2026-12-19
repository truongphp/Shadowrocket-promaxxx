/*
 * Meitu quốc tế — VIP patch v2 (Shadowrocket: http-response)
 * Bundle: com.meitu.mtxx — build 12.26.5 (119736), iOS
 *
 * Dữ liệu thật lấy từ log MITM ngày 20/12/2026:
 *   POST/GET  api.account.meitu.com/users/show_current
 *        qs: ...&with_member_info=1&with_watsons_member=1&overseas=1
 *   -> {"meta":{...},"response":{
 *         "user":{... "vip":{"xiuxiu_vip":1,"list":[{"app_id":18,"status":1,...}]}},
 *         "member_info":{"is_member":0,"expired_at":0},
 *         "watsons_member_info":{...},
 *         ...
 *      }}
 *
 * Đây MỚI là nguồn phát trạng thái VIP của bản quốc tế:
 *   - response.member_info.is_member  (0 = không phải thành viên)
 *   - response.member_info.expired_at (0 khi chưa mua)
 *   - response.user.vip.xiuxiu_vip    (cờ VIP của app xiuxiu/Meitu)
 *   - response.user.vip.list[].status (trạng thái từng gói theo app_id)
 *
 * Bản v1 chỉ bám api.xiuxiu.meitu.com/v2/user/vip_info.json (path của bản 12.22 / TQ)
 * nên không bao giờ khớp — v2 vá đúng endpoint đang được gọi thật.
 *
 * Rule conf tương ứng (phải có trong [MITM]):
 *   host = %APPEND% api.account.meitu.com, api.xiuxiu.meitu.com, h5.xiuxiu.meitu.com, intl-api-photo.xiuxiu.meitu.com
 * và script-path trỏ tới tệp này với type=http-response, pattern:
 *   ^https?://api\.account\.meitu\.com/users/show_current
 *   ^https?://(api|h5|intl-api-photo)\.xiuxiu\.meitu\.com/
 */

const VIP_EXPIRE = 4102444800; // 2100-01-01 00:00:00Z (epoch giây, app dùng giây)

// Khoá nhận diện object "trạng thái hội viên" (snake + camel các kiểu app đọc)
const MARKERS = [
  "is_member", "is_vip", "is_vip_member", "vip_status", "member_status",
  "xiuxiu_vip", "whether_vip", "is_forever_vip",
  "expired_at", "expire_time", "expire_at", "vip_expire_time",
  "have_valid_contract", "active_sub_type", "sub_type",
  "vip_level", "member_level", "has_permission", "isvip", "member_type"
];

// Giá trị ép vào mọi object được nhận diện là hội viên
const FILL = {
  is_member: 1,
  is_member_vip: 1,
  member_status: 1,
  member_type: 1,
  is_valid: 1,
  valid: 1,

  is_vip: 1,
  isvip: 1,
  is_vip_member: 1,
  vip_status: 1,
  whether_vip: 1,
  xiuxiu_vip: 1,

  vip_level: 1,
  member_level: 1,
  vip_type: 1,
  is_forever: 1,
  is_forever_vip: 1,
  is_paid: 1,
  is_try: 0,
  is_trial: 0,
  try_status: 0,

  active_sub_type: 2,
  sub_type: 2,
  type: 1,
  status: 1,

  expired_at: VIP_EXPIRE,
  expire_at: VIP_EXPIRE,
  expire_time: VIP_EXPIRE,
  vip_expire_time: VIP_EXPIRE,
  expired_time: VIP_EXPIRE,
  vip_expired_at: VIP_EXPIRE,
  member_expired_at: VIP_EXPIRE,
  end_time: VIP_EXPIRE,
  valid_until: VIP_EXPIRE,
  left_time: 0,

  is_auto_renew: 0,
  auto_renew: 0,
  has_permission: true,
  permission: true,
  can_use: true,
  allow: true,
  usable: true,
  has_valid_contract: true,
  has_vip: true,
  pay_status: 1,
  rights: 1,
  rights_level: 1
};

function isMemberish(o) {
  if (!o || typeof o !== "object" || Array.isArray(o)) return false;
  for (let i = 0; i < MARKERS.length; i++) {
    if (Object.prototype.hasOwnProperty.call(o, MARKERS[i])) return true;
  }
  return false;
}

function fill(o) {
  for (const k in FILL) {
    if (Object.prototype.hasOwnProperty.call(o, k)) o[k] = FILL[k];
  }
}

// Luôn ép đủ cờ cốt lõi kể cả object không có sẵn khoá
function forceMember(o) {
  o.is_member = 1;
  o.expired_at = VIP_EXPIRE;
  o.is_try = 0;
  o.is_trial = 0;
}

function patchVipNode(vip) {
  if (!vip || typeof vip !== "object") return;
  vip.xiuxiu_vip = 1;
  vip.is_vip = 1;
  vip.vip_level = 1;
  vip.is_forever = 1;
  vip.expired_at = VIP_EXPIRE;
  vip.expire_time = VIP_EXPIRE;
  if (!Array.isArray(vip.list)) vip.list = [];
  let has18 = false, has10 = false;
  for (const it of vip.list) {
    if (!it || typeof it !== "object") continue;
    it.status = 1;
    it.is_valid = 1;
    it.is_try = 0;
    it.expired_at = VIP_EXPIRE;
    it.expire_time = VIP_EXPIRE;
    if (it.app_id === 18) has18 = true;
    if (it.app_id === 10) has10 = true;
  }
  if (!has18) vip.list.push({ app_id: 18, status: 1, is_valid: 1, is_try: 0, expired_at: VIP_EXPIRE, expire_time: VIP_EXPIRE });
  if (!has10) vip.list.push({ app_id: 10, status: 1, is_valid: 1, is_try: 0, expired_at: VIP_EXPIRE, expire_time: VIP_EXPIRE });
}

function walk(node, depth) {
  if (depth > 14 || !node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) walk(node[i], depth + 1);
    return;
  }
  if (isMemberish(node)) fill(node);
  for (const k in node) {
    const v = node[k];
    if (k === "vip" && v && typeof v === "object" && !Array.isArray(v)) patchVipNode(v);
    if (k === "member_info" && v && typeof v === "object") forceMember(v);
    if (v && typeof v === "object") walk(v, depth + 1);
  }
}

(function main() {
  let body = $response && $response.body;
  if (!body || typeof body !== "string") return $done({});

  let obj;
  try {
    obj = JSON.parse(body);
  } catch (e) {
    return $done({}); // không phải JSON (protobuf / html) -> không đụng
  }

  if (obj && typeof obj === "object") {
    walk(obj, 0);
    // Vỏ phản hồi chuẩn của Meitu: {"meta":{"code":0,...},"response":{...}}
    if (obj.meta && typeof obj.meta === "object" && typeof obj.meta.code === "number") {
      obj.meta.code = 0;
      if (obj.meta.msg === undefined) obj.meta.msg = "";
    }
    if (obj.response && typeof obj.response === "object") {
      const r = obj.response;
      if (r.member_info && typeof r.member_info === "object") forceMember(r.member_info);
      if (r.user && r.user.vip && typeof r.user.vip === "object") patchVipNode(r.user.vip);
      if (r.user && typeof r.user === "object" && isMemberish(r.user)) fill(r.user);
    }
    if (typeof obj.code === "number" && obj.code !== 0) obj.code = 0;
    if (typeof obj.success === "boolean") obj.success = true;
  }

  $done({ body: JSON.stringify(obj) });
})();
