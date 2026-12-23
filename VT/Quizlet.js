// ===== Quizlet VIP v5 — unlimited practice + ads-free =====
// Ghi đè entitlements Quizlet + chặn metering, chặn ads
const UNLIMITED_TS = 4102444800; // 2100-01-01

function findObj(o, key) {
  if (!o || typeof o !== 'object') return null;
  if (key in o) return o;
  for (const k in o) { const r = findObj(o[k], key); if (r) return r; }
  return null;
}
function deepUnlock(o) {
  if (Array.isArray(o)) { o.forEach(deepUnlock); return o; }
  if (!o || typeof o !== 'object') return o;
  for (const k of Object.keys(o)) {
    const lk = k.toLowerCase();
    if (/canusefeature|hasaccess|ispremium|unlocked|enabled|eligible/.test(lk)) o[k] = true;
    else if (/locked|paywalled|restricted|disabled/.test(lk)) o[k] = false;
    else if (/^remaining|remainingcount|usagecount|usesremaining|metered/.test(lk)) o[k] = 999999;
    else if (/limit|quota|maxcount/.test(lk) && typeof o[k] === 'number') o[k] = 999999;
    else if (/producttiertype|tier/.test(lk) && typeof o[k] === 'string') o[k] = 'plus_unlimited';
    else if (/expires|expiry/.test(lk) && typeof o[k] === 'number') o[k] = UNLIMITED_TS;
    else if (o[k] && typeof o[k] === 'object') deepUnlock(o[k]);
  }
  return o;
}

let body = $response.body;
try {
  let j = JSON.parse(body);
  deepUnlock(j);
  body = JSON.stringify(j);
} catch (e) {}
$done({ body });
