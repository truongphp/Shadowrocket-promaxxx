/*
 * Spotify — đổi nhãn "Spotify Free" -> "Spotify Premium"
 * Áp dụng: mọi response của Spotify (đặt pattern rộng hay hẹp đều chạy được)
 * Kiểu   : http-response, requires-body=1, binary-body-mode=true
 *
 * v2 — khác bản trước ở đúng một điểm:
 *   Bản trước chỉ soi field ở CẤP NGOÀI CÙNG. Nếu chuỗi "Spotify Free" nằm
 *   lồng trong một message con thì nó không thấy -> trả nguyên response,
 *   nhìn như script chạy mà thực ra không đổi gì.
 *   Bản này đi đệ quy: message con nào cũng soi, và chỉ đụng đúng nhánh có
 *   chứa chuỗi cần đổi. Độ dài được dựng lại cẩn thận ở từng tầng, nên
 *   không làm lệch length của message cha.
 *
 * An toàn: body không parse được là trả nguyên (không ghi đè mù).
 * Muốn thử script có chạy hay không: đặt TEST = true -> nhãn đổi thành
 * "=== SCRIPT CHAY ===" (thấy chữ đó = script chạy; vẫn "Spotify Free" =
 * script không chạy, lúc đó lỗi ở [Script]/MITM chứ không phải ở file này).
 */

var TEST        = false;
var FREE_LABEL  = "Spotify Free";
var PREM_LABEL  = "Spotify Premium";
var OLD_COLOR   = "#B3B3B3";
var NEW_COLOR   = "#1ED760";   // muốn giữ xám: DOI_MAU = false
var DOI_MAU     = true;

var TARGET = TEST ? FREE_LABEL : FREE_LABEL;
var REPL   = TEST ? "=== SCRIPT CHAY ===" : PREM_LABEL;

/* ---------------- tiện ích byte ---------------- */

function toBytes(v) {
  if (v === null || v === undefined) return null;
  if (typeof v === "string") {
    var s = new Uint8Array(v.length);
    for (var i = 0; i < v.length; i++) s[i] = v.charCodeAt(i) & 0xff;
    return s;
  }
  if (typeof v.length === "number" && typeof v !== "function") {
    var a = new Uint8Array(v.length);
    for (var j = 0; j < v.length; j++) a[j] = v[j] & 0xff;
    return a;
  }
  try { return new Uint8Array(v); } catch (e) {}
  if (v.buffer) {
    try { return new Uint8Array(v.buffer, v.byteOffset || 0, v.byteLength || 0); } catch (e2) {}
  }
  return null;
}

function utf8(s) {
  var out = [], i, c;
  for (i = 0; i < s.length; i++) {
    c = s.charCodeAt(i);
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0xd800 || c >= 0xe000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else { // surrogate pair
      var c2 = s.charCodeAt(++i);
      var cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
      out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
    }
  }
  return new Uint8Array(out);
}

function decodeUtf8(b) {
  var s = "", i = 0, n = b.length;
  while (i < n) {
    var c = b[i++];
    if (c < 0x80) { s += String.fromCharCode(c); }
    else if (c >= 0xc0 && c < 0xe0) {
      if (i >= n) return null;
      s += String.fromCharCode(((c & 0x1f) << 6) | (b[i++] & 0x3f));
    } else if (c >= 0xe0 && c < 0xf0) {
      if (i + 1 >= n) return null;
      s += String.fromCharCode(((c & 0x0f) << 12) | ((b[i] & 0x3f) << 6) | (b[i + 1] & 0x3f));
      i += 2;
    } else if (c >= 0xf0) {
      if (i + 2 >= n) return null;
      var cp = ((c & 0x07) << 18) | ((b[i] & 0x3f) << 12) | ((b[i + 1] & 0x3f) << 6) | (b[i + 2] & 0x3f);
      cp -= 0x10000;
      s += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff));
      i += 3;
    } else return null;
  }
  return s;
}

/* tìm dãy byte con (đủ nhanh cho body vài chục KB) */
function indexOfBytes(hay, needle, from) {
  var n = hay.length, m = needle.length, i, j;
  if (m === 0) return from || 0;
  for (i = from || 0; i <= n - m; i++) {
    for (j = 0; j < m; j++) if (hay[i + j] !== needle[j]) break;
    if (j === m) return i;
  }
  return -1;
}

