export default defineContentScript({
  matches: ['*://*.reddit.com/*'],
  runAt: 'document_idle',
  main() {
    const LIMIT = 10;
    const SEL = 'shreddit-post, #siteTable > .thing.link';
    const LOADER = 'faceplate-partial[src*="feed"], shreddit-feed faceplate-partial';

    const badge = document.createElement('div');
    badge.style.cssText =
      'position:fixed;top:8px;right:8px;z-index:2147483647;background:#000b;' +
      'color:#fff;padding:4px 8px;border-radius:6px;font:12px sans-serif';
    document.documentElement.appendChild(badge);

    let seen = new Set<string>();
    let lastUrl = location.pathname + location.search;
    let lastText = '';

    const idOf = (el: HTMLElement) =>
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

      document.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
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
  },
});
