/* sw.js - Phiên bản 1.0.8 (EncyAuth) */
const APP_VERSION = '1.0.8';
const CACHE_STATIC = `static-encyauth-${APP_VERSION}`;
const BASE = '/';
const VERSION_FILE = BASE + 'version.json';

const LOCALE_ASSETS = [
  BASE + 'locales/languages.json',
  BASE + 'locales/en.json',
  BASE + 'locales/ja.json',
  BASE + 'locales/th.json',
  BASE + 'locales/ko.json',
  BASE + 'locales/fr.json',
  BASE + 'locales/da.json',
  BASE + 'locales/zh.json',
  BASE + 'locales/km.json',
  BASE + 'locales/lo.json',
  BASE + 'locales/hi.json',
  BASE + 'locales/ru.json'
];

const CRITICAL_ASSETS = [
  // TÀI NGUYÊN CỐT LÕI CỦA ỨNG DỤNG
  BASE + 'index.html',
  BASE + 'manifest.json',
  BASE + 'version.json',
  BASE + 'libs/tailwind.min.css',
  BASE + 'libs/lucide.min.js',
  BASE + 'libs/otpauth.umd.min.js',
  BASE + 'icons/icon-32.png',
  BASE + 'icons/icon-72.png',
  BASE + 'icons/icon-96.png',
  BASE + 'icons/icon-128.png',
  BASE + 'icons/icon-144.png',
  BASE + 'icons/icon-152.png',
  BASE + 'icons/icon-167.png',
  BASE + 'icons/icon-180.png',
  BASE + 'icons/icon-192.png',
  BASE + 'icons/icon-384.png',
  BASE + 'icons/icon-512.png',
  BASE + 'icons/icon-1024.png',
  BASE + 'icons/maskable-192.png',
  BASE + 'icons/maskable-512.png',
  ...LOCALE_ASSETS
];

// DANH SÁCH ĐƯỜNG DẪN NGOẠI LỆ (KHÔNG CAN THIỆP BỞI SERVICE WORKER)
const EXCLUDED_PATHS = [
  BASE + 'sitemap.xml',
  BASE + 'robots.txt',
  BASE + 'libs/style.css',
  BASE + 'icons/author.jpg',
  BASE + 'deployment-guide',
  BASE + 'deployment-guide.html',
  BASE + 'deploy-termux',
  BASE + 'deploy-termux.html',
  BASE + 'policy',
  BASE + 'policy.html',
  BASE + 'about',
  BASE + 'about.html',
  BASE + 'author',
  BASE + 'author.html',
  BASE + 'changelog',
  BASE + 'changelog.html',
  BASE + 'faq',
  BASE + 'faq.html',
  BASE + '404',
  BASE + '404.html'
];

console.log(`[SW EncyAuth ${APP_VERSION}] 🚀 Khởi động - OFFLINE 100% GUARANTEED`);

// ========== TIỆN ÍCH KIỂM TRA ĐƯỜNG DẪN NGOẠI LỆ & PHẢN HỒI ==========
function isExcludedPath(pathname) {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return EXCLUDED_PATHS.includes(normalized);
}

async function cleanResponse(response) {
  if (!response || !response.redirected) return response;
  const body = await response.blob();
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  });
}

// ========== TIỆN ÍCH GỬI THÔNG ĐIỆP ==========
async function broadcastMessage(payload) {
  try {
    const clientsList = await self.clients.matchAll({ includeUncontrolled: true });
    clientsList.forEach(client => {
      try { client.postMessage(payload); } catch {}
    });
  } catch {}
}

// ========== LƯU BỘ NHỚ ĐỆM KÈM THỬ LẠI ==========
async function cacheWithRetry(cache, url, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (response.ok) {
        const cleaned = await cleanResponse(response);
        await cache.put(url, cleaned);
        return true;
      }
      throw new Error(`HTTP ${response.status}`);
    } catch (error) {
      if (attempt === maxRetries) return false;
      await new Promise(r => setTimeout(r, 800 * attempt));
    }
  }
  return false;
}

// ========== XÁC MINH TÀI NGUYÊN ==========
async function verifyCriticalAssets(cache) {
  const cachedItems = await cache.keys();
  const must = [
    BASE + 'index.html',
    BASE + 'manifest.json',
    BASE + 'libs/tailwind.min.css',
    BASE + 'libs/lucide.min.js',
    BASE + 'libs/otpauth.umd.min.js',
    BASE + 'icons/icon-192.png',
    BASE + 'icons/icon-512.png'
  ];
  const hasMinimal = must.every(a => cachedItems.some(i => i.url.endsWith(a)));
  const totalIcons = cachedItems.filter(i => i.url.includes('/icons/')).length;
  console.log(`[SW EncyAuth] 🔍 Minimal assets = ${hasMinimal ? '✅' : '❌'}`);
  console.log(`[SW EncyAuth] 🔍 Icons cached = ${totalIcons}`);
  return hasMinimal && totalIcons >= 10;
}

