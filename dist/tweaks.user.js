// ==UserScript==
// @name         Tweaks
// @version      2026.12.06.1550
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/cowburrs/browser-tweaks/main/dist/tweaks.user.js
// @downloadURL  https://raw.githubusercontent.com/cowburrs/browser-tweaks/main/dist/tweaks.user.js
// @match        *://*.reddit.com/*
// @match        *://*.youtube.com/*
// @grant        GM_addStyle
// ==/UserScript==

// ---- reddit-finite-scroll.js ----
(function () {
  if (!["^.*://.*\\.reddit\\.com/.*$"].some((r) => new RegExp(r).test(location.href))) return;

const LIMIT = 50;
const SEL = 'shreddit-post, #siteTable > .thing.link';
const LOADER = 'faceplate-partial[src*="feed"], shreddit-feed faceplate-partial';

const badge = document.createElement('div');
badge.style.cssText =
  'position:fixed;top:8px;right:8px;z-index:2147483647;background:#000b;' +
  'color:#fff;padding:4px 8px;border-radius:6px;font:12px sans-serif';
document.documentElement.appendChild(badge);

let seen = new Set();
let lastUrl = location.pathname + location.search;
let lastText = '';

const idOf = (el) =>
  el.id || el.getAttribute('data-fullname') || el.getAttribute('permalink') || '';

setInterval(() => {
  const url = location.pathname + location.search;
  if (url !== lastUrl) {
    lastUrl = url;
    seen = new Set();
  }

  if (location.pathname.includes('/comments/')) {
    badge.style.display = 'none';
    return;
  }
  badge.style.display = '';

  document.querySelectorAll(SEL).forEach((el) => {
    const id = idOf(el);
    if (!id || seen.has(id)) return;
    if (seen.size >= LIMIT) {
      el.remove();
      return;
    }
    seen.add(id);
  });

  if (seen.size >= LIMIT) {
    document.querySelectorAll(LOADER).forEach((el) => el.remove());
  }

  const text = `${seen.size}/${LIMIT}`;
  if (text !== lastText) {
    lastText = text;
    badge.textContent = text;
  }
}, 500);

})();

// ---- yt-suggestions.js ----
(function () {
  if (!["^.*://.*\\.youtube\\.com/.*$"].some((r) => new RegExp(r).test(location.href))) return;

GM_addStyle('.ytSuggestionComponentPersonalizedSuggestion { display: none !important; }');

})();
