/* ============================================================
   vantruong-meitu-intl.js  ·  Văn Trường  (v2)
   App  : Meitu (bản QUỐC TẾ — com.meitu.mtxx, App Store VN)
   Việc : bật cờ VIP trên máy mình (client-side, không đụng server)
   Chạy : Shadowrocket / Surge / Quantumult X  (http-response)

   v2 sửa gì so với v1:
   - Trả lại response y nguyên nếu không parse được (không bao giờ làm app mất mạng)
   - Xoá Content-Length / Content-Encoding cũ trước khi trả body mới
     (đây là nguyên nhân số 1 gây "có vấn đề với kết nối Internet")
   - Giữ đúng kiểu dữ liệu của từng field (number vẫn number, string vẫn string)
     vì app Swift decode sai kiểu là báo lỗi mạng ngay
   - Chỉ đổi giá trị, không thêm/bớt field lạ vào nhánh app đang đọc
   ============================================================ */

'use strict';

var NOTIFY = true;                    // hiện thông báo 1 lần/host khi đã vá được
var TAG = 'VT-Meitu-v2';

var FAR_MS = 4102444800000;           // 2099-12-31 (mili giây)
var FAR_S = 4102444800;               // 2099-12-31 (giây)

/* ---------- key cần bật ---------- */
var K_TRUE = /^(is_?vip|is_?vip_?user|is_?base_?vip|is_?svip|use_?vip|have_?valid_?contract|is_?member|is_?subscriber|is_?vip_?limit_?free)$/i;
var K_FALSE = /^(is_?expire|is_?expired|in_?trial_?period|in_?grace_?period|is_?trial|need_?pay|need_?purchase|is_?need_?pay)$/i;
var K_TIME = /^(invalid_?time|invalid_?timestamp|expire_?time|expire_?timestamp|expire_?date|vip_?expire_?date|end_?time|end_?timestamp|expired_?time|vip_?end_?time)$/i;
var K_ZERO = /^(limit_?type|limitTypeRaw)$/i;
var K_LEVEL = /^(vip_?type|vip_?level|vipLevel|vipType)$/i;
var K_DAYS = /^(expire_?days|remain_?days|remaining_?days)$/i;
var K_PERM = /^(has_?permission|is_?allowed)$/i;

function isNum(v) { return typeof v === 'number' && isFinite(v); }

/* ---------- bật/tắt giữ nguyên kiểu gốc ---------- */
function setTrue(o, k) {
  var v = o[k];
  if (typeof v === 'boolean') o[k] = true;
  else if (isNum(v)) o[k] = (v === 0 ? 1 : v);
  else if (typeof v === 'string') o[k] = (v === '0' || v === '' || v === 'false') ? '1' : v;
  else o[k] = true;
}
function setFalse(o, k) {
  var v = o[k];
  if (typeof v === 'boolean') o[k] = false;
  else if (isNum(v)) o[k] = 0;
  else if (typeof v === 'string') o[k] = '0';
  else o[k] = false;
}
function setZero(o, k) {
  o[k] = (typeof o[k] === 'string') ? '0' : 0;
}
function setLevel(o, k) {
  var v = o[k];
  if (typeof v === 'string') { var n = parseInt(v, 10); if (!isFinite(n) || n < 1) o[k] = '1'; }
  else if (!isNum(v) || v < 1) o[k] = 1;
}
function setDays(o, k) {
  var v = o[k];
  if (typeof v === 'string') { if (!/^\d+$/.test(v) || parseInt(v, 10) < 30) o[k] = '9999'; }
  else if (!isNum(v) || v < 30) o[k] = 9999;
}
function setTime(o, k) {
  var v = o[k];
  if (typeof v === 'string') {
    if (v === '') { o[k] = String(FAR_MS); return; }
    if (/^\d+$/.test(v)) {
      var n = parseInt(v, 10);
      var isMs = v.length >= 12;
      var far = isMs ? FAR_MS : FAR_S;
      var nowRef = isMs ? Date.now() : Date.now() / 1000;
      if (!isFinite(n) || n < nowRef) o[k] = String(far);
      return;
    }
    o[k] = /[T\s]/.test(v) ? '2099-12-31 23:59:59' : '2099-12-31';
    return;
  }
  if (isNum(v)) { o[k] = (v > 0 && v < 1e11) ? FAR_S : FAR_MS; return; }
  o[k] = FAR_S;
}

