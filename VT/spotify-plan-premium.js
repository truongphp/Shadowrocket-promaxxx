/*
 * Spotify — đổi nhãn "Spotify Free" -> "Spotify Premium" + ép màu chip sang xanh
 *
 * Chỉ sửa đúng field có chứa chuỗi / mã màu, các field khác giữ nguyên byte.
 * Body không phải protobuf/text hợp lệ -> trả nguyên xi, không sửa.
 *
 * DEBUG = true  : hiện thông báo (mỗi loại kết quả chỉ báo 1 lần cho đỡ rác)
 * DEBUG = false : im lặng
 */

var DEBUG = true;
var FREE  = "Spotify Free";
var PREM  = "Spotify Premium";   // muốn ngắn hơn: đổi thành "Premium"

/* Màu chip "Gói của bạn".
   DOI_GREEN = true  : ép về xanh
   DOI_GREEN = false : để nguyên màu server trả (free = xám) */
var DOI_GREEN = true;
var GREEN     = "#1ED760";

/* Đổi mọi màu XÁM TRUNG TÍNH (#RRGGBB có R=G=B, 0x80..0xEF) thành xanh.
   Bắt được cả trường hợp màu nằm ở field khác / lồng sâu trong message khác
   (trang profile và trang tài khoản không dùng cùng số field).
   Không đụng #FFFFFF (chữ trắng) và #000000 (nền đen). */
var DOI_XAM = true;

/* ---------------------------------- bytes ---------------------------------- */

function u8(v) {
  if (v === null || v === undefined) return new Uint8Array(0);
  if (typeof v === "string") {
    var s = new Uint8Array(v.length);
    for (var i = 0; i < v.length; i++) s[i] = v.charCodeAt(i) & 255;
    return s;
  }
  var len = (typeof v.length === "number") ? v.length : (typeof v.byteLength === "number" ? v.byteLength : 0);
  if (len > 0 && typeof v[0] === "number") {
    var o = new Uint8Array(len);
    for (var j = 0; j < len; j++) o[j] = v[j] & 255;
    return o;
  }
  return new Uint8Array(0);
}

function bytesOf(s) {
  var o = [];
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    if (c < 0x80) o.push(c);
    else if (c < 0x800) o.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else o.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return new Uint8Array(o);
}

function latin1(b) {
  var s = "";
  for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return s;
}

