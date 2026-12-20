/*
 * Meitu quốc tế — VIP patch v6 (Shadowrocket: type=http-response)
 * Bundle com.meitu.mtxx — 12.26.5 (119736), iOS
 *
 * VÌ SAO v5 TRƯỢT:
 *   v5 đoán theo cấu trúc cũ (member_info + rights_comp.list[].valid) mà bản
 *   12.26.5 không còn gửi. Bản chạy được ngoài cộng đồng (chxm1023/mtxx.js,
 *   thấy qua zirawell/R-Store và Wizardp007/Scripts) không đoán trường nào cả:
 *   nó THAY NGUYÊN KHỐI dữ liệu VIP cho 12 endpoint đã biết, trong đó:
 *     - show_current : response.user.vip = {xiuxiu_vip:1, list:[{app_id:18,
 *                      icon:.../svip.png, status:1}]}   (đổi icon khỏi _try.png)
 *     - vip_show     : vip_type 101 (không phải 4), sub_type 3, is_expire 0,
 *                      expire_days -66666 (âm = số ngày còn lại)
 *     - new_sub_detail / vip_navigation / vip_info_by_group / info_by_entrance
 *     - api.posters.meitu.com/center/user_rights(.json|_consume.json)
 *
 * v6 = logic cộng đồng, viết lại cho Shadowrocket, có 3 khác biệt:
 *   1. MUTATE/GỘP thay vì ghi đè cả `data` -> giữ lại trường mới mà bản 12.26.5
 *      có thêm, không làm app parse lỗi vì thiếu khoá.
 *   2. Tắt auto-renew trong vip_sign_info (community không xoá -> app vẫn hiện
 *      "sẽ thu 279.000₫ ngày 27/12").
 *   3. Header x-vt-patch: vt-meitu-v6 (+ -nobody / -nonjson) để nhận biết script
 *      đã chạy; và một fallback `walk` cho endpoint lạ.
 */

const PATCH_TAG   = "vt-meitu-v7";
const VIP_TIME    = 4092599349;   // 2099-09-09 (community dùng đúng số này)
const VIP_TIME_MS = "4092599349000";
const DAYS_LEFT   = -66666;       // âm = số ngày còn lại
const TIER        = 101;          // vip_type bậc cao (KHÔNG phải 4)

/* Tuỳ chọn: bật bằng cách điền URL, script sẽ gửi 1 request để bạn thấy nó chạy.
   Ví dụ: "http://192.168.1.16:8080/probe/vt-meitu-v6"  (để trống = tắt) */
const PROBE_URL = "http://192.168.1.16:8080/probe/vt-meitu-v7";

const SVIP_ICON = "https://account.meitu.com/static/image/svip.png";
const VIP_ICON  = "https://xximg1.meitudata.com/6948531747980333892.png";

/* ---------- payload cộng đồng, nguyên văn giá trị ---------- */

function payloadVipShow() {
  return {
    id: "666666666666666666",
    id_str: "666666666666666666",
    valid_time: VIP_TIME,
    uid: 1666666666,
    sub_type: 3,
    expire_days: DAYS_LEFT,
    screen_name: "",
    avatar_url: "",
    in_valid_time: VIP_TIME,
    gid: 1234567890,
    s: 1,
    vip_type: TIER,
    platform: 2,
    sub_name: "包年",
    renew: 2,
    is_valid_user: 1,
    create_time: 1666666666,
    sub_biz_type: 1,
    is_expire: 0
  };
}

function payloadVipBody() { // hbp_vip / xx_vip đầy đủ
  return {
    id: "666666666666666666",
    id_str: "666666666666666666",
    valid_time: VIP_TIME,
    uid: 1666666666,
    sub_type: 3,
    sub_biz_type: 1,
    avatar_url: "",
    is_expire: 0,
    expire_days: DAYS_LEFT,
    gid: 1234567890,
    vip_type: TIER,
    platform: 2,
    sub_name: "包年",
    renew: 2,
    s: 0,
    is_valid_user: 1,
    create_time: 1666666666,
    screen_name: "",
    in_valid_time: VIP_TIME
  };
}

