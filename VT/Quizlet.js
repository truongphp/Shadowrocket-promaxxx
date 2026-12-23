// Quizlet VIP Fix v4 — docs: JWT payload rewrite (keep signature), subscriptions inject
// Hosts: subscriptions-api.superwall.com, *.superwall.me, api.quizlet.com

const FAR_MS = 4102444800000; // 2100-01-01

function b64url(s) { return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
function b64urlDecode(s) {
  s = s.replace(/-/g,'+').replace(/_/g,'/');
  while (s.length % 4) s += '=';
  return atob(s);
}

function patchJwt(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return token;
    const payload = JSON.parse(b64urlDecode(parts[1]));
    let changed = false;
    if (Array.isArray(payload.entitlements)) {
      payload.entitlements.forEach(e => {
        if (e.expiresAt !== undefined && e.expiresAt < FAR_MS/1000) { e.expiresAt = FAR_MS/1000; changed = true; }
        if ('state' in e) { e.state = null; }
      });
      if (!payload.entitlements.length) {
        payload.entitlements.push({ identifier: 'plus_unlimited', expiresAt: FAR_MS/1000, productId: null, store: 'APP_STORE', state: null });
        changed = true;
      }
    }
    if (payload.exp && payload.exp < FAR_MS/1000) { payload.exp = FAR_MS/1000; changed = true; }
    if (!changed) return token;
    // keep header + original signature; SDK may skip ES256 verification
    return parts[0] + '.' + b64url(JSON.stringify(payload)) + '.' + parts[2];
  } catch (e) { return token; }
}

function fakeSubscription() {
  return {
    id: 'f6a1d34c-0000-4b1e-9c2e-deadbeef0001',
    productId: 'com.quizlet.quizlet.plus.autorenewable.1year',
    purchaseDate: new Date(Date.now() - 30*86400000).toISOString(),
    originalPurchaseDate: new Date(Date.now() - 30*86400000).toISOString(),
    expiresAt: new Date(FAR_MS).toISOString(),
    isSandbox: false,
    refundIssuedAt: null,
    isActive: true,
    store: 'APP_STORE',
    willRenew: true,
    periodType: 'NORMAL',
    ownershipType: 'PURCHASED',
    managementURL: 'https://apps.apple.com/account/subscriptions',
    billingIssuesDetectedAt: null,
    autoRenewStatus: 1
  };
}

function deepUnlock(obj) {
  if (Array.isArray(obj)) { obj.forEach(deepUnlock); return obj; }
  if (obj && typeof obj === 'object') {
    for (const k of Object.keys(obj)) {
      const v = obj[k];
      if (/^(canUseFeature|eligible|unlocked|enabled|hasAccess|isPremium|active|isActive|willRenew|unlockedByDefault)$/.test(k) && typeof v === 'boolean') obj[k] = true;
      else if (/^(locked|paywalled|restricted|disabled)$/.test(k) && typeof v === 'boolean') obj[k] = false;
      else if (/^tier$/i.test(k) && typeof v === 'string') obj[k] = 'plus_unlimited';
      else if (/^productTierType$/.test(k) && typeof v === 'string') obj[k] = 'plus_unlimited';
      else deepUnlock(v);
    }
  }
  return obj;
}

function patchSuperwall(body) {
  let d;
  try { d = JSON.parse(body); } catch (e) { return body; }

  // top-level entitlements array/map
  if (Array.isArray(d.entitlements)) {
    d.entitlements.forEach(e => {
      if (typeof e === 'object') {
        if ('isActive' in e) e.isActive = true;
        if ('willRenew' in e) e.willRenew = true;
        if ('expiresAt' in e && typeof e.expiresAt === 'number' && e.expiresAt < FAR_MS) e.expiresAt = FAR_MS;
        if ('isLifetime' in e) e.isLifetime = false;
      }
    });
  } else if (d.entitlements && typeof d.entitlements === 'object') {
    Object.keys(d.entitlements).forEach(k => { d.entitlements[k] = Object.assign({}, d.entitlements[k], { isActive: true, willRenew: true }); });
  }

  // customerInfo
  if (d.customerInfo && typeof d.customerInfo === 'object') {
    const ci = d.customerInfo;
    if (Array.isArray(ci.subscriptions)) {
      if (!ci.subscriptions.length) ci.subscriptions.push(fakeSubscription());
      else ci.subscriptions.forEach(s => { s.isActive = true; s.willRenew = true; s.expiresAt = new Date(FAR_MS).toISOString(); s.isSandbox = false; });
    }
    if (Array.isArray(ci.entitlements)) {
      ci.entitlements.forEach(e => {
        e.isActive = true;
        if ('expiresAt' in e) e.expiresAt = FAR_MS;
        if ('willRenew' in e) e.willRenew = true;
      });
    }
    ci.activeSubscriptions = ci.subscriptions.map(s => s.productId);
  }

  if (typeof d.entitlementsToken === 'string' && d.entitlementsToken) d.entitlementsToken = patchJwt(d.entitlementsToken);

  return JSON.stringify(deepUnlock(d));
}

function patchQuizlet(body) {
  let d;
  try { d = JSON.parse(body); } catch (e) { return body; }
  if (Array.isArray(d.responses)) {
    d.responses.forEach(r => {
      if (r.models && typeof r.models === 'object') {
        Object.keys(r.models).forEach(mk => {
          const arr = r.models[mk];
          if (Array.isArray(arr)) arr.forEach(m => {
            if (m && typeof m === 'object') {
              if ('canUseFeature' in m) m.canUseFeature = true;
              if ('productTierType' in m) m.productTierType = 'plus_unlimited';
              if ('overrideReason' in m) m.overrideReason = null;
              if ('meteringMeta' in m) m.meteringMeta = null;
            }
          });
        });
      }
    });
  }
  return JSON.stringify(d);
}

const url = $request.url;
let body = $response.body || '';

if (url.indexOf('api.quizlet.com') !== -1) {
  body = patchQuizlet(body);
} else if (url.indexOf('superwall') !== -1) {
  if (url.indexOf('events') !== -1 || url.indexOf('paywall') !== -1 || url.indexOf('.html') !== -1) {
    body = '{}';
  } else {
    body = patchSuperwall(body);
  }
}

$done({ body: body });
