/*
 * quizlet_vip_fix.js - Shadowrocket Script (Quizlet Plus via Superwall)
 * Mẫu: wink_vip_fix.js / Locket "gold". Va RESPONSE, khong dung request body.
 * Endpoint:
 *  1. subscriptions-api.superwall.com - users/_ID_/entitlements : inject entitlement Plus
 *  2. api.quizlet.com/3.11/users/feature-eligibility            : feature eligible/unlocked
 *  3. api.quizlet.com/3.11/users/locked-status                  : unlocked
 *  4. api.quizlet.com/3.11/entitlements/v2/_ : active, expires xa
 * Host MITM: subscriptions-api.superwall.com, api.quizlet.com
 */

const PRODUCT_ID = 'com.quizlet.quizlet.plus.autorenewing.1year.trial7day';
const ENTITLEMENT_ID = 'quizlet_plus'; // Superwall thường dùng identifier trùng "plus"; đặt cả 2 biến thể
const EXPIRES = 4102444800; // 2100-01-01 UTC

function keepAlive() { setTimeout(() => {}, 100); }

function rewrite($done, patcher) {
  $done({ body: patcher() });
}

// ---------- 1) Superwall entitlements ----------
// Cấu trúc phổ biến: { response: { entitlements: { id: { id, product_identifier, starts_at, expires_at, ... } } }, request_at, ... }
// Hoặc: { entitlements: [...] }. Xử lý cả 2 biến thể.
function patchEntitlements(bodyText) {
  let j;
  try { j = JSON.parse(bodyText); } catch (e) { return bodyText; }

  function makeEnt(pid) {
    const now = Math.floor(Date.now() / 1000);
    return {
      id: pid,
      product_identifier: PRODUCT_ID,
      starts_at: now - 86400,
      expires_at: EXPIRES,
      active: true,
      is_sandbox: false,
      period_type: 'normal',
      store: 'app_store',
      refunded_at: null,
      will_renew: true,
      latest_purchase_at: now - 3600,
      first_purchase_at: now - 86400,
      unsubscribe_detected_at: null,
    };
  }

  function inject(obj) {
    if (!obj || typeof obj !== 'object') return;
    if (Array.isArray(obj.entitlements)) {
      const exists = obj.entitlements.find(e => e && e.product_identifier === PRODUCT_ID);
      if (!exists) obj.entitlements.push(makeEnt(ENTITLEMENT_ID));
      obj.entitlements.forEach(e => { if (e) { e.active = true; e.expires_at = EXPIRES; } });
    } else if (obj.entitlements && typeof obj.entitlements === 'object') {
      const map = obj.entitlements;
      if (map[PRODUCT_ID]) {
        Object.assign(map[PRODUCT_ID], makeEnt(PRODUCT_ID));
      } else {
        map[ENTITLEMENT_ID] = makeEnt(ENTITLEMENT_ID);
      }
      Object.values(map).forEach(e => { if (e && typeof e === 'object') { e.active = true; e.expires_at = e.expires_at ?? EXPIRES; } });
    }
    if (obj.response) inject(obj.response);
  }

  inject(j);
  return JSON.stringify(j);
}

// ---------- 2) feature-eligibility ----------
// Biến thể: { results: { smart_assist: { eligible: true, ... } } } hoặc mảng { featureName, eligible }
function patchFeatureEligibility(bodyText) {
  let j;
  try { j = JSON.parse(bodyText); } catch (e) { return bodyText; }

  function deepFix(obj) {
    if (Array.isArray(obj)) { obj.forEach(deepFix); return; }
    if (!obj || typeof obj !== 'object') return;
    // Đảo mọi khóa thể hiện trạng thái khóa
    const trueKeys = ['eligible', 'unlocked', 'enabled', 'access', 'allowed', 'has_access', 'is_eligible', 'is_unlocked', 'granted'];
    const falseKeys = ['locked', 'disabled', 'blocked', 'paywalled', 'restricted', 'requires_subscription'];
    for (const k of Object.keys(obj)) {
      const v = obj[k];
      if (typeof v === 'boolean') {
        if (trueKeys.includes(k)) obj[k] = true;
        else if (falseKeys.includes(k)) obj[k] = false;
      }
      // Giới hạn dùng thử kiểu số (số lượt còn lại) -> set lớn
      if (typeof v === 'number' && (k === 'remaining' || k === 'remaining_count' || k === 'uses_remaining')) obj[k] = 9999;
      if (v && typeof v === 'object') deepFix(v);
    }
    // Container theo dạng { results: { featureName: {...} } }
    for (const wrap of ['results', 'data', 'eligibility', 'features']) {
      if (obj[wrap] && typeof obj[wrap] === 'object') deepFix(obj[wrap]);
    }
  }

  deepFix(j);
  return JSON.stringify(j);
}

// ---------- 3) locked-status ----------
function patchLockedStatus(bodyText) {
  let j;
  try { j = JSON.parse(bodyText); } catch (e) { return bodyText; }

  function fix(obj) {
    if (Array.isArray(obj)) { obj.forEach(fix); return; }
    if (!obj || typeof obj !== 'object') return;
    for (const k of Object.keys(obj)) {
      const v = obj[k];
      if (typeof v === 'boolean' && (k.includes('locked') || k.includes('lock'))) obj[k] = false;
      if (typeof v === 'boolean' && (k.includes('unlock') || k.includes('available'))) obj[k] = true;
      if (typeof v === 'string' && v.toLowerCase() === 'locked') obj[k] = 'unlocked';
      if (v && typeof v === 'object') fix(v);
    }
    if (obj.status) obj.status = 'unlocked';
  }

  fix(j);
  return JSON.stringify(j);
}

// ---------- 4) entitlements/v2/* ----------
function patchV2(bodyText) {
  let j;
  try { j = JSON.parse(bodyText); } catch (e) { return bodyText; }

  function fix(obj) {
    if (Array.isArray(obj)) { obj.forEach(fix); return; }
    if (!obj || typeof obj !== 'object') return;
    for (const k of Object.keys(obj)) {
      const v = obj[k];
      if ((k === 'active' || k === 'is_active' || k === 'subscribed') && typeof v === 'boolean') obj[k] = true;
      if ((k === 'expires_at' || k === 'expiry' || k === 'expiration') && (typeof v === 'number' || typeof v === 'string')) obj[k] = EXPIRES;
      if (v && typeof v === 'object') fix(v);
    }
    if (obj.tier && typeof obj.tier === 'string') obj.tier = 'plus';
    if (obj.plan && typeof obj.plan === 'string' && obj.plan !== '') obj.plan = 'plus';
  }

  fix(j);
  return JSON.stringify(j);
}

// ---------- Router: Shadowrocket goi $done({body}) theo $request.url ----------
const url = $request.url || '';
let out = null;

if (/subscriptions-api\.superwall\.com.*\/entitlements/.test(url)) {
  out = patchEntitlements($response.body);
} else if (/api\.quizlet\.com\/3\.11\/users\/feature-eligibility/.test(url)) {
  out = patchFeatureEligibility($response.body);
} else if (/api\.quizlet\.com\/3\.11\/users\/locked-status/.test(url)) {
  out = patchLockedStatus($response.body);
} else if (/api\.quizlet\.com\/3\.11\/entitlements\/v2\//.test(url)) {
  out = patchV2($response.body);
}

$done({ body: out ?? $response.body });
