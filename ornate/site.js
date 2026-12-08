(() => {
  "use strict";
  const WA = "919903209022";
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const waUrl = message => "https://wa.me/" + WA + "?text=" + encodeURIComponent(message);

  // AURELLE-inspired sticky navigation and small-screen drawer.
  const menuButton = $("#menuToggle");
  const mobilePanel = $("#mobilePanel");
  if (menuButton && mobilePanel) {
    const closeMenu = () => {
      mobilePanel.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    };
    menuButton.addEventListener("click", () => {
      const open = mobilePanel.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    $$("a", mobilePanel).forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  }

  // Scroll reveals; no continuous animation when reduced motion is requested.
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealTargets = $$(".reveal");
  if (!reducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    revealTargets.forEach(node => observer.observe(node));
  } else {
    revealTargets.forEach(node => node.classList.add("is-in"));
  }

  // Native horizontal rail with a small progress indicator.
  $$("[data-rail]").forEach(rail => {
    const progress = $("[data-rail-progress]", rail.parentElement);
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      if (progress) progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, rail.scrollLeft / max) : 1) + ")";
    };
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  });

  // The brand-story chapters change both the editorial image and the copy.
  const chapters = {
    silhouette: {
      number: "01", title: "A silhouette should feel like your own.",
      copy: "From the fluid fall of a lilac drape to the sweep of a festive skirt, we look at how a garment moves before we call it finished. Tell us the shape you have in mind; we'll help explore what can be made.",
      note: "Custom fit begins with listening.",
      image: "/assets/lookbook/lilac-embroidered-drape.webp",
      alt: "Lilac embellished draped outfit with a contemporary silhouette"
    },
    textile: {
      number: "02", title: "It often starts with a fabric you love.",
      copy: "A rail of considered fabrics, a folded saree, a colour that catches your eye. Bring us the textile you already own or ask us to help you explore options for a new outfit.",
      note: "Same fabric. New silhouette. A whole new story.",
      image: "/assets/studio/fabric-selection.webp",
      alt: "A curated selection of colourful folded fabrics and sarees"
    },
    craft: {
      number: "03", title: "The little details change everything.",
      copy: "An embroidered edge, a carefully placed motif, a thoughtful finish. Our photographs show the richness of the details we love; your design conversation is where we work out which details belong in your piece.",
      note: "The finish should feel considered, never crowded.",
      image: "/assets/details/red-embroidery.webp",
      alt: "Close-up of red fabric with decorative embroidery and beadwork"
    }
  };
  const story = $("[data-story-experience]");
  if (story) {
    const visual = $("[data-story-visual]", story);
    const img = $("img", visual);
    const counter = $("[data-story-counter]", visual);
    const number = $("[data-story-number]", story);
    const title = $("[data-story-title]", story);
    const copy = $("[data-story-copy]", story);
    const note = $("[data-story-note]", story);
    $$("[data-story-choice]", story).forEach(button => {
      button.addEventListener("click", () => {
        const key = button.getAttribute("data-story-choice");
        const chapter = chapters[key];
        if (!chapter) return;
        $$("[data-story-choice]", story).forEach(item => {
          const active = item === button;
          item.classList.toggle("active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        visual.dataset.chapter = key;
        img.style.opacity = ".25";
        const nextImage = new Image();
        nextImage.onload = () => {
          img.src = chapter.image;
          img.alt = chapter.alt;
          img.style.opacity = "1";
        };
        nextImage.onerror = () => { img.style.opacity = "1"; };
        nextImage.src = chapter.image;
        if (counter) counter.textContent = chapter.number;
        if (number) number.textContent = chapter.number + " / 03";
        title.textContent = chapter.title;
        copy.textContent = chapter.copy;
        note.textContent = chapter.note;
        title.classList.remove("story-heading");
        void title.offsetWidth;
        title.classList.add("story-heading");
      });
    });
  }

  // Lookbook filters and search.
  const filterButtons = $$("[data-filter]");
  const cards = $$("[data-look-card]");
  const search = $("[data-look-search]");
  if (filterButtons.length && cards.length) {
    let activeFilter = "all";
    const applyFilters = () => {
      const term = (search?.value || "").trim().toLowerCase();
      cards.forEach(card => {
        const category = card.getAttribute("data-category") || "";
        const haystack = (card.textContent + " " + category).toLowerCase();
        const show = (activeFilter === "all" || category.split(" ").includes(activeFilter)) && haystack.includes(term);
        card.hidden = !show;
      });
      const count = $("[data-look-count]");
      if (count) count.textContent = cards.filter(card => !card.hidden).length.toString().padStart(2, "0") + " looks";
    };
    filterButtons.forEach(button => button.addEventListener("click", () => {
      activeFilter = button.getAttribute("data-filter");
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      applyFilters();
    }));
    search?.addEventListener("input", applyFilters);
    applyFilters();
  }

  // Context-aware WhatsApp look enquiries.
  $$("[data-enquire-look]").forEach(button => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-enquire-look") || "a look";
      const description = button.getAttribute("data-look-note") || "";
      window.open(waUrl("Hi Ornate! I saw " + name + " on your website and would love to know more. " + description + " Could you share the details and customisation options?"), "_blank", "noopener");
    });
  });

  // Forms are deliberately WhatsApp-led: the customer reviews and sends the message.
  $$("form[data-whatsapp-form]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const title = form.getAttribute("data-form-title") || "Website enquiry";
      const lines = ["Hello Ornate, I'd like to make an enquiry.", "", title, ""];
      const data = new FormData(form);
      data.forEach((value, key) => {
        if (String(value).trim()) lines.push(key.replace(/[-_]/g, " ").replace(/\b\w/g, char => char.toUpperCase()) + ": " + value);
      });
      lines.push("", "Please let me know the next steps. Thank you.");
      window.open(waUrl(lines.join("\n")), "_blank", "noopener");
      const submit = $("button[type=submit]", form);
      if (submit) {
        const old = submit.textContent;
        submit.textContent = "WhatsApp message prepared ↗";
        window.setTimeout(() => { submit.textContent = old; }, 2200);
      }
    });
  });

  // Centimetre / inch toggle on the measurement guide.
  const unitButtons = $$("[data-unit]");
  if (unitButtons.length) {
    unitButtons.forEach(button => button.addEventListener("click", () => {
      const unit = button.getAttribute("data-unit");
      unitButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      $$("[data-cm]").forEach(value => {
        const next = unit === "cm" ? value.getAttribute("data-cm") : value.getAttribute("data-in");
        value.textContent = next;
      });
    }));
  }

  // Prevent Sunday appointment requests from being submitted as preferred dates.
  const dateFields = $$('input[type="date"]');
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  dateFields.forEach(input => {
    input.min = localDate;
    input.addEventListener("change", () => {
      if (!input.value) return;
      const date = new Date(input.value + "T12:00:00");
      if (date.getDay() === 0) {
        input.setCustomValidity("The boutique is closed on Sundays. Please choose Monday to Saturday.");
      } else {
        input.setCustomValidity("");
      }
    });
  });

  // Local year in footer.
  $$("[data-year]").forEach(node => node.textContent = String(new Date().getFullYear()));
})();