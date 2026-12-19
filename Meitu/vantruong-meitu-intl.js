/* ============================================================
   vantruong-meitu-intl.js   ·   Văn Trường
   App  : Meitu (bản QUỐC TẾ — com.meitu.mtxx, App Store VN)
   Việc : mở khoá VIP / Pro trên máy mình (client-side)
   Chạy : Shadowrocket (http-response)
   ------------------------------------------------------------
   Vì sao bản này khác bản cũ:
   - Bản cũ chỉ bắt host TQ (h5/api.xiuxiu.meitu.com + đường dẫn TQ).
   - Bản quốc tế dùng đúng 4 API dưới đây để hiển thị & kiểm tra VIP:
       api.xiuxiu.meitu.com /v1/vip/vip_show.json      -> MTVipUserInfo (cờ VIP chính)
       api.xiuxiu.meitu.com /v1/vip/prompt/query.json  -> popup nhắc mua
       api.xiuxiu.meitu.com /v1/user/show.json         -> trang "Tôi": isVip / vipLevel
       h5.xiuxiu.meitu.com  /v1/h5/vip/new_sub_detail.json
     cộng thêm gói thuê bao (SDK mtsub dùng chung với Wink):
       api-sub.meitu.com /v2/user/vip_info.json
                         /v2/user/vip_info_by_group.json
                         /v2/transaction/permission_check.json
                         /v2/user/rights_list.json
   - Không gọi ra server nào khác. Không log, không gửi dữ liệu đi.
   - Chỉ sửa cờ VIP, giữ nguyên mọi field khác của response.
   ============================================================ */

'use strict';

var DEBUG = false;                    // đổi thành true nếu anh muốn xem log trong Shadowrocket
var FAR_MS = 4102444800000;           // 2099-12-31 (mili giây)
var FAR_S = 4102444800;               // 2099-12-31 (giây)

var PATH_OK = [
  /\/v1\/vip\/vip_show\.json/i,
  /\/v1\/vip\/prompt\/query\.json/i,
  /\/v1\/user\/show\.json/i,
  /\/v1\/user\/info\.json/i,
  /\/v1\/h5\/vip\/new_sub_detail\.json/i,
  /\/v2\/user\/vip_info(_by_group)?\.json/i,
  /\/v2\/user\/rights_list\.json/i,
  /\/v2\/user\/login_vip_check\.json/i,
  /\/v2\/transaction\/permission_check\.json/i
];

/* ---------- nhóm key ---------- */
var K_TRUE = /^(is_?vip|is_?vip_?user|is_?base_?vip|is_?svip|use_?vip|have_?valid_?contract|show_?renew_?flag|can_?manage_?subscription|is_?vip_?limit_?free|is_?member|is_?subscriber)$/i;
var K_FALSE = /^(is_?expire|is_?expired|in_?trial_?period|in_?grace_?period|is_?trial|need_?pay|need_?purchase|is_?need_?pay)$/i;
var K_TIME = /^(invalid_?time|invalid_?timestamp|expire_?time|expire_?timestamp|expire_?date|vip_?expire_?date|end_?time|end_?timestamp|expired_?time|trial_?period_?invalid_?time|current_?order_?invalid_?time|grace_?period_?invalid_?time|vip_?end_?time)$/i;
var K_ZERO = /^(limit_?type|limitTypeRaw)$/i;
var K_LEVEL = /^(vip_?type|vip_?level|level|member_?tier|derive_?type|active_?sub_?type|sub_?type)$/i;
var K_DAYS = /^(expire_?days|remain_?days|remaining_?days)$/i;
var K_PERM = /^(has_?permission|permission|can_?use|is_?allowed|allow|usable|available)$/i;
var K_NAME = /^(display_?name|level_?name|status_?name|membership_?name|vip_?name|show_?name|name)$/i;

var MARK = {};                        // đánh dấu đã gặp cờ VIP chưa
function mark(k) { MARK[k] = 1; }
function isNum(v) { return typeof v === 'number' && isFinite(v); }

/* ---------- đổi giá trị theo đúng kiểu gốc ---------- */
function setTrue(o, k) {
  var v = o[k];
  if (typeof v === 'boolean') { o[k] = true; }
  else if (isNum(v)) { o[k] = 1; }
  else if (typeof v === 'string') { o[k] = (v === '0' || v === '' || v === 'false') ? '1' : v; }
  else { o[k] = true; }
  mark('flag');
}
function setFalse(o, k) {
  var v = o[k];
  if (typeof v === 'boolean') { o[k] = false; }
  else if (isNum(v)) { o[k] = 0; }
  else if (typeof v === 'string') { o[k] = '0'; }
  else { o[k] = false; }
  mark('flag');
}
function setZero(o, k) {
  var v = o[k];
  o[k] = typeof v === 'string' ? '0' : 0;
  mark('flag');
}
function setLevel(o, k) {
  var v = o[k];
  if (typeof v === 'string') {
    var n = parseInt(v, 10);
    if (!isFinite(n) || n < 1) o[k] = '1';
  } else {
    if (!isNum(v) || v < 1) o[k] = 1;
  }
  mark('level');
}
function setDays(o, k) {
  var v = o[k];
  if (typeof v === 'string') { if (!/^\d+$/.test(v) || parseInt(v, 10) < 30) o[k] = '9999'; }
  else { if (!isNum(v) || v < 30) o[k] = 9999; }
  mark('level');
}
function setTime(o, k) {
  var v = o[k];
  if (typeof v === 'string' && /^\d+$/.test(v)) {
    // chuỗi số: giữ đúng dạng giây / mili giây như server đang trả
    var n = parseInt(v, 10);
    var target = v.length >= 12 ? FAR_MS : FAR_S;
    var nowS = Date.now() / 1000;
    var nowMs = Date.now();
    if (!isFinite(n) || n < (v.length >= 12 ? nowMs : nowS)) o[k] = String(target);
  } else if (typeof v === 'string' && v !== '') {
    // server trả chuỗi ngày dạng "2026-01-01..." -> giữ đúng dạng ngày, chỉ đổi năm
    o[k] = /[T\s]/.test(v) ? '2099-12-31 23:59:59' : '2099-12-31';
  } else if (typeof v === 'string') {
    // chuỗi rỗng: server chưa từng set -> dùng epoch ms (dạng phổ biến của Meitu)
    o[k] = String(FAR_MS);
  } else {
    var now = Date.now();
    if (!isNum(v) || v < now / 1000) o[k] = (v > 0 && v < 1e11) ? FAR_S : FAR_MS;
  }
  mark('time');
}

