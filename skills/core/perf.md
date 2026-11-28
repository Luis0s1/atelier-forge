# SKILL: PERFORMANCE, NIELSEN LOADING, STATIC BLUR BAKING, OFFLINE CACHE

Load for `/opt`, `/test.gm`, any loading state, any blur or glass effect, and any offline or i18n work.

## 1. Loading States by Duration (Nielsen Norman Group)

Response-time limits: about 0.1s feels instantaneous, 1s keeps the flow of thought, 10s is the limit of attention.

| Wait time | Scope | Required treatment |
| :--- | :--- | :--- |
| `< 1s` | Any | **No indicator.** No spinner, no skeleton. Showing one makes fast loads feel slower. |
| `1s to 3s` | Whole page or large region | **Skeleton screen with a slow, constant shimmer wave** left to right (`background-size: 200%`), geometry identical to the final content. No static opacity pulse. |
| `2s to 10s` | Isolated component | Discreet spinner inside the affected component only. The rest of the page stays interactive. |
| `> 10s` | Uploads, exports, heavy jobs | **Determinate progress bar** with percentage or time estimate, plus a mandatory **Cancel** button. |

```css
.skeleton {
  background: linear-gradient(90deg, var(--skel-base) 25%, var(--skel-hi) 50%, var(--skel-base) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.6s linear infinite;
  border-radius: var(--skel-radius, 8px);
}
@keyframes shimmer {
  from { background-position: 200% 0; }
  to   { background-position: -200% 0; }
}
@media (prefers-reduced-motion: reduce) {
  .skeleton { animation: none; }
}
```

To honor the `< 1s` rule, delay showing any indicator by about 1s (set a timer; cancel it if content arrives first).

## 2. Top-Down Progressive Hydration (3 seconds)

- Render the above-the-fold hero immediately. Give `fetchpriority="high"` to the single main hero image only, and `loading="lazy"` plus `decoding="async"` to images below the fold.
- Hydrate or reveal lower sections progressively from top to bottom across about **3 seconds**, using staggered `requestIdleCallback` (with a `setTimeout` fallback). Keep elegant, solid-color placeholders with the final dimensions. Never leave black holes or layout shift.
- If the user scrolls fast, an `IntersectionObserver` immediately promotes the visible section to the front of the queue.

```javascript
const sections = [...document.querySelectorAll('[data-hydrate]')];
const queue = new Set(sections);
const idle = window.requestIdleCallback || ((cb) => setTimeout(() => cb({ timeRemaining: () => 16 }), 50));

function hydrate(el) {
  if (!queue.delete(el)) return;
  el.dispatchEvent(new CustomEvent('hydrate'));
  el.removeAttribute('data-hydrate');
}

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => e.isIntersecting && hydrate(e.target));
}, { rootMargin: '200px 0px' });
sections.forEach((s) => io.observe(s));

// Stagger the remainder top-down over ~3000ms
const step = 3000 / Math.max(sections.length, 1);
sections.forEach((el, i) => setTimeout(() => idle(() => hydrate(el)), i * step));
```

## 3. Static Blur Baking and Throttled Video Blur

**Static blur baking.** Expensive `backdrop-filter` and large CSS blurs cost GPU every frame. When the blurred background is static:

1. Draw the gradient or texture once into a small canvas (about `120x200px`).
2. Blur it there (`ctx.filter = 'blur(12px)'`), export with `canvas.toDataURL('image/webp', 0.7)`.
3. Store the result in the Cache API (preferred) or `localStorage` (small images only).
4. On later visits, set it as a plain background image. GPU cost is effectively zero.

Fallback: Safari may ignore the WebP request and return PNG. Check the `data:` prefix and accept either, or use `canvas.toBlob`.

**Blur over video.** When glass sits over a `<video>`:

- Copy the frame to a tiny canvas (`64x36px`) and blur only every **5th frame** (about 12fps from a 60fps source). Use `video.requestVideoFrameCallback` where available, otherwise `requestAnimationFrame` with a frame counter.
- Pause the loop with an `IntersectionObserver` when the video is off screen, and when `document.hidden` is true.
- Respect `prefers-reduced-motion` by showing a static poster instead.

## 4. Language-Scoped Offline Cache (Service Worker)

When the site opens in one language (for example `pt`), cache **only** the essential shell plus `locales/pt.json`, and remove other languages from the cache. If the user switches to `en` or `es`, download only that JSON and replace the cached one.

```javascript
// sw.js
const SHELL = 'shell-v1';
const LOCALE = 'locale-v1';
const SHELL_FILES = ['/', '/index.html', '/assets/css/tokens.css', '/assets/css/layout.css',
  '/assets/css/components.css', '/assets/js/app.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener('message', async (e) => {
  if (e.data?.type !== 'SET_LANG') return;
  const lang = String(e.data.lang).replace(/[^a-z-]/gi, '');
  const cache = await caches.open(LOCALE);
  const keep = `/assets/locales/${lang}.json`;
  for (const req of await cache.keys()) {
    if (new URL(req.url).pathname !== keep) await cache.delete(req);
  }
  await cache.add(keep);
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
```

```javascript
// app.js, after the user selects a language
navigator.serviceWorker?.controller?.postMessage({ type: 'SET_LANG', lang });
```

Bump the cache version names on every release so stale shells are replaced, and delete old cache names in `activate`.

## 5. Other Budgets

- Animate only `transform` and `opacity`. Avoid animating layout properties (`width`, `top`, `margin`).
- Target LCP under 2.5s, INP under 200ms, CLS under 0.1 (Core Web Vitals "good" thresholds).
- Set explicit `width` and `height` (or `aspect-ratio`) on all images and embeds.
- Prefer WebP or AVIF with an SVG or JPEG fallback where needed. Self-host fonts, subset them, and use `font-display: swap` with a metric-matched fallback.
