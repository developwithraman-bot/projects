(() => {
  const root = document.documentElement;
  root.dataset.theme = 'dark';
  root.classList.add('dark');
  root.style.colorScheme = 'dark';

  const install = () => {
    if (document.getElementById('solstice-entry')) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loader = document.createElement('div');
    loader.id = 'solstice-entry';
    loader.setAttribute('role', 'dialog');
    loader.setAttribute('aria-modal', 'true');
    loader.setAttribute('aria-label', 'Enter the Solstice observatory');
    loader.innerHTML = '<div class="solstice-entry-core">' +
      '<div class="solstice-entry-mark" aria-hidden="true"></div>' +
      '<p class="solstice-entry-kicker">SOLSTICE <span aria-hidden="true">/</span> THE GLASS OBSERVATORY</p>' +
      '<h1 class="solstice-entry-title"><span>Beyond</span><span>the Stars</span></h1>' +
      '<p class="solstice-entry-subtitle">An observation in light, space and time.</p>' +
      '<div class="solstice-entry-loading"><div class="solstice-entry-loading-label"><span id="solstice-entry-status">Aligning the observatory</span><span>01 / 01</span></div><div class="solstice-entry-track" role="progressbar" aria-label="Preparing the observatory" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="solstice-entry-progress"></div></div></div>' +
      '<button class="solstice-entry-enter" type="button" id="solstice-enter">Enter the observatory <span aria-hidden="true">→</span></button>' +
      '<p class="solstice-entry-foot">A QUIETER PLACE BEYOND THE VISIBLE</p>' +
      '</div>';
    document.body.classList.add('solstice-entry-locked');
    document.body.appendChild(loader);
    const enter = loader.querySelector('#solstice-enter');
    const progress = loader.querySelector('[role="progressbar"]');
    let dismissed = false;
    const showEnter = () => {
      if (dismissed || loader.classList.contains('is-ready')) return;
      loader.classList.add('is-ready');
      progress.setAttribute('aria-valuenow', '100');
      loader.querySelector('#solstice-entry-status').textContent = 'The observatory is ready';
      enter.focus({ preventScroll: true });
    };
    const started = performance.now();
    const readyOnLoad = () => setTimeout(showEnter, Math.max(0, (reduced ? 120 : 1150) - (performance.now() - started)));
    if (document.readyState === 'complete') readyOnLoad();
    else window.addEventListener('load', readyOnLoad, { once: true });
    window.setTimeout(showEnter, reduced ? 350 : 1900);

    const leave = () => {
      if (dismissed || !loader.classList.contains('is-ready')) return;
      dismissed = true;
      document.body.classList.remove('solstice-entry-locked');
      loader.classList.add('is-leaving');
      window.setTimeout(() => loader.remove(), reduced ? 0 : 850);
    };
    enter.addEventListener('click', leave);

    if (!reduced && 'IntersectionObserver' in window) {
      const headings = Array.from(document.querySelectorAll('h1,h2,h3,[data-solstice-reveal]'))
        .filter((el) => !el.closest('#solstice-entry') && !el.hasAttribute('data-no-reveal') && !el.closest('[data-no-reveal]'));
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('solstice-text-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.16, rootMargin: '0px 0px -5% 0px' });
      headings.forEach((el, index) => {
        el.classList.add('solstice-text-reveal');
        el.style.transitionDelay = Math.min(index % 5, 4) * 75 + 'ms';
        observer.observe(el);
      });
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
