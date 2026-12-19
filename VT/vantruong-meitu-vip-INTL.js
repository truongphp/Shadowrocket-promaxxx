/*
 * Meitu quốc tế — VIP patch v4 (Shadowrocket: http-response)
 * Bundle com.meitu.mtxx — 12.26.5 (119736), iOS
 *
 * VÌ SAO v3 TRƯỢT (chứng cứ từ log 20/12/2026):
 *   Tài khoản đang trong GÓI DÙNG THỬ 8 NGÀY. Server trả:
 *     vip_type: 1  (bậc dùng thử)   old_vip_type: 4  (bậc thành viên đầy đủ)
 *     is_expire: 0  expire_days: -8  valid_time 19/12 18:02  invalid_time 27/12 15:59
 *     rights_comp.list[]: các tính năng AI đều  valid: 0  / vip_valid: 1
 *   -> App khoá tính năng bằng CHÍNH TỪNG PHẦN TỬ trong rights_comp.list[].valid,
 *      không phải bằng member_info.is_member. v3 chỉ ép is_member/expired_at
 *      nên app vẫn thấy valid: 0 -> vẫn khoá.
 *
 * v4 vá đúng các chỗ đó:
 *   1. vip_type / old_vip_type -> 4 (bậc đầy đủ), is_expire -> 0,
 *      expire_days -> 36500, valid_time/invalid_time -> 2100.
 *   2. rights_comp.list[i].valid -> 1 (mọi tính năng), svip_valid -> 1;
 *      rights_comp.benefits / detail nếu có cờ valid cũng ép 1.
 *   3. xx_vip.{is_expire, expire_days, in_valid_time}, vip_sign_info.{show_auto_renew,renew_status}=0
 *   4. Vẫn giữ nguyên phần v3: member_info, user.vip, watsons, cờ trial, cast kiểu gốc.
 *   5. Header x-vt-patch: vt-meitu-v4 (-nobody / -nonjson khi không vá được).
 */

const VIP_EXPIRE = 4102444800;  // 2100-01-01Z (giây)
const FULL_TIER  = 4;           // bậc thành viên đầy đủ (old_vip_type trong log)
const LONG_DAYS  = 36500;       // ~100 năm
const PATCH_TAG  = "vt-meitu-v5";
const COUNTER_VAL = 99999;      // bộ đếm lượt/tháng -> gần như vô hạn

const MARKERS = [
  "is_member", "is_vip", "is_vip_member", "vip_status", "member_status",
  "xiuxiu_vip", "whether_vip", "is_forever_vip",
  "expired_at", "expire_time", "expire_at", "vip_expire_time",
  "have_valid_contract", "active_sub_type", "sub_type",
  "vip_level", "member_level", "has_permission", "isvip", "member_type",
  "is_try", "is_trial", "try_status", "trial_status",
  "vip_type", "old_vip_type", "is_expire", "rights_comp", "free_trial_info"
];

const FILL = {
  is_member: 1, is_member_vip: 1, member_status: 1, member_type: 1,
  is_valid: 1, valid: 1,
  is_vip: 1, isvip: 1, is_vip_member: 1, vip_status: 1, whether_vip: 1, xiuxiu_vip: 1,
  vip_level: 1, member_level: 1, vip_type: FULL_TIER, old_vip_type: FULL_TIER,
  is_forever: 1, is_forever_vip: 1, is_paid: 1,
  is_try: 0, is_trial: 0, is_in_trial: 0, in_trial: 0,
  try_status: 0, trial_status: 0, used_trial: 0, trial_used: 0, is_trial_user: 0,
  active_sub_type: 2, sub_type: 2, status: 1,
  is_expire: 0, expire_days: LONG_DAYS,
  valid_time: Math.floor(Date.now() / 1000), invalid_time: VIP_EXPIRE,
  expired_at: VIP_EXPIRE, expire_at: VIP_EXPIRE, expire_time: VIP_EXPIRE,
  vip_expire_time: VIP_EXPIRE, expired_time: VIP_EXPIRE, vip_expired_at: VIP_EXPIRE,
  member_expired_at: VIP_EXPIRE, try_expired_at: VIP_EXPIRE, trial_expired_at: VIP_EXPIRE,
  trial_end_time: VIP_EXPIRE, end_time: VIP_EXPIRE, valid_until: VIP_EXPIRE,
  left_time: 0,
  is_auto_renew: 0, auto_renew: 0,
  has_permission: true, permission: true, can_use: true, allow: true, usable: true,
  has_valid_contract: true, has_vip: true, pay_status: 1, rights: 1, rights_level: 1
};

