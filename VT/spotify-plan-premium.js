/*
 * Spotify — CHỈ đổi chữ hiển thị "Spotify Free" -> "Spotify Premium"
 * Không đụng gì khác. Body không phải protobuf/text hợp lệ -> trả nguyên xi, không sửa.
 *
 * DEBUG = true  : hiện thông báo để biết script có chạy + có thấy chuỗi hay không
 * DEBUG = false : im lặng
 */

var DEBUG = true;
var FREE  = "Spotify Free";
var PREM  = "Spotify Premium";   // muốn ngắn hơn: đổi thành "Premium"

/* Màu chip "Gói của bạn": server trả hex "#xxxxxx" trong body.
   Free -> xám (#B3B3B3...), Premium -> xanh (#1ED760).
   DOI_GREEN = true  : ép luôn về xanh
   DOI_GREEN = false : để nguyên màu server trả (free = xám) */
var DOI_GREEN = true;
var GREEN     = "#1ED760";

/* ---------------------------------- bytes ---------------------------------- */

function u8(v) {
  if (v instanceof Uint8Array) return v;
  if (typeof v === "string") {
    var o = new Uint8Array(v.length);
    for (var i = 0; i < v.length; i++) o[i] = v.charCodeAt(i) & 255;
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

/* trả về mảng byte mới nếu có sửa, null nếu không đụng gì */
function fix(buf, depth, fno) {
  if (DOI_GREEN && (fno === 4 || fno === undefined) && isHexColor(buf)) return GREEN_B;
  if (eq(buf, FREE_B)) return PREM_B;

  if (isText(buf) && contains(buf, FREE_B)) {
    var r = replaceBytes(buf, FREE_B, PREM_B);
    if (r) return r;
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

/* --------------------------------- notify ---------------------------------- */

function notify(msg) {
  try { if (typeof $notify === "function") $notify("Spotify label", msg); } catch (e) {}
  try { console.log("[spotify-label] " + msg); } catch (e) {}
}

function sampleStrings(buf) {
  var seen = [], cur = [], out = [];
  for (var i = 0; i <= buf.length; i++) {
    var c = i < buf.length ? buf[i] : 0;
    var printable = c >= 0x20 && c < 0x7f;
    if (printable) { cur.push(c); continue; }
    if (cur.length >= 4) {
      var s = latin1(new Uint8Array(cur));
      var low = s.toLowerCase();
      if ((low.indexOf("spotif") !== -1 || low.indexOf("free") !== -1 || low.indexOf("prem") !== -1) && seen.indexOf(s) === -1) {
        seen.push(s);
        out.push(s);
        if (out.length >= 4) break;
      }
    }
    cur = [];
  }
  return out.join(" | ").slice(0, 180);
}

/* ----------------------------------- run ----------------------------------- */

function run() {
  var body = (typeof $response !== "undefined" && $response) ? $response.body : null;
  if (body === null || body === undefined) { $done({}); return; }

  var isStr = typeof body === "string";
  var buf = u8(body);
  if (buf.length === 0) { $done({}); return; }
  if (buf.length > 1 && buf[0] === 0x1f && buf[1] === 0x8b) {
    if (DEBUG) notify("body gzip — bỏ qua (" + buf.length + "B)");
    $done({});
    return;
  }

  var found = contains(buf, FREE_B);
  var res = null;
  try { res = fix(buf, 0); } catch (e) { res = null; }

  if (DEBUG) {
    var msg = "chạy OK · " + buf.length + "B · " + (found ? "CÓ" : "không") + " thấy chuỗi";
    if (!found) { var s = sampleStrings(buf); if (s) msg += "\n" + s; }
    notify(msg);
  }

  if (res) $done({ body: isStr ? latin1(res) : res });
  else $done({});
}

try { run(); } catch (e) { $done({}); }
