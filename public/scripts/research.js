(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('sections');
  function setOpen(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menu.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.masthead')) setOpen(false);
    const pending = event.target.closest('.resource-link[aria-disabled="true"]');
    if (pending) event.preventDefault();
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a[href]')) setOpen(false);
  });
  window.matchMedia('(min-width: 861px)').addEventListener('change', () => setOpen(false));

  // Links become available only when their actual destination exists.
  // The downloaded HTML preview remains usable without a local web server.
  if (!/^https?:$/.test(location.protocol)) return;
  const checks = new Map();
  async function checkResource(url, kind) {
    const requestUrl = new URL(url.href);
    requestUrl.hash = '';
    const key = `${kind}:${requestUrl.href}`;
    if (!checks.has(key)) {
      checks.set(key, (async () => {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        try {
          const response = await fetch(requestUrl.href, {
            method: kind === 'pdf' ? 'HEAD' : 'GET',
            cache: 'no-store',
            signal: controller.signal,
          });
          if (!response.ok) return null;
          const contentType = response.headers.get('content-type') || '';
          if (kind === 'pdf') return /application\/pdf/i.test(contentType) ? true : null;
          if (!/text\/html/i.test(contentType)) return null;
          return new DOMParser().parseFromString(await response.text(), 'text/html');
        } catch {
          return null;
        } finally {
          clearTimeout(timeout);
        }
      })());
    }
    return checks.get(key);
  }

  for (const link of document.querySelectorAll('.resource-link[data-resource-url]')) {
    const url = new URL(link.dataset.resourceUrl, document.baseURI);
    const kind = link.dataset.resourceKind;
    checkResource(url, kind).then((resource) => {
      if (!resource) return;
      if (kind === 'html' && url.hash && !resource.getElementById(decodeURIComponent(url.hash.slice(1)))) return;
      link.href = url.href;
      link.removeAttribute('aria-disabled');
      link.removeAttribute('title');
      link.querySelector('.pending-badge')?.remove();
      const status = document.getElementById(link.getAttribute('aria-describedby'));
      if (status) status.textContent = 'PDF download';
    });
  }
})();