function cast(orig, val) {
  if (typeof orig === "string") return typeof val === "boolean" ? (val ? "1" : "0") : String(val);
  if (typeof orig === "boolean") return !!val;
  return val;
}

function isMemberish(o) {
  if (!o || typeof o !== "object" || Array.isArray(o)) return false;
  for (let i = 0; i < MARKERS.length; i++) {
    if (Object.prototype.hasOwnProperty.call(o, MARKERS[i])) return true;
  }
  return false;
}

function fill(o) {
  for (const k in FILL) {
    if (Object.prototype.hasOwnProperty.call(o, k)) {
      const cur = o[k];
      if (cur && typeof cur === "object") continue;
      o[k] = cast(cur, FILL[k]);
    }
  }
}

function forceMember(o) {
  o.is_member = cast(o.is_member, 1);
  o.expired_at = cast(o.expired_at, VIP_EXPIRE);
  if ("is_try" in o) o.is_try = cast(o.is_try, 0);
  if ("is_trial" in o) o.is_trial = cast(o.is_trial, 0);
  if ("try_status" in o) o.try_status = cast(o.try_status, 0);
}

function patchVipNode(vip) {
  if (!vip || typeof vip !== "object") return;
  vip.xiuxiu_vip = cast(vip.xiuxiu_vip, 1);
  vip.is_vip = cast(vip.is_vip, 1);
  vip.vip_level = cast(vip.vip_level, 1);
  vip.is_forever = cast(vip.is_forever, 1);
  vip.expired_at = cast(vip.expired_at, VIP_EXPIRE);
  vip.expire_time = cast(vip.expire_time, VIP_EXPIRE);
  if (!Array.isArray(vip.list)) vip.list = [];
  let has18 = false, has10 = false;
  for (const it of vip.list) {
    if (!it || typeof it !== "object") continue;
    it.status = cast(it.status, 1);
    it.is_valid = cast(it.is_valid, 1);
    it.is_try = cast(it.is_try, 0);
    it.expired_at = cast(it.expired_at, VIP_EXPIRE);
    it.expire_time = cast(it.expire_time, VIP_EXPIRE);
    if (it.app_id === 18 || it.app_id === "18") has18 = true;
    if (it.app_id === 10 || it.app_id === "10") has10 = true;
  }
  if (!has18) vip.list.push({ app_id: 18, status: 1, is_valid: 1, is_try: 0, expired_at: VIP_EXPIRE, expire_time: VIP_EXPIRE });
  if (!has10) vip.list.push({ app_id: 10, status: 1, is_valid: 1, is_try: 0, expired_at: VIP_EXPIRE, expire_time: VIP_EXPIRE });
}

/* ---- khối quyền lợi: chỗ app thật sự khoá tính năng ---- */
/* ---- bộ đếm lượt / vật liệu / quyền lợi dạng số ---- */
function patchCounters(o) {
  if (!o || typeof o !== "object") return;
  const K = [
    "vip_function_num", "new_material_num", "vip_power_num", "new_power_num",
    "welfare_center_num", "material_num", "power_num", "function_num",
    "vip_rights_num", "rights_num", "remain_num", "left_num", "use_num",
    "free_num", "free_count", "remain_count", "left_count", "quota", "left_quota"
  ];
  for (let i = 0; i < K.length; i++) {
    const k = K[i];
    if (Object.prototype.hasOwnProperty.call(o, k)) {
      const cur = o[k];
      if (cur && typeof cur === "object") continue;
      o[k] = cast(cur, COUNTER_VAL);
    }
  }
}