function payloadGroup() { // vip_info_by_group
  return {
    active_sub_type: 2,
    account_type: 1,
    sub_type_name: "续期",
    active_sub_order_id: "666666666666666666",
    trial_period_invalid_time: VIP_TIME_MS,
    current_order_invalid_time: VIP_TIME_MS,
    active_order_id: "666666666666666666",
    limit_type: 0,
    active_sub_type_name: "续期",
    use_vip: true,
    have_valid_contract: false,
    derive_type_name: "普通会员",
    derive_type: 1,
    in_trial_period: true,
    is_vip: true,
    membership: { id: "7", display_name: "", level: 2, level_name: "高级会员" },
    active_promotion_status_list: [2, 6],
    sub_type: 3,
    account_id: "1666666666",
    invalid_time: VIP_TIME_MS,
    valid_time: VIP_TIME_MS,
    active_product_id: "0",
    active_promotion_status: 2,
    show_renew_flag: false
  };
}

/* ---------- tiện ích ---------- */

function merge(target, src) {
  for (const k in src) target[k] = src[k];
  return target;
}

function asObj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }

/* ---------- các handler ---------- */

function hShowCurrent(obj) {
  const r = asObj(obj.response);
  const u = asObj(r.user);
  const vip = asObj(u.vip);
  const list = Array.isArray(vip.list) ? vip.list : [];
  let has18 = false;
  for (const it of list) {
    if (!it || typeof it !== "object") continue;
    it.status = 1;
    if (it.app_id === 18 || it.app_id === "18") { it.icon = SVIP_ICON; it.status = 1; has18 = true; }
    if ("is_try" in it) it.is_try = 0;
  }
  if (!has18) list.push({ app_id: 18, icon: SVIP_ICON, status: 1 });
  vip.xiuxiu_vip = 1;
  vip.list = list;
  u.vip = vip;
  r.user = u;
  obj.response = r;
}

function hPromptQuery(obj) {
  obj.data = merge(asObj(obj.data), {
    home_btn_prompt: "立即查看",
    if_transfer: 0,
    pay_interval: 3000,
    beautify_prompt: "",
    home_prompt: "会员有效期至2099/09/09",
    svip_bubble_text: "粉钻SVIP：有效期至2099/09/09\n粉钻VIP：有效期至2099/09/99",
    beautify_btn_prompt: "",
    request_time: 1666666666666
  });
}

function hVipShow(obj) {
  // Body thật của vip_show (12.26.5) nằm ngay ở gốc, KHÔNG có vỏ `data`.
  // Nếu là biến thể có vỏ `data` thì vá vào đó; còn lại vá thẳng gốc.
  const root = (obj.data && typeof obj.data === "object" && !Array.isArray(obj.data)
    && ("vip_type" in obj.data || "expire_days" in obj.data)) ? obj.data : obj;
  merge(root, payloadVipShow());
  // tắt lời nhắc tự động gia hạn (279.000₫ / 27-12) nếu bản này còn gửi
  const s = asObj(root.vip_sign_info);
  if (Object.keys(s).length) {
    s.show_auto_renew = 0;
    s.renew_status = 0;
    s.do_pop_up = false;
    s.sub_type = 3;
    s.next_withhold_date = "2099-09-09";
    s.next_withhold_amount = 0;
    root.vip_sign_info = s;
  }
  // xx_vip / hbp_vip ở gốc (nếu có) cũng theo bậc mới
  root.xx_vip = merge(asObj(root.xx_vip), payloadVipBody());
  root.hbp_vip = merge(asObj(root.hbp_vip), payloadVipBody());
  root.old_vip_type = 4;
  root.sub_type = 3;
  root.invalid_time = VIP_TIME;
  // quyền lợi theo phần tử
  const rc = asObj(root.rights_comp);
  const arr = Array.isArray(rc.list) ? rc.list : [];
  for (const it of arr) {
    if (it && typeof it === "object") {
      if ("valid" in it) it.valid = 1;
      if ("vip_valid" in it) it.vip_valid = 1;
      if ("svip_valid" in it) it.svip_valid = 1;
    }
  }
  if (Object.keys(rc).length) root.rights_comp = rc;
  for (const nk of ["vip_function_num", "new_material_num", "vip_power_num", "new_power_num", "welfare_center_num"]) {
    if (nk in root) root[nk] = 999999;
  }
  // Mốc 21/12: gói dùng thử đã đếm xong ("hết hạn sau 0 ngày").
  // free_trial_info PHẢI luôn được đè (kể cả khi server bỏ trống) để app thoát nhánh is_try.
  root.free_trial_info = { type: 0, free_days: 0, status: 0 };
  if ("is_try" in root) root.is_try = 0;
  root.is_valid_user = 1;
}