/* ---------- duyệt cây JSON ---------- */
function walk(node, depth) {
  if (!node || depth > 12) return;
  if (Array.isArray(node)) {
    for (var i = 0; i < node.length && i < 300; i++) walk(node[i], depth + 1);
    return;
  }
  if (typeof node !== 'object') return;

  for (var k in node) {
    if (!Object.prototype.hasOwnProperty.call(node, k)) continue;
    var val = node[k];
    if (val !== null && typeof val === 'object') { walk(val, depth + 1); continue; }

    if (K_TRUE.test(k)) { setTrue(node, k); continue; }
    if (K_FALSE.test(k)) { setFalse(node, k); continue; }
    if (K_TIME.test(k)) { setTime(node, k); continue; }
    if (K_ZERO.test(k)) { setZero(node, k); continue; }
    if (K_DAYS.test(k)) { setDays(node, k); continue; }
    if (K_LEVEL.test(k)) { setLevel(node, k); continue; }
    if (K_PERM.test(k)) { setTrue(node, k); continue; }
  }
}

/* ---------- ghi log 1 lần cho mỗi host ---------- */
function once(msg) {
  if (!NOTIFY) return;
  try {
    if (typeof $persistentStore !== 'undefined' && typeof $notification !== 'undefined') {
      var key = TAG + '.seen';
      var seen = $persistentStore.read(key) || '';
      if (seen.indexOf(msg) >= 0) return;
      $persistentStore.write(seen ? seen + '|' + msg : msg, key);
      $notification.post(TAG, 'Đã vá response', msg);
    }
  } catch (e) {}
}

/* ---------- vào việc ---------- */
var body = (typeof $response !== 'undefined' && $response && $response.body) ? $response.body : '';
var url = (typeof $request !== 'undefined' && $request && $request.url) ? $request.url : '';

var done = false;
function passThrough() { if (done) return; done = true; $done({}); }

if (!body || typeof body !== 'string' || body.charAt(0) !== '{') {
  // không phải JSON (body rỗng / nhị phân / mã hoá) -> trả nguyên trạng
  passThrough();
} else {
  var obj;
  try { obj = JSON.parse(body); } catch (e) { obj = null; }

  if (!obj || typeof obj !== 'object') {
    passThrough();
  } else {
    var host = url.replace(/^https?:\/\/([^\/]+).*$/, '$1');
    var root = (obj.data !== null && typeof obj.data === 'object') ? obj.data : obj;

    walk(root, 0);

    // SDK thuê bao (mtsub — dùng chung với Wink): chỉ bù field nếu app đang thiếu
    if (/api-sub\.meitu\.com/i.test(url) && root && !Array.isArray(root)) {
      if (root.use_vip === undefined) root.use_vip = true;
      if (root.is_vip === undefined) root.is_vip = true;
      if (root.have_valid_contract === undefined) root.have_valid_contract = true;
      if (root.limit_type === undefined) root.limit_type = 0;
      if (root.invalid_time === undefined) root.invalid_time = String(FAR_S);
    }

    // quan trọng: bỏ Content-Length / Content-Encoding cũ, nếu không app decode hỏng
    var headers = {};
    if (typeof $response !== 'undefined' && $response && $response.headers) {
      for (var h in $response.headers) {
        if (!Object.prototype.hasOwnProperty.call($response.headers, h)) continue;
        var hl = h.toLowerCase();
        if (hl === 'content-length' || hl === 'content-encoding') continue;
        headers[h] = $response.headers[h];
      }
    }

    once(host + ' · ' + (url.split('?')[0].slice(-60)));

    done = true;
    if (Object.keys(headers).length) $done({ body: JSON.stringify(obj), headers: headers });
    else $done({ body: JSON.stringify(obj) });
  }
}
