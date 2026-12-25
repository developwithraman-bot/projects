(() => {
  const root = document.documentElement;
  root.dataset.theme = "dark";
  root.classList.add("dark");
  root.style.colorScheme = "dark";

  const install = () => {
    if (document.getElementById("solstice-entry")) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loader = document.createElement("div");
    loader.id = "solstice-entry";
    loader.setAttribute("role", "dialog");
    loader.setAttribute("aria-modal", "true");
    loader.setAttribute("aria-label", "Solstice — The Glass Observatory");
    loader.innerHTML = '<div class="solstice-entry-core">' +
      '<div class="solstice-entry-brand" aria-label="Solstice"><svg class="solstice-entry-mark" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="23"></circle><path d="M32 5v12M32 47v12M5 32h12M47 32h12"></path></svg><span class="solstice-entry-word"><span>SOLSTICE</span></span></div>' +
      '<div class="solstice-entry-middle"><p class="solstice-entry-index">THE GLASS OBSERVATORY <span>—</span> 01 / 01</p><h1 class="solstice-entry-title">A quieter view<br><span>of the infinite.</span></h1></div>' +
      '<div class="solstice-entry-foot"><p class="solstice-entry-meta">AN INTERACTIVE OBSERVATION<br>LIGHT / SPACE / TIME</p><button class="solstice-entry-enter" type="button" id="solstice-enter"><span>ENTER THE OBSERVATORY</span><span aria-hidden="true">→</span></button></div>' +
      '</div>';
    document.body.classList.add("solstice-entry-locked");
    document.body.appendChild(loader);
    const enter = loader.querySelector("#solstice-enter");
    let dismissed = false;
    let ready = false;
    const showEnter = () => {
      if (dismissed || ready) return;
      ready = true;
      loader.classList.add("is-ready");
      enter.focus({ preventScroll: true });
    };
    const started = performance.now();
    const readyOnLoad = () => window.setTimeout(showEnter, Math.max(0, (reduced ? 80 : 1250) - (performance.now() - started)));
    if (document.readyState === "complete") readyOnLoad();
    else window.addEventListener("load", readyOnLoad, { once: true });
    window.setTimeout(showEnter, reduced ? 180 : 1900);

    const revealActions = () => {
      const candidates = Array.from(document.querySelectorAll("a,button,[role='button'],input[type='submit'],[data-action]"))
        .filter(el => !el.closest("#solstice-entry") && !el.closest("[aria-hidden='true']") && !el.hasAttribute("data-no-reveal"));
      candidates.forEach((el, i) => {
        if (el.dataset.solsticeRevealDone) return;
        el.dataset.solsticeRevealDone = "1";
        el.classList.add("solstice-action-reveal");
        el.style.transitionDelay = Math.min(i % 7, 6) * 55 + "ms";
      });
      if (!("IntersectionObserver" in window)) {
        candidates.forEach(el => el.classList.add("solstice-action-visible"));
        return;
      }
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("solstice-action-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -3% 0px" });
      candidates.forEach(el => observer.observe(el));
    };

    const leave = () => {
      if (dismissed || !ready) return;
      dismissed = true;
      document.body.classList.remove("solstice-entry-locked");
      loader.classList.add("is-leaving");
      window.setTimeout(() => {
        loader.remove();
        document.body.classList.add("solstice-experience-entered");
        revealActions();
      }, reduced ? 0 : 880);
    };
    enter.addEventListener("click", leave);
    loader.addEventListener("keydown", event => {
      if (event.key === "Escape" && ready) leave();
    });
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
  else install();
})();