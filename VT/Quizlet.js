/*
 * quizlet_vip_fix.js v2 (23/12/2026)
 * Quizlet Plus via Superwall — bản mạnh.
 * Log thật xác nhận: server Quizlet đã trả canUseFeature:true / plus_unlimited.
 * App vẫn khóa vì Superwall SDK tự render paywall client-side.
 * Chiến lược:
 *  1) Siết entitlements Superwall: mọi entitlement → plus_unlimited, isActive, expires xa.
 *  2) feature-eligibility / locked-status: đảo mọi flag khóa.
 *  3) entitlements/v2 (api.quizlet.com): ép canUseFeature:true, tier plus_unlimited, xoá metering.
 *  4) Paywall HTML/preview Superwall: trả body rỗng → SDK không render paywall.
 */
const VIP_ID = 'plus_unlimited';
const FAR_MS = 4102444800000; // 2100-01-01

function farIso() { return new Date(FAR_MS).toISOString(); }

function fakeEntitlement(productId) {
  return {
    store: 'APP_STORE', type: 'SERVICE_LEVEL',
    identifier: VIP_ID, productIds: productId ? [productId] : [],
    isActive: true, willRenew: true, isLifetime: false,
    expiresAt: Math.floor(FAR_MS / 1000), expires_date: FAR_MS,
    purchaseDate: Date.now() - 86400000,
  };
}

function deepUnlock(obj, depth) {
  if (!obj || typeof obj !== 'object' || depth > 12) return obj;
  if (Array.isArray(obj)) { obj.forEach(v => deepUnlock(v, depth + 1)); return obj; }
  for (const k of Object.keys(obj)) {
    const lk = k.toLowerCase();
    const v = obj[k];
    if (lk === 'canusefeature' || lk === 'unlocked' || lk === 'eligible' ||
        lk === 'isactive' || lk === 'willrenew' || lk === 'enabled' ||
        lk === 'iseligible' || lk === 'isunlocked') obj[k] = true;
    if (lk === 'locked' || lk === 'paywalled' || lk === 'islocked' ||
        lk === 'ispaywalled' || lk === 'ineligible') obj[k] = false;
    if (lk === 'meteringmeta' || lk === 'overrideReason') obj[k] = null;
    if (lk === 'producttiertype') obj[k] = VIP_ID;
    if (lk === 'identifier' && typeof v === 'string' && v.indexOf('plus') !== -1) obj[k] = VIP_ID;
    if ((lk === 'expiresat' || lk === 'expirationdate' || lk === 'expires_date')) {
      obj[k] = (typeof v === 'string' && v.indexOf('T') !== -1) ? farIso() : Math.floor(FAR_MS / 1000);
    }
    if (v && typeof v === 'object') deepUnlock(v, depth + 1);
  }
  return obj;
}

function patchEntitlementsBody(body) {
  let j;
  try { j = JSON.parse(body); } catch (e) { return body; }
  // Superwall: { entitlements: [...] } hoặc { subscription: { entitlements: {...} } } — xử lý cả hai
  if (Array.isArray(j.entitlements)) {
    j.entitlements = [fakeEntitlement('com.quizlet.quizlet.plus.autorenewable.1year')];
  } else if (j.entitlements && typeof j.entitlements === 'object') {
    Object.keys(j.entitlements).forEach(k => { j.entitlements[k] = fakeEntitlement(k); });
  }
  if (j.subscription) {
    if (j.subscription.entitlements) {
      Object.keys(j.subscription.entitlements).forEach(k => {
        j.subscription.entitlements[k] = Object.assign({}, j.subscription.entitlements[k], fakeEntitlement(k));
      });
    }
    j.subscription.isActive = true;
    j.subscription.willRenew = true;
    if ('expiresAt' in j.subscription || 'expirationDate' in j.subscription) j.subscription.expiresAt = Math.floor(FAR_MS / 1000);
    if (j.subscription.subscriptions) j.subscription.subscriptions.forEach(s => { s.isActive = true; s.willRenew = true; s.expirationDate = Math.floor(FAR_MS / 1000); });
  }
  if (j.customerInfo) deepUnlock(j.customerInfo, 0);
  deepUnlock(j, 0);
  return JSON.stringify(j);
}

function patchQuizletEntitlements(body) {
  let j;
  try { j = JSON.parse(body); } catch (e) { return body; }
  (j.responses || []).forEach(r => {
    const m = r.models || {};
    (m.entitlementData || []).forEach(d => {
      d.canUseFeature = true;
      d.meteringMeta = null;
      d.overrideReason = null;
      if ('productTierType' in d) d.productTierType = VIP_ID;
      if ('premiumFeatureIdentifier' in d) d.premiumFeatureIdentifier = d.premiumFeatureIdentifier;
    });
  });
  return JSON.stringify(j);
}

function patchEventsAssignments(body) {
  // Không chặn events (analytics) nhưng neutralize paywall assignment nếu có
  let j;
  try { j = JSON.parse(body); } catch (e) { return body; }
  if (j.assignments && Array.isArray(j.assignments)) j.assignments = [];
  return JSON.stringify(j);
}

let url = $request.url;
let body = $response.body || '';
let headers = { 'Content-Type': 'application/json' };

if (url.indexOf('subscriptions-api.superwall.com') !== -1 || url.indexOf('.superwall.me') !== -1) {
  if (url.indexOf('entitlements') !== -1) {
    body = patchEntitlementsBody(body);
  } else if (url.indexOf('feature-eligibility') !== -1 || url.indexOf('locked-status') !== -1 ||
             url.indexOf('confirm_assignments') !== -1 || url.indexOf('/enrich') !== -1) {
    let j; try { j = JSON.parse(body); } catch (e) { j = null; }
    if (j) { deepUnlock(j, 0); body = JSON.stringify(j); }
  } else if (url.indexOf('.html') !== -1 || url.indexOf('paywall') !== -1) {
    // Paywall webview/preview: trả rỗng để không render
    body = '{}';
    headers = { 'Content-Type': 'text/html' };
  } else if (url.indexOf('/events') !== -1) {
    body = patchEventsAssignments(body);
  }
} else if (url.indexOf('api.quizlet.com') !== -1 && url.indexOf('/entitlements/') !== -1) {
  body = patchQuizletEntitlements(body);
}

$done({ body: body, headers: headers });