function patchRightsComp(rc) {
  if (!rc || typeof rc !== "object") return;
  const lists = [];
  if (Array.isArray(rc.list)) lists.push(rc.list);
  if (Array.isArray(rc.benefits)) lists.push(rc.benefits);
  if (Array.isArray(rc.rights_comp)) lists.push(rc.rights_comp);
  for (const arr of lists) {
    for (const it of arr) {
      if (!it || typeof it !== "object") continue;
      if ("valid" in it) it.valid = cast(it.valid, 1);
      if ("vip_valid" in it) it.vip_valid = cast(it.vip_valid, 1);
      if ("svip_valid" in it) it.svip_valid = cast(it.svip_valid, 1);
      if ("is_valid" in it) it.is_valid = cast(it.is_valid, 1);
      if ("is_try" in it) it.is_try = cast(it.is_try, 0);
      if ("locked" in it) it.locked = cast(it.locked, false);
      if ("can_use" in it) it.can_use = cast(it.can_use, true);
    }
  }
  if ("valid" in rc) rc.valid = cast(rc.valid, 1);
}

/* ---- body kiểu vip_show / vip_info ---- */
function patchVipShow(d) {
  // bậc VIP
  if ("vip_type" in d) d.vip_type = cast(d.vip_type, FULL_TIER);
  if ("old_vip_type" in d) d.old_vip_type = cast(d.old_vip_type, FULL_TIER);
  if ("is_expire" in d) d.is_expire = cast(d.is_expire, 0);
  if ("expire_days" in d) d.expire_days = cast(d.expire_days, LONG_DAYS);
  if ("valid_time" in d) d.valid_time = cast(d.valid_time, Math.floor(Date.now() / 1000));
  if ("invalid_time" in d) d.invalid_time = cast(d.invalid_time, VIP_EXPIRE);
  if ("renew" in d) d.renew = cast(d.renew, 0);
  if ("platform" in d) d.platform = d.platform; // không đụng

  // xx_vip: bản sao BẮT BUỘC đồng bộ với top level.
  // Cẩn thận tên lệch: top dùng invalid_time, xx_vip dùng in_valid_time.
  if (d.xx_vip && typeof d.xx_vip === "object") {
    const x = d.xx_vip;
    if ("is_expire" in x) x.is_expire = cast(x.is_expire, 0);
    if ("expire_days" in x) x.expire_days = cast(x.expire_days, LONG_DAYS);
    if ("sub_type" in x) x.sub_type = cast(x.sub_type, d.sub_type === undefined ? 2 : d.sub_type);
    if ("renew" in x) x.renew = cast(x.renew, 0);
    if ("valid_time" in x) x.valid_time = cast(x.valid_time, Math.floor(Date.now() / 1000));
    if ("in_valid_time" in x) x.in_valid_time = cast(x.in_valid_time, VIP_EXPIRE);
    if ("invalid_time" in x) x.invalid_time = cast(x.invalid_time, VIP_EXPIRE);
    if ("s" in x) x.s = cast(x.s, 0);
  }

  // bộ đếm lượt (app hiện "còn 0 lượt" khi các số này = 0)
  patchCounters(d);
  if (d.hbp_vip && typeof d.hbp_vip === "object") {
    if ("is_new_vipsub" in d.hbp_vip) d.hbp_vip.is_new_vipsub = d.hbp_vip.is_new_vipsub;
  }

  // tự động gia hạn / Apple Pay: tắt để app không hiện "hết hạn"
  if (d.vip_sign_info && typeof d.vip_sign_info === "object") {
    const s = d.vip_sign_info;
    if ("show_auto_renew" in s) s.show_auto_renew = cast(s.show_auto_renew, 0);
    if ("renew_status" in s) s.renew_status = cast(s.renew_status, 0);
    if ("do_pop_up" in s) s.do_pop_up = cast(s.do_pop_up, false);
    if ("sub_type" in s) s.sub_type = cast(s.sub_type, 2);
    // xoá thông báo "sẽ thu 279.000₫ ngày 27/12"
    if ("next_withhold_date" in s) s.next_withhold_date = cast(s.next_withhold_date, "");
    if ("next_withhold_amount" in s) s.next_withhold_amount = cast(s.next_withhold_amount, 0);
  }

  // khối dùng thử: ẩn lời mời dùng thử (type 0 = không có trial đang chờ)
  if (d.free_trial_info && typeof d.free_trial_info === "object") {
    const f = d.free_trial_info;
    if ("type" in f) f.type = cast(f.type, 0);
    if ("free_days" in f) f.free_days = cast(f.free_days, 0);
  }

  // quyền lợi
  if (d.rights_comp) patchRightsComp(d.rights_comp);
  patchCounters(d);

  // nút bấm / cờ hiển thị
  for (const k of Object.keys(d)) {
    if (typeof d[k] === "boolean" && /^(is_|has_|show_|can_)/.test(k) && k !== "query_from_store") {
      // không ép mù; chỉ ép nhóm cờ VIP/trial đã biết
      if (/vip|member|trial|try|expire|valid/i.test(k)) d[k] = cast(d[k], true);
    }
  }
  if (typeof d.is_new_rights_ui === "number") d.is_new_rights_ui = 1;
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
    if (k === "watsons_member_info" && v && typeof v === "object") forceMember(v);
    if (k === "rights_comp" && v && typeof v === "object") patchRightsComp(v);
    if (v && typeof v === "object") walk(v, depth + 1);
  }
}