function hUserShow(obj) {
  const d = asObj(obj.data);
  d.vip_type = TIER;
  d.vip_icon = VIP_ICON;
  d.follower_count = 999000;
  d.fan_count = 999000;
  d.be_like_count = 999000;
  obj.data = d;
}

function hNewSubDetail(obj) {
  const d = asObj(obj.data);
  if (!Object.keys(d).length && ("vip_type" in obj || "expire_days" in obj)) {
    return hVipShow(obj); // biến thể không vỏ data
  }
  delete d.materials;
  delete d.prices;
  delete d.new_version_rotograms;
  d.vip_sign_info = {
    sub_type: 3,
    renew_status: 1,
    show_auto_renew: 1,
    next_withhold_amount: 16800,
    withhold_currency_symbol: "¥",
    next_withhold_date: "2099-09-09",
    pay_channel: "苹果支付",
    do_pop_up: false
  };
  d.vip_power_num = 999999;
  d.new_power_num = 999999;
  d.welfare_center_num = 999999;
  d.exchange_vip = 0;
  d.platform = 2;
  d.renew = 1;
  d.is_new_vipsub = 0;
  d.s = 1;
  d.expire_days = DAYS_LEFT;
  d.sub_type = 3;
  d.old_vip_type = 4;
  d.valid_time = VIP_TIME;
  d.invalid_time = VIP_TIME;
  d.is_expire = 0;
  d.rights_page_vip_btn_title = "立即解锁";
  d.rights_page_svip_btn_title = "立即解锁";
  d.hbp_vip = merge(asObj(d.hbp_vip), {
    sub_type: 3, valid_time: VIP_TIME, renew: 1, expire_days: DAYS_LEFT,
    is_expire: 0, in_valid_time: VIP_TIME, s: 0
  });
  d.sub_biz_type = 1;
  d.vip_type = TIER;
  d.xx_vip = merge(asObj(d.xx_vip), {
    sub_type: 3, valid_time: VIP_TIME, renew: 1, expire_days: DAYS_LEFT,
    is_expire: 0, in_valid_time: VIP_TIME, s: 0
  });
  obj.data = d;
}

function hVipNavigation(obj) {
  const d = asObj(obj.data);
  delete d.rights;
  delete d.navigation_card_list;
  delete d.config_list;
  delete d.pendant;
  d.vip_type = TIER;
  d.display_vip_time = 1;
  d.display_vip_type = 2;
  d.hbp_vip = merge(asObj(d.hbp_vip), payloadVipBody());
  d.xx_vip = merge(asObj(d.xx_vip), payloadVipBody());
  obj.data = d;
}

function hVipGroup(obj) {
  obj.data = merge(asObj(obj.data), payloadGroup());
}

function hCenterUserInfo(obj) {
  const d = asObj(obj.data);
  d.vip_end_time = VIP_TIME;
  d.is_vip = true;
  obj.data = d;
}

function hInfoByEntrance(obj) {
  const d = asObj(obj.data);
  d.vip_info = merge(asObj(d.vip_info), payloadGroup());
  d.account_type = 1;
  d.account_id = "1666666666";
  d.rights_info = [{
    show_tips: "抠图剩余张数：9999999 张 >",
    commodity_unit: "2",
    link_words: "9999999 张 >",
    commodity_id: "shejishi.cutout",
    commodity_count: 9999999
  }];
  obj.data = d;
}

function hHome(obj) {
  const d = asObj(obj.data);
  delete d.banner;
  obj.data = d;
}

function hRights(obj) {
  obj.data = merge(asObj(obj.data), { cutout: { num_left: 9999999 } });
}

function hRightsConsume(obj) {
  obj.data = merge(asObj(obj.data), { consume_result: true });
}

/* ---------- fallback cho endpoint lạ (giữ từ v5, đã thu gọn) ---------- */

const FILL = {
  is_member: 1, is_vip: 1, isvip: 1, is_vip_member: 1, vip_status: 1, xiuxiu_vip: 1,
  vip_type: TIER, is_expire: 0, expire_days: DAYS_LEFT, is_try: 0, is_trial: 0,
  expired_at: VIP_TIME, invalid_time: VIP_TIME, in_valid_time: VIP_TIME, status: 1
};