// ========== CÀI ĐẶT ==========
self.addEventListener('install', (event) => {
  console.log('[SW EncyAuth] 🔧 Đang cài đặt - ĐẢM BẢO OFFLINE 100%...');
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_STATIC);
    const results = { success: [], failed: [] };

    const indexSuccess = await cacheWithRetry(cache, BASE + 'index.html', 3);
    if (indexSuccess) {
      results.success.push(BASE + 'index.html');
    } else {
      results.failed.push(BASE + 'index.html');
      console.error('[SW EncyAuth] 💥 CRITICAL FAIL: Không thể cache index.html');
    }

    for (const url of CRITICAL_ASSETS.filter(a => a !== BASE + 'index.html')) {
      const ok = await cacheWithRetry(cache, url, 2);
      (ok ? results.success : results.failed).push(url);
    }

    console.log(`[SW EncyAuth] ✅ Thành công: ${results.success.length}/${CRITICAL_ASSETS.length}`);
    if (results.failed.length) console.error('[SW EncyAuth] ❌ Lỗi cache:', results.failed);

    const okMinimal = await verifyCriticalAssets(cache);
    if (okMinimal) {
      console.log('[SW EncyAuth] 🎉 Tải tài nguyên thành công. Đang chờ lệnh kích hoạt...');
    } else {
      console.error('[SW EncyAuth] 🚨 Thiếu asset tối thiểu → KHÔNG skipWaiting');
    }
  })());
});

// ========== KIỂM TRA CẬP NHẬT ==========
async function checkForUpdates(clientVersion) {
  try {
    const res = await fetch(VERSION_FILE + '?t=' + Date.now(), { cache: 'no-cache' });
    if (!res.ok) {
      await broadcastMessage({ type: 'UPDATE_ERROR', reason: 'HTTP_STATUS', status: res.status });
      return;
    }

    const cache = await caches.open(CACHE_STATIC);
    await cache.put(VERSION_FILE, res.clone());

    let json;
    try {
      json = await res.json();
    } catch (eJson) {
      await broadcastMessage({ type: 'UPDATE_ERROR', reason: 'INVALID_JSON' });
      return;
    }

    let latestVersion = null;
    if (json.latest && (json.latest.version || typeof json.latest === 'string')) {
      latestVersion = json.latest.version || String(json.latest);
    } else if (json.version) {
      latestVersion = json.version;
    }

    if (!latestVersion && Array.isArray(json.changelog) && json.changelog.length) {
      const sorted = json.changelog.slice().sort((a, b) => {
        if (a.release_date && b.release_date) return new Date(b.release_date) - new Date(a.release_date);
        return 0;
      });
      latestVersion = sorted[0].version || null;
    }

    if (!latestVersion) {
      await broadcastMessage({ type: 'UPDATE_ERROR', reason: 'INVALID_JSON' });
      return;
    }

    const versionToCheck = clientVersion || APP_VERSION;
    const cmp = compareVersions(latestVersion, versionToCheck);

    if (cmp > 0) {
      await broadcastMessage({ type: 'UPDATE_AVAILABLE', version: latestVersion, currentVersion: versionToCheck });
    } else {
      await broadcastMessage({ type: 'NO_UPDATE', version: latestVersion, currentVersion: versionToCheck });
    }
  } catch (e) {
    await broadcastMessage({ type: 'UPDATE_ERROR', reason: 'NETWORK_ERROR' });
  }
}

// ========== KÍCH HOẠT ==========
self.addEventListener('activate', (event) => {
  console.log('[SW EncyAuth] 🎯 Kích hoạt - DỌN CACHE CŨ...');
  event.waitUntil((async () => {
    if (self.registration.navigationPreload) {
      try { await self.registration.navigationPreload.disable(); } catch {}
    }

    const keys = await caches.keys();
    await Promise.all(
      keys.filter(k => k.startsWith('static-encyauth-') && k !== CACHE_STATIC).map(k => caches.delete(k))
    );

    await self.clients.claim();
    const cache = await caches.open(CACHE_STATIC);
    const items = await cache.keys();

    const critical = [
      BASE + 'index.html',
      BASE + 'libs/tailwind.min.css',
      BASE + 'libs/lucide.min.js',
      BASE + 'libs/otpauth.umd.min.js',
      BASE + 'icons/icon-192.png',
      BASE + 'icons/icon-512.png',
      ...LOCALE_ASSETS
    ];
    const missing = critical.filter(a => !items.some(i => i.url.endsWith(a)));
    if (missing.length) {
      await cacheMissingCritical(cache, missing);
    }
  })());
});

