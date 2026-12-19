/* ============================================================
   vantruong-meitu-probe.js  ·  Văn Trường  (v2)
   Việc : CHỈ ĐỌC — không sửa gì cả.
   Bật lên 1 lần khi module chính không ăn, để biết:
     - app có gọi host này không
     - server trả field gì thật
     - body là JSON thường hay bị mã hoá / nhị phân
   ============================================================ */
'use strict';

var url = (typeof $request !== 'undefined' && $request && $request.url) ? $request.url : '(khong co url)';
var st = (typeof $response !== 'undefined' && $response && $response.status) ? $response.status : '?';
var body = (typeof $response !== 'undefined' && $response && $response.body) ? String($response.body) : '';

var kind, shown;
if (!body) {
  kind = 'BODY RONG';
  shown = '(server tra ve khong co body)';
} else if (body.charAt(0) === '{' || body.charAt(0) === '[') {
  kind = 'JSON ' + body.length + 'B';
  shown = body.length > 600 ? body.slice(0, 600) + ' ...' : body;
} else {
  kind = 'KHONG PHAI JSON ' + body.length + 'B (co the bi ma hoa)';
  shown = body.slice(0, 200);
}

var title = 'PROBE ' + st + ' · ' + kind;
var sub = url.replace(/^https?:\/\//, '').slice(0, 90);

if (typeof $notification !== 'undefined' && $notification && $notification.post) {
  $notification.post(title.slice(0, 60), sub, shown);
}
if (typeof console !== 'undefined' && console.log) {
  console.log('[VT-Meitu-probe] ' + st + ' ' + url + ' => ' + shown);
}

$done({});
