(() => {
      const menu = document.querySelector('.menu-toggle');
      const nav = document.getElementById('sections');
      function setOpen(open) {
        menu.setAttribute('aria-expanded', String(open));
        nav.classList.toggle('is-open', open);
      }
      menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setOpen(false); menu.focus(); }
      });
      document.addEventListener('click', (event) => { if (!event.target.closest('.masthead')) setOpen(false); });
      nav.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
      window.matchMedia('(min-width: 861px)').addEventListener('change', () => setOpen(false));
    })();