// Bổ sung các tài nguyên quan trọng bị thiếu vào bộ nhớ đệm
async function cacheMissingCritical(cache, missingAssets) {
  for (const a of missingAssets) {
    try {
      const res = await fetch(a, { cache: 'no-store' });
      if (res.ok) {
        const cleaned = await cleanResponse(res);
        await cache.put(a, cleaned);
      }
    } catch {}
  }
}

// So sánh chuỗi phiên bản ngữ nghĩa (SemVer)
function compareVersions(a, b) {
  const pa = String(a).replace(/^v/i, '').split('.').map(Number);
  const pb = String(b).replace(/^v/i, '').split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const na = pa[i] || 0;
    const nb = pb[i] || 0;
    if (na > nb) return 1;
    if (na < nb) return -1;
  }
  return 0;
}

// ========== XỬ LÝ YÊU CẦU MẠNG (ƯU TIÊN NGOẠI TUYẾN) ==========
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(BASE)) return;

  // Bỏ qua các trang tài liệu, trang lỗi và tài nguyên tĩnh ngoài phạm vi ứng dụng đơn trang (SPA)
  if (isExcludedPath(url.pathname)) return;

  if (url.pathname === (BASE + 'version.json')) {
    event.respondWith(handleVersionJsonRequest(req));
    return;
  }

  const isNavigation = req.mode === 'navigate';
  if (isNavigation) {
    event.respondWith(handleNavigationRequest());
    return;
  }

  event.respondWith(handleStaticRequest(req));
});

// Xử lý yêu cầu điều hướng trang
async function handleNavigationRequest() {
  try {
    const cache = await caches.open(CACHE_STATIC);
    const cached = await cache.match(BASE + 'index.html', { ignoreSearch: true });
    if (cached) return cached;

    try {
      const net = await fetch(BASE + 'index.html', { cache: 'no-store' });
      if (net.ok) {
        const cleaned = await cleanResponse(net);
        await cache.put(BASE + 'index.html', cleaned.clone());
        return cleaned;
      }
    } catch {}

    return createOfflinePage();
  } catch {
    return createOfflinePage();
  }
}

// Xử lý yêu cầu kiểm tra tệp version.json (ưu tiên mạng, dự phòng bộ nhớ đệm)
async function handleVersionJsonRequest(request) {
  const cache = await caches.open(CACHE_STATIC);
  try {
    const net = await fetch(request, { cache: 'no-store' });
    if (net && net.ok) {
      await cache.put(VERSION_FILE, net.clone());
      return net;
    }
  } catch {}

  const cached = await cache.match(VERSION_FILE, { ignoreSearch: true });
  if (cached) return cached;

  return new Response(
    JSON.stringify({ version: APP_VERSION }),
    { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
  );
}

// Xử lý yêu cầu tài nguyên tĩnh (ưu tiên bộ nhớ đệm, tự động lưu mới từ mạng)
async function handleStaticRequest(request) {
  const cache = await caches.open(CACHE_STATIC);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;

  try {
    const net = await fetch(request, { cache: 'no-store' });
    if (net.ok) {
      const cleaned = await cleanResponse(net);
      await cache.put(request, cleaned.clone());
      return cleaned;
    }
    return net;
  } catch {
    return new Response('Offline & not cached', { status: 404 });
  }
}

// Tạo trang thông báo dự phòng khi ngoại tuyến lần đầu
function createOfflinePage() {
  return new Response(
`<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>EncyAuth - Offline</title>
<style>
body{font-family:system-ui,sans-serif;background:#0b1220;color:#e2e8f0;margin:0;padding:40px 20px;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.5}
.container{max-width:420px}
h1{color:#f59e0b;margin-bottom:1rem}
button{background:#0d9488;color:#fff;border:none;padding:12px 24px;border-radius:8px;font-size:16px;cursor:pointer;margin-top:1rem}
</style></head>
<body><div class="container">
<h1>📶 Đang offline</h1>
<p>EncyAuth cần kết nối internet để tải lần đầu.<br>Sau khi tải xong, bạn hoàn toàn có thể sử dụng ngoại tuyến.</p>
<button onclick="location.reload()">🔄 Thử lại</button>
</div></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' } }
  );
}

// ========== NHẬN THÔNG ĐIỆP TỪ TRANG ==========
self.addEventListener('message', (event) => {
  const { type, clientVersion } = event.data || {};
  if (type === 'SKIP_WAITING') self.skipWaiting();
  if (type === 'CHECK_UPDATE') checkForUpdates(clientVersion);
  if (type === 'FORCE_UPDATE') checkForUpdates(clientVersion);
});

console.log(`[SW EncyAuth ${APP_VERSION}] ✅ Đã tải - OFFLINE 100% GUARANTEED`);
