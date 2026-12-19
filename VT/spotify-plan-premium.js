/*
 * Spotify — đổi nhãn "Spotify Free" -> "Spotify Premium" (+ màu xám -> xanh)
 * Endpoint : pam-view-service/v1/GetPremiumPlanRow
 * Kiểu     : http-response, binary-body-mode = true
 *
 * Body protobuf (như ảnh anh chụp):
 *   3: "Spotify Free"
 *   4: "#B3B3B3"
 *   12 { 1: "Xem các gói có sẵn" }
 *   16: 1
 *   18: "Spotify Free"
 *
 * Cách làm: parse các field ở cấp ngoài cùng, chỉ thay payload của field nào
 * đúng bằng chuỗi cần đổi, rồi dựng lại message với độ dài mới.
 * Field khác giữ nguyên từng byte. Không parse được / không thấy nhãn
 * -> trả nguyên response (pass-through), không bao giờ ghi đè mù.
 */

var FREE_LABEL = "Spotify Free";
var PREM_LABEL = "Spotify Premium";
var OLD_COLOR  = "#B3B3B3";
var NEW_COLOR  = "#1ED760";   // muốn giữ màu xám cũ: đặt DOI_MAU = false
var DOI_MAU    = true;

/* ---------- nhận body từ engine ---------- */
/* Nhận theo hình dạng, không dùng instanceof: engine có thể tạo object ở realm
   khác, khi đó instanceof trượt và script sẽ im lặng không làm gì. */
function toBytes(v) {
  if (v === null || typeof v === "undefined") return null;

  if (typeof v === "string") {                  // body dạng chuỗi byte (latin1)
    var s = new Uint8Array(v.length);
    for (var i = 0; i < v.length; i++) s[i] = v.charCodeAt(i) & 0xff;
    return s;
  }
  if (typeof v.length === "number") {           // Uint8Array / Buffer
    var a = new Uint8Array(v.length);
    for (var j = 0; j < v.length; j++) a[j] = v[j] & 0xff;
    return a;
  }
  try { return new Uint8Array(v); } catch (e) {}    // ArrayBuffer
  if (v.buffer) {                                   // DataView / typed array khác
    try { return new Uint8Array(v.buffer, v.byteOffset || 0, v.byteLength || 0); } catch (e) {}
  }
  return null;
}

function ascii(s) {
  var a = new Uint8Array(s.length);
  for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 0xff;
  return a;
}

function eq(buf, at, pat) {
  if (at + pat.length > buf.length) return false;
  for (var i = 0; i < pat.length; i++) if (buf[at + i] !== pat[i]) return false;
  return true;
}

/* ---------- protobuf: đọc / ghi varint ---------- */
function readVarint(buf, pos) {
  var val = 0, shift = 0, b;
  do {
    if (pos >= buf.length) throw new Error("varint cut");
    b = buf[pos++];
    val += (b & 0x7f) * Math.pow(2, shift);       // * pow để không tràn 32 bit
    shift += 7;
  } while (b & 0x80);
  return { value: val, pos: pos };
}

function writeVarint(n) {
  var out = [];
  while (n > 127) { out.push((n & 0x7f) | 0x80); n = Math.floor(n / 128); }
  out.push(n);
  return new Uint8Array(out);
}

function concat(parts) {
  var len = 0, i;
  for (i = 0; i < parts.length; i++) len += parts[i].length;
  var out = new Uint8Array(len), off = 0;
  for (i = 0; i < parts.length; i++) { out.set(parts[i], off); off += parts[i].length; }
  return out;
}

/* ---------- parse các field cấp ngoài cùng ---------- */
function parseTop(buf) {
  var fields = [], pos = 0;
  while (pos < buf.length) {
    var start = pos;
    var key = readVarint(buf, pos); pos = key.pos;
    var no = Math.floor(key.value / 8), wt = key.value & 7;

    if (wt === 0) {
      var v = readVarint(buf, pos); pos = v.pos;
    } else if (wt === 2) {
      var l = readVarint(buf, pos); pos = l.pos;
      var end = pos + l.value;
      if (end > buf.length) throw new Error("length overflow");
      pos = end;
    } else if (wt === 1) {
      pos += 8;
    } else if (wt === 5) {
      pos += 4;
    } else {
      throw new Error("wire type " + wt + " (nhóm cũ)");
    }
    if (pos > buf.length) throw new Error("field cut");
    fields.push({ no: no, wt: wt, raw: buf.subarray(start, pos) });
  }
  return fields;
}

/* payload của field wire-type 2 (không tính key + length) */
function payloadOf(f) {
  var key = readVarint(f.raw, 0);
  var l = readVarint(f.raw, key.pos);
  return f.raw.subarray(l.pos);
}

/* thay payload nếu nó đúng bằng "from" */
function repack(f, from, to) {
  if (f.wt !== 2) return null;
  var p = payloadOf(f);
  if (p.length !== from.length || !eq(p, 0, from)) return null;
  return concat([writeVarint(f.no * 8 + 2), writeVarint(to.length), to]);
}

function patch(buf) {
  var fields = parseTop(buf);
  var labelHits = 0, colorHits = 0, out = [];

  var free = ascii(FREE_LABEL), prem = ascii(PREM_LABEL);
  var oldC = ascii(OLD_COLOR), newC = ascii(NEW_COLOR);

  for (var i = 0; i < fields.length; i++) {
    var f = fields[i];
    var nl = repack(f, free, prem);
    if (nl) { out.push(nl); labelHits++; continue; }

    if (DOI_MAU) {
      var nc = repack(f, oldC, newC);
      if (nc) { out.push(nc); colorHits++; continue; }
    }
    out.push(f.raw);
  }
  return { body: labelHits ? concat(out) : null, labels: labelHits, colors: colorHits };
}

function run() {
  var raw;
  if (typeof $response !== "undefined" && $response) {
    raw = (typeof $response.bodyBytes !== "undefined" && $response.bodyBytes)
      ? $response.bodyBytes
      : $response.body;
  }
  var bytes = toBytes(raw);

  if (!bytes || bytes.length === 0) {
    console.log("[spotify-label] body rỗng/không đọc được -> để nguyên");
    $done({});
    return;
  }

  var r;
  try {
    r = patch(bytes);
  } catch (e) {
    console.log("[spotify-label] không parse được body (" + e + ") -> để nguyên");
    $done({});
    return;
  }

  if (!r.body) {
    console.log("[spotify-label] không có field nào là \"" + FREE_LABEL + "\" -> để nguyên");
    $done({});
    return;
  }

  console.log("[spotify-label] đã đổi " + r.labels + " nhãn" + (r.colors ? " + " + r.colors + " màu" : ""));
  $done({ body: r.body });
}

try { run(); } catch (e) {
  console.log("[spotify-label] lỗi, để nguyên response: " + e);
  $done({});
}