/* ---------------- varint ---------------- */

function readVarint(b, pos) {
  var v = 0, shift = 0, byte, count = 0;
  do {
    if (pos >= b.length || count++ > 9) return null;
    byte = b[pos++];
    v += (byte & 0x7f) * Math.pow(2, shift);
    shift += 7;
  } while (byte & 0x80);
  return { value: v, pos: pos };
}

function writeVarint(n, out) {
  if (n < 0) return false;
  while (n > 127) {
    out.push((n & 0x7f) | 0x80);
    n = Math.floor(n / 128);
  }
  out.push(n);
  return true;
}

/* ---------------- lõi: sửa đệ quy ---------------- */

var TARGET_B = utf8(TARGET);
var REPL_B   = utf8(REPL);
var OLD_C_B  = utf8(OLD_COLOR);
var NEW_C_B  = utf8(NEW_COLOR);

/* Trả về mảng byte mới. Chỉ đi vào / dựng lại những nhánh thật sự chứa chuỗi
   cần đổi; nhánh khác copy nguyên xi từng byte. */
function fix(buf, depth) {
  if (depth > 12) return null;

  var out = [], pos = 0, changed = false;

  while (pos < buf.length) {
    var key = readVarint(buf, pos);
    if (!key) return null;
    var keyPos = pos;
    pos = key.pos;

    var field = Math.floor(key.value / 8), wire = key.value & 7;

    if (wire === 0) {                       // varint
      var v = readVarint(buf, pos);
      if (!v) return null;
      for (var q = keyPos; q < v.pos; q++) out.push(buf[q]);
      pos = v.pos;
    } else if (wire === 1) {                // 64-bit
      if (pos + 8 > buf.length) return null;
      for (var r = keyPos; r < pos + 8; r++) out.push(buf[r]);
      pos += 8;
    } else if (wire === 5) {                // 32-bit
      if (pos + 4 > buf.length) return null;
      for (var s = keyPos; s < pos + 4; s++) out.push(buf[s]);
      pos += 4;
    } else if (wire === 2) {                // length-delimited
      var len = readVarint(buf, pos);
      if (!len) return null;
      var start = len.pos, end = start + len.value;
      if (end > buf.length) return null;
      var sub = buf.subarray ? buf.subarray(start, end) : buf.slice(start, end);

      var repl = null;

      /* 1) có đúng chuỗi cần đổi trong nhánh này? */
      if (indexOfBytes(sub, TARGET_B, 0) >= 0) {
        var text = decodeUtf8(sub);
        if (text !== null && text.indexOf(TARGET) >= 0) {
          repl = utf8(text.split(TARGET).join(REPL));
        } else {
          repl = fix(sub, depth + 1);        // chuỗi nằm sâu hơn
        }
      }

      /* 2) đổi màu (chỉ khi bật) */
      if (repl === null && DOI_MAU && indexOfBytes(sub, OLD_C_B, 0) >= 0) {
        var t2 = decodeUtf8(sub);
        if (t2 !== null && t2.indexOf(OLD_COLOR) >= 0) {
          repl = utf8(t2.split(OLD_COLOR).join(NEW_COLOR));
        }
      }

      if (repl !== null) {
        changed = true;
        writeVarint(key.value, out);         // key giữ nguyên
        writeVarint(repl.length, out);       // length mới
        for (var k = 0; k < repl.length; k++) out.push(repl[k]);
      } else {
        for (var p = keyPos; p < end; p++) out.push(buf[p]);
      }
      pos = end;
    } else {
      return null;                           // wire type lạ -> bỏ tay
    }
  }

  return changed ? new Uint8Array(out) : null;
}

/* ---------------- chạy ---------------- */

function run() {
  var body = $response && $response.body;
  var bytes = toBytes(body);
  if (!bytes || bytes.length === 0) { $done({}); return; }

  var res;
  try {
    res = fix(bytes, 0);
  } catch (e) {
    res = null;
  }

  if (!res || res.length === 0) { $done({}); return; }
  $done({ body: res });
}

try {
  run();
} catch (e) {
  $done({});
}