function eq(a, b) {
  if (a.length !== b.length) return false;
  for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

function indexOfBytes(hay, needle, from) {
  var n = needle.length;
  if (n === 0) return -1;
  var last = hay.length - n;
  for (var i = from || 0; i <= last; i++) {
    if (hay[i] !== needle[0]) continue;
    var j = 1;
    while (j < n && hay[i + j] === needle[j]) j++;
    if (j === n) return i;
  }
  return -1;
}

function contains(hay, needle) { return indexOfBytes(hay, needle, 0) !== -1; }

function replaceBytes(buf, needle, repl) {
  var out = [], i = 0, hit = false;
  while (i < buf.length) {
    var p = indexOfBytes(buf, needle, i);
    if (p === -1) { for (var k = i; k < buf.length; k++) out.push(buf[k]); break; }
    hit = true;
    for (var a = i; a < p; a++) out.push(buf[a]);
    for (var b = 0; b < repl.length; b++) out.push(repl[b]);
    i = p + needle.length;
  }
  return hit ? new Uint8Array(out) : null;
}

function concat(parts) {
  var n = 0, i;
  for (i = 0; i < parts.length; i++) n += parts[i].length;
  var out = new Uint8Array(n), off = 0;
  for (i = 0; i < parts.length; i++) { out.set(parts[i], off); off += parts[i].length; }
  return out;
}

function isText(b) {
  if (b.length === 0) return false;
  for (var i = 0; i < b.length; i++) {
    var c = b[i];
    if (c === 9 || c === 10 || c === 13) continue;
    if (c < 0x20 || c === 0x7f) return false;
  }
  return true;
}

/* --------------------------------- protobuf -------------------------------- */

function parseMsg(buf) {
  var out = [], p = 0, n = buf.length;
  while (p < n) {
    var tagStart = p, tag = 0, shift = 0, b;
    do {
      if (p >= n) return null;
      b = buf[p++];
      tag += (b & 0x7f) * Math.pow(2, shift);
      shift += 7;
      if (shift > 35) return null;
    } while (b & 0x80);

    var field = Math.floor(tag / 8), wire = tag % 8;
    if (field === 0) return null;
    var tagBytes = buf.slice(tagStart, p);

    if (wire === 0) {
      var vs = p;
      do { if (p >= n) return null; b = buf[p++]; } while (b & 0x80);
      out.push({ field: field, tag: tagBytes, wire: 0, val: buf.slice(vs, p) });
    } else if (wire === 1) {
      if (p + 8 > n) return null;
      out.push({ field: field, tag: tagBytes, wire: 1, val: buf.slice(p, p + 8) });
      p += 8;
    } else if (wire === 5) {
      if (p + 4 > n) return null;
      out.push({ field: field, tag: tagBytes, wire: 5, val: buf.slice(p, p + 4) });
      p += 4;
    } else if (wire === 2) {
      var len = 0; shift = 0;
      do {
        if (p >= n) return null;
        b = buf[p++];
        len += (b & 0x7f) * Math.pow(2, shift);
        shift += 7;
        if (shift > 35) return null;
      } while (b & 0x80);
      if (len < 0 || p + len > n) return null;
      out.push({ field: field, tag: tagBytes, wire: 2, val: buf.slice(p, p + len) });
      p += len;
    } else {
      return null; // group / không hợp lệ -> bỏ, không sửa
    }
  }
  return out;
}

function varint(n) {
  var o = [];
  while (n > 127) { o.push((n & 0x7f) | 0x80); n = Math.floor(n / 128); }
  o.push(n & 0x7f);
  return new Uint8Array(o);
}

function encode(fields) {
  var parts = [];
  for (var i = 0; i < fields.length; i++) {
    var f = fields[i];
    parts.push(f.tag);
    if (f.wire === 2) parts.push(varint(f.val.length));
    parts.push(f.val);
  }
  return concat(parts);
}

/* ------------------------------- lõi sửa chữ ------------------------------- */

var FREE_B  = bytesOf(FREE);
var PREM_B  = bytesOf(PREM);
var GREEN_B = bytesOf(GREEN);

/* chuỗi màu dạng "#RRGGBB" (đúng 7 byte) */
function isHexColor(b) {
  if (b.length !== 7 || b[0] !== 0x23) return false;
  for (var i = 1; i < 7; i++) {
    var c = b[i] | 32;
    if (!((c >= 0x30 && c <= 0x39) || (c >= 0x61 && c <= 0x66))) return false;
  }
  return true;
}

function hexPair(b, i) {
  var s = latin1(b.slice(i, i + 2)).toLowerCase();
  return parseInt(s, 16);
}

/* xám trung tính: R = G = B và không phải trắng/đen */
function isGray(b) {
  var r = hexPair(b, 1), g = hexPair(b, 3), bl = hexPair(b, 5);
  if (isNaN(r) || isNaN(g) || isNaN(bl)) return false;
  if (r !== g || g !== bl) return false;
  return r >= 0x60 && r <= 0xef;
}

var hit = { text: 0, color: 0, fields: [] };

/* trả về mảng byte mới nếu có sửa, null nếu không đụng gì */
function fix(buf, depth, fno) {
  if (DOI_GREEN && isHexColor(buf) && (fno === 4 || (DOI_XAM && isGray(buf)))) {
    hit.color++;
    if (hit.fields.indexOf(String(fno)) === -1) hit.fields.push(String(fno));
    return GREEN_B;
  }
  if (eq(buf, FREE_B)) { hit.text++; return PREM_B; }

  if (isText(buf) && contains(buf, FREE_B)) {
    var r = replaceBytes(buf, FREE_B, PREM_B);
    if (r) { hit.text++; return r; }
  }

  if (depth > 8) return null;

  var fields = parseMsg(buf);
  if (!fields) return null;

  var changed = false;
  for (var i = 0; i < fields.length; i++) {
    var f = fields[i];
    if (f.wire !== 2 || f.val.length === 0) continue;
    var sub = fix(f.val, depth + 1, f.field);
    if (sub) { f.val = sub; changed = true; }
  }
  return changed ? encode(fields) : null;
}

/* -------------------------------- soi body --------------------------------- */

/* liệt kê chuỗi printable dài >= 6 (chỉ để báo cáo, không sửa gì) */
function printables(buf) {
  var out = [], cur = [];
  for (var i = 0; i <= buf.length; i++) {
    var c = i < buf.length ? buf[i] : 0;
    if (c >= 0x20 && c < 0x7f) { cur.push(c); continue; }
    if (cur.length >= 6) out.push(latin1(new Uint8Array(cur)));
    cur = [];
  }
  return out;
}

function hexList(buf) {
  var out = printables(buf), seen = [], uniq = [];
  for (var j = 0; j < out.length; j++) {
    if (!isHexColor(bytesOf(out[j]))) continue;
    var up = out[j].toLowerCase();
    if (seen.indexOf(up) !== -1) continue;
    seen.push(up);
    uniq.push(out[j]);
    if (uniq.length >= 3) break;
  }
  return uniq;
}

function urlList(buf) {
  var out = printables(buf), uniq = [];
  for (var i = 0; i < out.length; i++) {
    var s = out[i];
    if (s.indexOf("http") !== 0) continue;
    if (s.indexOf("cdn") === -1) continue;
    if (uniq.indexOf(s) !== -1) continue;
    uniq.push(s.length > 70 ? s.slice(0, 70) + "..." : s);
    if (uniq.length >= 2) break;
  }
  return uniq;
}

/* --------------------------------- notify ---------------------------------- */

function notify(msg) {
  try { if (typeof $notify === "function") $notify("Spotify label", msg); } catch (e) {}
  try { console.log("[spotify-label] " + msg); } catch (e) {}
}

/* báo 1 lần cho mỗi kiểu kết quả, đỡ rác màn hình */
function notifyOnce(msg) {
  try {
    if (typeof $persistentStore !== "undefined") {
      var last = $persistentStore.read("spx_label_last");
      if (last === msg) return;
      $persistentStore.write(msg, "spx_label_last");
    }
  } catch (e) {}
  notify(msg);
}

/* ----------------------------------- run ----------------------------------- */

function run() {
  var body = (typeof $response !== "undefined" && $response) ? $response.body : null;
  if (body === null || body === undefined) { $done({}); return; }

  var isStr = typeof body === "string";
  var buf = u8(body);
  if (buf.length === 0) { $done({}); return; }
  if (buf.length > 1 && buf[0] === 0x1f && buf[1] === 0x8b) {
    if (DEBUG) notifyOnce("body gzip — bỏ qua (" + buf.length + "B)");
    $done({});
    return;
  }

  var found = contains(buf, FREE_B);
  hit = { text: 0, color: 0, fields: [] };
  var res = null;
  try { res = fix(buf, 0); } catch (e) { res = null; }

  if (DEBUG) {
    var msg = "chạy OK · " + buf.length + "B · " + (found ? "CÓ" : "không") + " chuỗi";
    if (res) {
      msg += "\nsửa: chữ " + hit.text + " · màu " + hit.color;
      if (hit.fields.length) msg += " (field " + hit.fields.join(",") + ")";
    } else {
      msg += "\nkhông có gì để sửa";
    }
    if (hit.color === 0) {
      var hx = hexList(buf);
      msg += "\nmã màu trong body: " + (hx.length ? hx.join(",") : "không có");
    }
    var us = urlList(buf);
    if (us.length) msg += "\nlogo: " + us.join(" | ");
    notifyOnce(msg);
  }

  if (res) $done({ body: isStr ? latin1(res) : res });
  else $done({});
}

try { run(); } catch (e) { $done({}); }