/* ---------- duyệt cây JSON ---------- */
function walk(node, depth) {
  if (!node || depth > 12) return node;
  if (Array.isArray(node)) {
    for (var i = 0; i < node.length && i < 400; i++) walk(node[i], depth + 1);
    return node;
  }
  if (typeof node !== 'object') return node;

  for (var k in node) {
    if (!Object.prototype.hasOwnProperty.call(node, k)) continue;
    var val = node[k];

    if (val !== null && typeof val === 'object') {
      // object con: nếu là "membership"/"vip_detail" thì làm đẹp tên
      var lower = k.toLowerCase();
      if (lower === 'membership' || lower === 'vip_detail' || lower === 'vipdetail') {
        if (!Array.isArray(val)) polishMembership(val);
      }
      walk(val, depth + 1);
      continue;
    }

    if (K_TRUE.test(k)) { setTrue(node, k); continue; }
    if (K_FALSE.test(k)) { setFalse(node, k); continue; }
    if (K_TIME.test(k)) { setTime(node, k); continue; }
    if (K_ZERO.test(k)) { setZero(node, k); continue; }
    if (K_DAYS.test(k)) { setDays(node, k); continue; }
    if (K_LEVEL.test(k)) { setLevel(node, k); continue; }
    if (K_PERM.test(k)) { setTrue(node, k); continue; }
  }
  return node;
}

function polishMembership(m) {
  for (var k in m) {
    if (!Object.prototype.hasOwnProperty.call(m, k)) continue;
    if (K_NAME.test(k) && (m[k] === '' || m[k] === null || m[k] === undefined)) {
      m[k] = /status/i.test(k) ? 'Active' : /level/i.test(k) ? 'VIP' : 'Meitu VIP';
    }
  }
  if (m.level !== undefined) setLevel(m, 'level');
  if (m.id === '' || m.id === 0 || m.id === '0') m.id = '1';
}

/* ---------- nếu server không trả field nào về VIP thì tự bồi vào ---------- */
function seed(obj) {
  var t = Date.now();
  var add = {
    is_vip: true, isVip: true, use_vip: true, useVip: true, is_vip_user: true,
    vip_type: 1, vipType: 1, vip_level: 1, vipLevel: 1,
    have_valid_contract: true, haveValidContract: true,
    limit_type: 0, limitType: 0, expire_days: 9999,
    invalid_time: String(FAR_S), invalidTime: String(FAR_MS),
    expire_time: String(FAR_S), expireTime: String(FAR_MS),
    is_expire: 0, isExpire: false,
    membership: { id: '1', level: 1, level_name: 'VIP', display_name: 'Meitu VIP', status_name: 'Active' }
  };
  for (var k in add) {
    if (!Object.prototype.hasOwnProperty.call(obj, k)) obj[k] = add[k];
  }
  return obj;
}

/* ---------- vào việc ---------- */
var body = (typeof $response !== 'undefined' && $response && $response.body) ? $response.body : null;
var url = (typeof $request !== 'undefined' && $request && $request.url) ? $request.url : '';

var FIN = 0;
function pass() { if (FIN) { return; } FIN = 1; $done({}); }

if (!body) { pass(); }
else {
  var hit = false;
  for (var i = 0; i < PATH_OK.length; i++) { if (PATH_OK[i].test(url)) { hit = true; break; } }
  if (!hit) { pass(); }
  else {
    var obj;
    try { obj = JSON.parse(body); } catch (e) { pass(); }

    if (obj && typeof obj === 'object') {
      var root = (obj.data !== null && typeof obj.data === 'object') ? obj.data : obj;

      walk(root, 0);

      // riêng 2 endpoint thuê bao: bồi thêm bộ field SDK mtsub (đã kiểm chứng trên Wink)
      if (/\/v2\/(user|transaction)\//i.test(url)) {
        if (root && !Array.isArray(root)) {
          if (!MARK.flag && !MARK.time) seed(root);
          if (root.use_vip === undefined) root.use_vip = true;
          if (root.is_vip === undefined) root.is_vip = true;
          if (root.have_valid_contract === undefined) root.have_valid_contract = true;
          if (root.limit_type === undefined) root.limit_type = 0;
          if (root.invalid_time === undefined) root.invalid_time = String(FAR_S);
          if (root.valid_time === undefined) root.valid_time = String(946684800); // 2000-01-01
          if (root.membership === undefined) root.membership = { id: '1', level: 1, level_name: 'VIP', display_name: 'Meitu VIP' };
        }
      }

      // endpoint "không phải JSON lỗi" -> trả về bản đã sửa
      if (DEBUG) console.log('[VT-Meitu] ' + url + ' patched=' + JSON.stringify(MARK));
      $done({ body: JSON.stringify(obj) });
    } else {
      pass();
    }
  }
}