function walk(node, depth) {
  if (depth > 12 || !node || typeof node !== "object") return;
  if (Array.isArray(node)) { for (const it of node) walk(it, depth + 1); return; }
  for (const k in FILL) {
    if (Object.prototype.hasOwnProperty.call(node, k) && !(node[k] && typeof node[k] === "object")) {
      node[k] = typeof node[k] === "string" ? String(FILL[k]) : FILL[k];
    }
  }
  const rc = node.rights_comp;
  if (rc && typeof rc === "object") {
    const arrays = [rc.list, rc.benefits, rc.rights_comp].filter(Array.isArray);
    for (const arr of arrays) for (const it of arr) {
      if (it && typeof it === "object" && "valid" in it) it.valid = 1;
    }
  }
  for (const k in node) {
    const v = node[k];
    if (v && typeof v === "object") walk(v, depth + 1);
  }
}

/* ---------- bảng định tuyến ---------- */

const ROUTES = [
  ["/users/show_current.json", hShowCurrent],
  ["/vip/prompt/query.json", hPromptQuery],
  ["/vip/vip_show.json", hVipShow],
  ["/vip/new_sub_detail.json", hNewSubDetail],
  ["/vip/vip_navigation.json", hVipNavigation],
  ["/user/vip_info_by_group.json", hVipGroup],
  ["/center/user_info.json", hCenterUserInfo],
  ["/user/info_by_entrance.json", hInfoByEntrance],
  ["/home/home.json", hHome],
  ["/center/user_rights_consume.json", hRightsConsume],
  ["/center/user_rights.json", hRights],
  ["/user/show.json", hUserShow]
];

/* ---------- main ---------- */

(function main() {
  const srcHeaders = ($response && $response.headers) || {};
  const headers = {};
  for (const k in srcHeaders) headers[k] = srcHeaders[k];

  const url = ($request && $request.url) || "";

  const body = $response && $response.body;
  if (!body || typeof body !== "string") {
    headers["x-vt-patch"] = PATCH_TAG + "-nobody";
    return finish(headers, null, "nobody");
  }

  let obj;
  try {
    obj = JSON.parse(body);
  } catch (e) {
    headers["x-vt-patch"] = PATCH_TAG + "-nonjson";
    return finish(headers, null, "nonjson");
  }

  let hit = "generic";
  if (obj && typeof obj === "object") {
    let matched = false;
    for (const [needle, fn] of ROUTES) {
      if (url.indexOf(needle) !== -1) { fn(obj); matched = true; hit = needle; break; }
    }
    if (!matched) walk(obj, 0);

    // gỡ mã lỗi để app không hiện thông báo
    if (obj.meta && typeof obj.meta === "object" && typeof obj.meta.code === "number") {
      obj.meta.code = 0;
      if (obj.meta.msg === undefined) obj.meta.msg = "";
    }
    if (typeof obj.code === "number" && obj.code !== 0) obj.code = 0;
    if (typeof obj.ret === "number" && obj.ret !== 0) obj.ret = 0;
    if (typeof obj.error_code === "number" && obj.error_code !== 0) obj.error_code = 0;
    if (typeof obj.success === "boolean") obj.success = true;
  }

  for (const k in headers) {
    const lk = k.toLowerCase();
    if (lk === "content-length" || lk === "content-encoding") delete headers[k];
  }
  headers["x-vt-patch"] = PATCH_TAG;
  finish(headers, JSON.stringify(obj), hit);
})();

function finish(headers, body, route) {
  if (PROBE_URL) {
    try {
      if (typeof $httpClient !== "undefined" && $httpClient.get) {
        const tag = (route ? route : (headers["x-vt-patch"] || "unknown"));
        const u = ($request && $request.url) ? encodeURIComponent($request.url).slice(0, 180) : "";
        $httpClient.get({ url: PROBE_URL + "?tag=" + encodeURIComponent(tag) + "&u=" + u }, function () {});
      }
    } catch (e) { /* probe không được làm hỏng luồng chính */ }
  }
  if (body === null) return $done({ headers: headers });
  return $done({ headers: headers, body: body });
}
