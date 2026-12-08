(() => {
  "use strict";
  document.documentElement.setAttribute("data-ornate-js-loaded", "1");
  window.addEventListener("error", event => {
    document.documentElement.setAttribute("data-ornate-client-error", String(event.message || "script error") + " @ " + String(event.lineno || ""));
  });
  window.addEventListener("unhandledrejection", event => {
    document.documentElement.setAttribute("data-ornate-client-rejection", String(event.reason || "unhandled rejection"));
  });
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

  // Interaction-aware infinite look rail: stops on engagement and sleeps its frame loop while paused.
  $("[data-rail]").forEach(rail => {
    const progress = $("[data-rail-progress]", rail.parentElement);
    const toggle = $("[data-rail-toggle]", rail.parentElement);
    const auto = rail.hasAttribute("data-auto-rail") && !reducedMotion;
    const firstTrack = $(".rail-track", rail);
    let loopWidth = 0, previousTime = 0, paused = !auto, frame = 0;
    let over = false, focused = false, touchActive = false, manualPause = false, resumeTimer = 0;

    if (auto && firstTrack) {
      const clone = firstTrack.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.inert = true;
      clone.querySelectorAll("a,button,input,select,textarea,[tabindex]").forEach(node => node.setAttribute("tabindex", "-1"));
      rail.appendChild(clone);
    }

    const updateProgress = () => {
      if (progress) {
        const ratio = loopWidth > 0 ? (rail.scrollLeft % loopWidth) / loopWidth : 0;
        progress.style.transform = "scaleX(" + Math.max(0, Math.min(1, ratio)) + ")";
      }
    };

    const measure = () => {
      if (firstTrack) {
        const style = getComputedStyle(rail);
        const gap = parseFloat(style.columnGap || style.gap || "0") || 0;
        loopWidth = firstTrack.getBoundingClientRect().width + gap;
      }
      updateProgress();
    };

    const tick = time => {
      frame = 0;
      if (paused || !auto) return;
      if (!previousTime) previousTime = time;
      const elapsed = Math.min(48, time - previousTime);
      previousTime = time;
      if (loopWidth > 0) {
        rail.scrollLeft += elapsed * 0.018;
        if (rail.scrollLeft >= loopWidth) rail.scrollLeft -= loopWidth;
      }
      updateProgress();
      frame = window.requestAnimationFrame(tick);
    };

    const setPaused = value => {
      paused = Boolean(value) || !auto || manualPause || over || focused || touchActive || document.hidden;
      rail.classList.toggle("is-paused", paused);
      if (toggle) {
        toggle.textContent = manualPause ? "Play auto-scroll" : "Pause motion";
        toggle.setAttribute("aria-pressed", String(manualPause));
      }
      if (paused) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
      } else if (!frame) {
        previousTime = 0;
        frame = window.requestAnimationFrame(tick);
      }
    };

    const queueResume = delay => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => setPaused(false), delay || 1600);
    };

    rail.addEventListener("scroll", updateProgress, { passive: true });
    rail.addEventListener("pointerenter", event => {
      if (event.pointerType === "touch") return;
      over = true;
      setPaused(true);
    });
    rail.addEventListener("pointerleave", event => {
      if (event.pointerType === "touch") return;
      over = false;
      if (!focused && !touchActive) queueResume(500);
    });
    rail.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch") return;
      touchActive = true;
      setPaused(true);
    });
    window.addEventListener("pointerup", event => {
      if (event.pointerType === "touch") return;
      if (touchActive) {
        touchActive = false;
        if (!over && !focused) queueResume(1700);
      }
    });
    rail.addEventListener("touchstart", () => {
      touchActive = true;
      setPaused(true);
    }, { passive: true });
    rail.addEventListener("touchend", () => {
      touchActive = false;
      if (!over && !focused) queueResume(1900);
    }, { passive: true });
    rail.addEventListener("wheel", () => {
      setPaused(true);
      if (!over && !focused) queueResume(1900);
    }, { passive: true });
    rail.addEventListener("focusin", () => {
      focused = true;
      setPaused(true);
    });
    rail.addEventListener("focusout", event => {
      if (!rail.contains(event.relatedTarget)) {
        focused = false;
        if (!over && !touchActive) queueResume(1100);
      }
    });
    if (toggle) {
      toggle.addEventListener("click", () => {
        manualPause = !manualPause;
        if (!manualPause) {
          over = false;
          focused = false;
          touchActive = false;
        }
        setPaused(manualPause);
      });
    }
    document.addEventListener("visibilitychange", () => setPaused(document.hidden));
    window.addEventListener("resize", measure, { passive: true });
    measure();
    if (auto) setPaused(false);
    if (reducedMotion && toggle) toggle.hidden = true;
  });

  // The studio ticker pauses when hovered, focused or touched.
  $("[data-marquee]").forEach(marquee => {
    let resumeTimer = 0;
    const pause = () => { marquee.classList.add("is-paused"); window.clearTimeout(resumeTimer); };
    const resume = delay => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        if (!marquee.matches(":hover") && !marquee.contains(document.activeElement)) marquee.classList.remove("is-paused");
      }, delay || 900);
    };
    marquee.addEventListener("pointerenter", pause);
    marquee.addEventListener("pointerleave", () => resume(400));
    marquee.addEventListener("focusin", pause);
    marquee.addEventListener("focusout", () => resume(700));
    marquee.addEventListener("touchstart", pause, { passive: true });
    marquee.addEventListener("touchend", () => resume(1700), { passive: true });
    marquee.addEventListener("wheel", pause, { passive: true });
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

  // Prefill the custom garment brief when a customer arrives from a selected look.
  const customForm = $("#customOrderForm");
  if (customForm) {
    document.documentElement.setAttribute("data-ornate-customiser", "entered");
    const params = new URLSearchParams(window.location.search);
    const lookInput = $("#orderLook", customForm);
    const garmentInput = $("#orderGarment", customForm);
    const lookParam = params.get("look");
    const garmentParam = params.get("garment");
    if (lookInput && lookParam) lookInput.value = lookParam;
    if (garmentInput && garmentParam && Array.from(garmentInput.options).some(option => option.value === garmentParam)) garmentInput.value = garmentParam;
    const imageByLook = [
      [/lilac/i, "/assets/lookbook/lilac-embroidered-drape.webp"],
      [/festive layer|pastel|marigold/i, "/assets/lookbook/pastel-lehenga-yellow-drape.webp"],
      [/after dark/i, "/assets/lookbook/midnight-evening-look.webp"],
      [/threads|embroidery/i, "/assets/details/red-embroidery.webp"],
      [/fabric edit|inside the studio/i, "/assets/studio/fabric-selection.webp"],
      [/sunlit yellow|yellow/i, "/assets/hero/yellow-occasion-look.webp"]
    ];
    const summaryRoot = customForm.parentElement;
    const previewImage = $("[data-order-preview-image]", summaryRoot);
    const previewLook = $("[data-preview-look]", summaryRoot);
    const previewGarment = $("[data-preview-garment]", summaryRoot);
    const previewFit = $("[data-preview-fit]", summaryRoot);
    const previewFabric = $("[data-preview-fabric]", summaryRoot);
    const previewDelivery = $("[data-preview-delivery]", summaryRoot);
    const sizeMode = $("#sizeMode", customForm);
    const standardSizeField = $("#standardSizeField", customForm);
    const measurementFields = $("#measurementFields", customForm);
    const unitInput = $("#orderUnit", customForm);
    const garmentGroups = $("[data-measurement-group]", customForm);
    const measurementInputs = $("[data-measurement-group] input", customForm);
    const garmentGroupMap = {
      blouse:["common","blouse"],saree:["common","blouse"],lehenga:["common","bottom"],
      suit:["common","set"],kurti:["common","set"],gown:["common","dress"],
      "indo-western":["common","set"],coord:["common","set"],occasionwear:["common","dress","set"],
      bridal:["common","dress","set"],embroidery:["common"],alteration:["common","alteration"],
      recreation:["common","blouse","bottom","dress"],"fabric-project":["common"]
    };
    const updateMeasurementGroups = () => {
      const visible = garmentGroupMap[garmentInput?.value || ""] || ["common"];
      garmentGroups.forEach(group => {
        const show = visible.includes(group.getAttribute("data-measurement-group")) && sizeMode?.value === "custom";
        group.hidden = !show;
        $("input", group).forEach(input => { input.disabled = !show; });
      });
    };
    const updateSizeMode = () => {
      const mode = sizeMode?.value || "custom";
      if (standardSizeField) standardSizeField.hidden = mode !== "standard";
      if (measurementFields) measurementFields.hidden = mode !== "custom";
      if (mode !== "standard") { const standard = $("#orderStandardSize", customForm); if (standard) standard.value = ""; }
      if (mode !== "custom") measurementInputs.forEach(input => input.value = "");
      updateMeasurementGroups();
    };
    const updateSummary = () => {
      const look = lookInput?.value.trim() || "Custom design";
      const garmentLabel = garmentInput?.selectedOptions?.[0]?.textContent || "Choose a piece";
      const fit = $("#orderFit", customForm)?.value || "Balanced / comfortable";
      const fabric = $("#fabricSource", customForm)?.selectedOptions?.[0]?.textContent || "Own fabric / saree";
      const delivery = $("#deliveryType", customForm)?.selectedOptions?.[0]?.textContent || "Studio collection";
      if (previewLook) previewLook.textContent = look;
      if (previewGarment) previewGarment.textContent = garmentLabel;
      if (previewFit) previewFit.textContent = fit;
      if (previewFabric) previewFabric.textContent = fabric;
      if (previewDelivery) previewDelivery.textContent = delivery.replace("Collect from the Kolkata studio", "Studio collection");
      if (previewImage) {
        const match = imageByLook.find(([pattern]) => pattern.test(look));
        const nextImage = match ? match[1] : "/assets/hero/yellow-occasion-look.webp";
        if (previewImage.getAttribute("src") !== nextImage) previewImage.src = nextImage;
      }
    };
    garmentInput?.addEventListener("change", () => { updateMeasurementGroups(); updateSummary(); });
    sizeMode?.addEventListener("change", updateSizeMode);
    $("input,select,textarea", customForm).forEach(input => input.addEventListener("input", updateSummary));
    $("select", customForm).forEach(input => input.addEventListener("change", updateSummary));
    $("[data-order-unit]", customForm).forEach(button => {
      button.addEventListener("click", () => {
        const unit = button.getAttribute("data-order-unit");
        if (unitInput) unitInput.value = unit;
        $("[data-order-unit]", customForm).forEach(item => {
          const active = item === button;
          item.classList.toggle("active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        $("[data-order-unit-label]", customForm).forEach(label => label.textContent = unit);
      });
    });
    updateSizeMode();
    updateSummary();
    document.documentElement.setAttribute("data-ornate-customiser", "ready");
    customForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!customForm.reportValidity()) return;
      const value = id => $(id, customForm)?.value.trim() || "";
      const selected = id => $(id, customForm)?.selectedOptions?.[0]?.textContent.trim() || "";
      const lines = [
        "ORNATE — CUSTOM GARMENT ENQUIRY",
        "Hello Ornate, I'd like to discuss making or customising an outfit.",
        "",
        "THE PIECE",
        "Garment: " + selected("#orderGarment"),
        "Lookbook reference: " + (value("#orderLook") || "No specific look"),
        "Silhouette: " + (selected("#orderSilhouette") || "Not decided"),
        "Fit preference: " + selected("#orderFit"),
        "Design changes: " + (value("#orderChanges") || "To discuss"),
        "",
        "SIZE & MEASUREMENTS",
        "Sizing method: " + selected("#sizeMode"),
        "Standard size: " + (value("#orderStandardSize") || "Not supplied"),
        "Measurement unit: " + (unitInput?.value || "cm")
      ];
      const labels = {
        bust:"Bust",waist:"Waist",hip:"Hip",shoulder:"Shoulder",underbust:"Underbust",armhole:"Armhole",
        "sleeve length":"Sleeve length","blouse length":"Blouse length","front neck depth":"Front neck depth",
        "back neck depth":"Back neck depth","skirt or bottom length":"Skirt / bottom length","desired flare":"Desired flare",
        "full garment length":"Full garment length","top length":"Top length","bottom length":"Bottom length",
        "current garment length":"Current garment length","desired finished length":"Desired finished length"
      };
      if (sizeMode?.value === "custom") {
        const measurements = [];
        new FormData(customForm).forEach((v,k) => { if (labels[k] && String(v).trim()) measurements.push(labels[k]+": "+v+" "+(unitInput?.value||"cm")); });
        lines.push("Measurements supplied: "+(measurements.length?measurements.join(" · "):"Not entered yet — please guide me."));
      } else {
        lines.push("Measurements: Please confirm which points are needed for this garment.");
      }
      lines.push(
        "",
        "FABRIC & FINISH",
        "Fabric source: " + selected("#fabricSource"),
        "Fabric type: " + selected("#fabricType"),
        "Existing fabric condition: " + selected("#fabricCondition"),
        "Available fabric length: " + (value("#fabricLength") ? value("#fabricLength")+" metres" : "Not supplied"),
        "Colour: " + (value("#orderColour") || "Open to discussion"),
        "Embroidery / embellishment: " + selected("#orderWork"),
        "Neckline: " + selected("#orderNeck"),
        "Sleeves: " + selected("#orderSleeve"),
        "Other finish notes: " + (value("#orderFinish") || "None supplied"),
        "",
        "OCCASION & DELIVERY",
        "Occasion: " + selected("#orderOccasion"),
        "Required by: " + (value("#orderNeedBy") || "To be discussed"),
        "Delivery: " + selected("#deliveryType"),
        "Location: " + (value("#orderLocation") || "To be confirmed"),
        "Indicative budget: " + selected("#orderBudget"),
        "Preferred consultation: " + selected("#orderConsultation"),
        "",
        "CUSTOMER",
        "Name: " + value("#orderCustomer"),
        "WhatsApp: " + value("#orderPhone"),
        "Email: " + (value("#orderEmail") || "Not supplied"),
        "Time zone: " + (value("#orderTimezone") || "IST / to be confirmed"),
        "",
        "Please review the design, measurements and fabric details with me. Kindly share feasibility, estimate, production timeline and the next fitting or video-call step.",
        "I will send reference photos in this WhatsApp chat."
      );
      window.open(waUrl(lines.join("\n")), "_blank", "noopener");
      const submit = $('button[type="submit"]', customForm);
      if (submit) {
        const original = submit.textContent;
        submit.textContent = "Enquiry prepared — send in WhatsApp ↗";
        window.setTimeout(() => { submit.textContent = original; }, 2600);
      }
    });
  }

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