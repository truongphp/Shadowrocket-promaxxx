/* ============================================================
   vantruong-meitu-probe.js  ·  Văn Trường
   Việc : CHỈ ĐỌC — không sửa gì. Bật lên để xem app Meitu
          gọi API nào và trả field gì thật trên máy anh.
   Dùng : chỉ khi module chính không ăn, để biết phải sửa field nào.
   ============================================================ */
'use strict';

var body = (typeof $response !== 'undefined' && $response && $response.body) ? $response.body : '';
var url = (typeof $request !== 'undefined' && $request && $request.url) ? $request.url : '(no url)';
var short = url.replace(/^https?:\/\//, '');

var shown = body.length > 700 ? body.slice(0, 700) + ' …[' + body.length + ' bytes]' : body;

if (typeof $notification !== 'undefined' && $notification && $notification.post) {
  $notification.post('Meitu probe · ' + short.slice(0, 40), short.slice(0, 90), shown);
} else if (typeof console !== 'undefined' && console.log) {
  console.log('[VT-Meitu-probe] ' + url + ' => ' + shown);
}

$done({});