(function main() {
  const srcHeaders = ($response && $response.headers) || {};
  const headers = {};
  for (const k in srcHeaders) headers[k] = srcHeaders[k];

  const body = $response && $response.body;
  if (!body || typeof body !== "string") {
    headers["x-vt-patch"] = PATCH_TAG + "-nobody";
    return $done({ headers: headers });
  }

  let obj;
  try {
    obj = JSON.parse(body);
  } catch (e) {
    headers["x-vt-patch"] = PATCH_TAG + "-nonjson";
    return $done({ headers: headers });
  }

  if (obj && typeof obj === "object") {
    walk(obj, 0);

    // show_current
    if (obj.response && typeof obj.response === "object") {
      const r = obj.response;
      if (r.member_info && typeof r.member_info === "object") forceMember(r.member_info);
      if (r.watsons_member_info && typeof r.watsons_member_info === "object") forceMember(r.watsons_member_info);
      if (r.user && r.user.vip && typeof r.user.vip === "object") patchVipNode(r.user.vip);
      if (r.user && typeof r.user === "object" && isMemberish(r.user)) fill(r.user);
    }

    // vip_show / vip_info (body phẳng có data hoặc không)
    if (obj.data && typeof obj.data === "object" && !Array.isArray(obj.data)) patchVipShow(obj.data);
    if (typeof obj.vip_type !== "undefined" || typeof obj.rights_comp !== "undefined") patchVipShow(obj);

    if (obj.meta && typeof obj.meta === "object" && typeof obj.meta.code === "number") {
      obj.meta.code = 0;
      if (obj.meta.msg === undefined) obj.meta.msg = "";
    }
    if (typeof obj.code === "number" && obj.code !== 0) obj.code = 0;
    if (typeof obj.ret === "number" && obj.ret !== 0) obj.ret = 0;
    if (typeof obj.error_code === "number" && obj.error_code !== 0) obj.error_code = 0;
    if (typeof obj.success === "boolean") obj.success = true;
  }

  const out = JSON.stringify(obj);

  for (const k in headers) {
    const lk = k.toLowerCase();
    if (lk === "content-length" || lk === "content-encoding") delete headers[k];
  }
  headers["x-vt-patch"] = PATCH_TAG;

  $done({ headers: headers, body: out });
})();
