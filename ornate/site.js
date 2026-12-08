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

  // Interaction-aware infinite look rail: stops on engagement and sleeps its frame loop while paused.
  $$("[data-rail]").forEach(rail => {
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
        rail.scrollLeft += elapsed * 0.043;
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
    // Mouse dragging is supported without turning a normal click into a drag.
    let dragPointer = null;
    let suppressRailClick = false;
    let suppressClickTimer = 0;
    rail.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragPointer = { id: event.pointerId, startX: event.clientX, startScroll: rail.scrollLeft, moved: false };
      try { rail.setPointerCapture(event.pointerId); } catch {}
    });
    rail.addEventListener("pointermove", event => {
      if (!dragPointer || event.pointerId !== dragPointer.id) return;
      const delta = event.clientX - dragPointer.startX;
      if (Math.abs(delta) > 6) dragPointer.moved = true;
      if (dragPointer.moved) {
        event.preventDefault();
        rail.classList.add("is-dragging");
        rail.scrollLeft = dragPointer.startScroll - delta;
        updateProgress();
      }
    });
    const finishRailDrag = event => {
      if (!dragPointer || (event.pointerId !== undefined && event.pointerId !== dragPointer.id)) return;
      const moved = dragPointer.moved;
      dragPointer = null;
      rail.classList.remove("is-dragging");
      if (moved) {
        suppressRailClick = true;
        window.clearTimeout(suppressClickTimer);
        suppressClickTimer = window.setTimeout(() => { suppressRailClick = false; }, 250);
      }
    };
    rail.addEventListener("pointerup", finishRailDrag);
    rail.addEventListener("pointercancel", finishRailDrag);
    rail.addEventListener("click", event => {
      if (!suppressRailClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressRailClick = false;
    }, true);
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
    document.addEventListener("ornate-rail-refresh", measure);
    measure();
    if (auto) setPaused(false);
    if (reducedMotion && toggle) toggle.hidden = true;
  });

  // The studio ticker pauses when hovered, focused or touched.
  $$("[data-marquee]").forEach(marquee => {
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
      alt: "Lilac embellished draped outfit with a contemporary silhouette", className: "face-focus-lilac"
    },
    textile: {
      number: "02", title: "It often starts with a fabric you love.",
      copy: "A rail of considered fabrics, a folded saree, a colour that catches your eye. Bring us the textile you already own or ask us to help you explore options for a new outfit.",
      note: "Same fabric. New silhouette. A whole new story.",
      image: "/assets/studio/fabric-selection.webp",
      alt: "A curated selection of colourful folded fabrics and sarees", className: "fabric-focus"
    },
    craft: {
      number: "03", title: "The little details change everything.",
      copy: "An embroidered edge, a carefully placed motif, a thoughtful finish. Our photographs show the richness of the details we love; your design conversation is where we work out which details belong in your piece.",
      note: "The finish should feel considered, never crowded.",
      image: "/assets/details/red-embroidery.webp",
      alt: "Close-up of red fabric with decorative embroidery and beadwork", className: "fabric-focus"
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
          img.className = chapter.className || "fabric-focus";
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
  const allCards = $$("[data-look-card]");
  const cards = allCards.filter(card => !card.closest('[aria-hidden="true"]'));
  const search = $("[data-look-search]");
  if (filterButtons.length && cards.length) {
    let activeFilter = "all";
    const applyFilters = () => {
      const term = (search?.value || "").trim().toLowerCase();
      allCards.forEach(card => {
        const category = card.getAttribute("data-category") || "";
        const haystack = (card.textContent + " " + category).toLowerCase();
        const show = (activeFilter === "all" || category.split(" ").includes(activeFilter)) && haystack.includes(term);
        card.hidden = !show;
      });
      const count = $("[data-look-count]");
      if (count) count.textContent = cards.filter(card => !card.hidden).length.toString().padStart(2, "0") + " looks";
      document.dispatchEvent(new CustomEvent("ornate-rail-refresh"));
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

  // Enquiry records are persisted before the customer is handed to WhatsApp.
  function showFormStatus(form,message,state,href){
    let node=$("[data-appointment-status], [data-enquiry-status]",form);
    if(!node){node=document.createElement("div");node.className="enquiry-status";node.setAttribute("role","status");node.setAttribute("aria-live","polite");form.appendChild(node)}
    node.dataset.state=state||"";
    node.replaceChildren(document.createTextNode(message));
    if(href){const link=document.createElement("a");link.href=href;link.target="_blank";link.rel="noopener";link.textContent="Open WhatsApp message ↗";node.append(document.createElement("br"),link)}
    return node;
  }
  function collectFields(form){
    const result={};
    for(const [key,raw] of new FormData(form).entries()){
      if(key==="started_at"||raw instanceof File)continue;
      if(Object.prototype.hasOwnProperty.call(result,key)){if(!Array.isArray(result[key]))result[key]=[result[key]];result[key].push(String(raw))}
      else result[key]=String(raw);
    }
    return result;
  }
  $$("form[data-whatsapp-form]").forEach(form=>{
    const started=$('input[name="started_at"]',form);
    if(started&&!started.value)started.value=String(Date.now());
    form.addEventListener("submit",async event=>{
      event.preventDefault();
      if(!form.reportValidity())return;
      const submit=$('button[type="submit"]',form),original=submit?.textContent||"";
      if(submit){submit.disabled=true;submit.textContent="Saving your request…"}
      const fields=collectFields(form);
      const lines=["Hello Ornate, I'd like to make an appointment enquiry.","",form.getAttribute("data-form-title")||"Appointment request",""];
      Object.entries(fields).forEach(([key,value])=>{if(key!=="company_website"&&String(value).trim())lines.push(key.replace(/[-_]/g," ").replace(/\\b\\w/g,ch=>ch.toUpperCase())+": "+(Array.isArray(value)?value.join(", "):value))});
      let waWindow=null;
      try{waWindow=window.open("about:blank","_blank");if(waWindow)waWindow.opener=null}catch{}
      try{
        const response=await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"appointment",fields,saved_looks:[],idempotency_key:window.crypto?.randomUUID?.()||("ornate-"+Date.now()+"-"+Math.random().toString(36).slice(2)),started_at:Number(started?.value||Date.now())})});
        const data=await response.json();
        if(!response.ok||!data.ok)throw new Error(data.error||"The studio could not save your request.");
        lines.push("","Enquiry reference: "+data.reference,"Please confirm the appointment time with me. Thank you.");
        const link=waUrl(lines.join("\\n"));
        if(waWindow)waWindow.location.replace(link);
        showFormStatus(form,"Your appointment request is saved. Reference "+data.reference+". The studio will confirm availability.","success",waWindow?null:link);
        if(submit)submit.textContent="Request saved ✓";
      }catch(error){
        if(waWindow&&!waWindow.closed)waWindow.close();
        showFormStatus(form,error.message||"Could not save your request. Please try again or contact us on WhatsApp.","error");
        if(submit){submit.disabled=false;submit.textContent=original}
      }
    });
  });

  // Prefill the custom garment brief when a customer arrives from a selected look.
  const customForm = $("#customOrderForm");
  if (customForm) {
    const wizardSteps = $$("[data-wizard-step]", customForm).length
      ? $$("[data-wizard-step]", customForm)
      : $$(".customiser-step", customForm);
    const wizardNames = ["The piece", "Size & fit", "Fabric & finish", "Date & delivery", "Your details"];
    let activeWizardStep = 0;
    const wizardHeader = document.createElement("div");
    wizardHeader.className = "customiser-wizard";
    wizardHeader.setAttribute("aria-label", "Custom order progress");
    wizardHeader.setAttribute("role", "progressbar");
    wizardHeader.setAttribute("aria-valuemin", "1");
    wizardHeader.setAttribute("aria-valuemax", String(wizardSteps.length));
    wizardHeader.innerHTML = '<div class="wizard-heading"><span data-wizard-counter>01 / 05</span><strong data-wizard-name>The piece</strong></div><div class="wizard-track" aria-hidden="true"><span data-wizard-progress></span></div><div class="wizard-caption">You can go back and change any answer.</div>';
    customForm.insertBefore(wizardHeader, customForm.firstChild);
    const wizardCounter = $("[data-wizard-counter]", wizardHeader);
    const wizardName = $("[data-wizard-name]", wizardHeader);
    const wizardProgress = $("[data-wizard-progress]", wizardHeader);
    const submitRow = $(".customiser-submit", customForm);
    wizardSteps.forEach((step, index) => {
      step.dataset.wizardStep = String(index);
      step.hidden = index !== 0;
      const controls = document.createElement("div");
      controls.className = "wizard-controls";
      if (index > 0) {
        const back = document.createElement("button");
        back.type = "button";
        back.className = "wizard-back";
        back.textContent = "Back";
        back.addEventListener("click", () => setWizardStep(index - 1));
        controls.appendChild(back);
      }
      if (index < wizardSteps.length - 1) {
        const next = document.createElement("button");
        next.type = "button";
        next.className = "btn wizard-next";
        next.textContent = ["Continue to size", "Continue to fabric", "Continue to delivery", "Continue to contact"][index] || "Continue";
        next.addEventListener("click", () => {
          const invalid = $$("input,select,textarea", step).find(field =>
            field.required && !field.disabled && !field.checkValidity()
          );
          if (invalid) { invalid.reportValidity(); return; }
          setWizardStep(index + 1);
        });
        controls.appendChild(next);
      } else if (submitRow) {
        controls.appendChild(submitRow);
      }
      step.appendChild(controls);
    });
    function setWizardStep(index, shouldScroll = true) {
      activeWizardStep = Math.max(0, Math.min(wizardSteps.length - 1, index));
      wizardSteps.forEach((step, i) => {
        step.hidden = i !== activeWizardStep;
        step.classList.toggle("is-current", i === activeWizardStep);
      });
      if (wizardCounter) wizardCounter.textContent =
        String(activeWizardStep + 1).padStart(2, "0") + " / " + String(wizardSteps.length).padStart(2, "0");
      if (wizardName) wizardName.textContent = wizardNames[activeWizardStep] || "Your details";
      if (wizardProgress) wizardProgress.style.transform = "scaleX(" + ((activeWizardStep + 1) / wizardSteps.length) + ")";
      wizardHeader.setAttribute("aria-valuenow", String(activeWizardStep + 1));
      if (shouldScroll) customForm.scrollIntoView({behavior: reducedMotion ? "auto" : "smooth", block: "start"});
    }
    setWizardStep(0, false);
    const params = new URLSearchParams(window.location.search);
    const lookInput = $("#orderLook", customForm);
    const garmentInput = $("#orderGarment", customForm);
    const lookParam = params.get("look");
    const garmentParam = params.get("garment");
    if (lookInput && lookParam) lookInput.value = lookParam;
    if (garmentInput && garmentParam && Array.from(garmentInput.options).some(option => option.value === garmentParam)) garmentInput.value = garmentParam;
    const imageByLook = [
      [/lilac/i, "/assets/lookbook/lilac-embroidered-drape.webp", "face-focus-lilac"],
      [/festive layer|pastel|marigold/i, "/assets/lookbook/pastel-lehenga-yellow-drape.webp", "face-focus-pastel"],
      [/after dark/i, "/assets/lookbook/midnight-evening-look.webp", "face-focus-midnight"],
      [/threads|embroidery/i, "/assets/details/red-embroidery.webp", "fabric-focus"],
      [/fabric edit|inside the studio/i, "/assets/studio/fabric-selection.webp", "fabric-focus"],
      [/sunlit yellow|yellow/i, "/assets/hero/yellow-occasion-look.webp", "face-focus-yellow"]
    ];
    const summaryRoot = customForm.parentElement;
    const previewImage = $("[data-order-preview-image]", summaryRoot);
    const previewLook = $("[data-preview-look]", summaryRoot);
    const previewGarment = $("[data-preview-garment]", summaryRoot);
    const previewFit = $("[data-preview-fit]", summaryRoot);
    const previewFabric = $("[data-preview-fabric]", summaryRoot);
    const previewDelivery = $("[data-preview-delivery]", summaryRoot);
    const previewShortlist = $("[data-preview-shortlist]", summaryRoot);
    const sizeMode = $("#sizeMode", customForm);
    const standardSizeField = $("#standardSizeField", customForm);
    const standardSizeInput = $("#orderStandardSize", customForm);
    const measurementFields = $("#measurementFields", customForm);
    const unitInput = $("#orderUnit", customForm);
    const garmentGroups = $$("[data-measurement-group]", customForm);
    const measurementInputs = $$("[data-measurement-group] input", customForm);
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
        $$("input", group).forEach(input => { input.disabled = !show; });
      });
    };
    const updateSizeMode = () => {
      const mode = sizeMode?.value || "custom";
      if (standardSizeField) standardSizeField.hidden = mode !== "standard";
      if (standardSizeInput) { standardSizeInput.required = mode === "standard"; standardSizeInput.disabled = mode !== "standard"; }
      if (measurementFields) measurementFields.hidden = mode !== "custom";
      const standard = $("#orderStandardSize", customForm);
      if (standard) {
        standard.required = mode === "standard";
        if (mode !== "standard") standard.value = "";
      }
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
      const savedLooks = window.__ornateReadBag?.() || [];
      if (previewShortlist) previewShortlist.textContent = savedLooks.length
        ? savedLooks.map(item => item.name).join(" · ")
        : "No looks saved yet. Add a design from the lookbook to keep it here.";
      if (previewImage) {
        const match = imageByLook.find(([pattern]) => pattern.test(look));
        const nextImage = match ? match[1] : "/assets/hero/yellow-occasion-look.webp";
        previewImage.className = match?.[2] || "face-focus-yellow";
        if (previewImage.getAttribute("src") !== nextImage) previewImage.src = nextImage;
      }
    };
    garmentInput?.addEventListener("change", () => { updateMeasurementGroups(); updateSummary(); });
    sizeMode?.addEventListener("change", updateSizeMode);
    window.addEventListener("ornate-bag-updated", updateSummary);
    $$("input,select,textarea", customForm).forEach(input => input.addEventListener("input", updateSummary));
    $$("select", customForm).forEach(input => input.addEventListener("change", updateSummary));
    $$("[data-order-unit]", customForm).forEach(button => {
      button.addEventListener("click", () => {
        const nextUnit = button.getAttribute("data-order-unit");
        const oldUnit = unitInput?.value || "cm";
        if (nextUnit !== oldUnit) {
          measurementInputs.forEach(input => {
            if (!input.value) return;
            const numeric = Number(input.value);
            if (!Number.isFinite(numeric)) return;
            const converted = nextUnit === "in" ? numeric / 2.54 : numeric * 2.54;
            input.value = String(Math.round(converted * 10) / 10);
          });
        }
        if (unitInput) unitInput.value = nextUnit;
        $$("[data-order-unit]", customForm).forEach(item => {
          const active = item === button;
          item.classList.toggle("active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        $$("[data-order-unit-label]", customForm).forEach(label => label.textContent = nextUnit);
      });
    });
    updateSizeMode();
    updateSummary();
    const startedAtInput=$('input[name="started_at"]',customForm);
    if(startedAtInput&&!startedAtInput.value)startedAtInput.value=String(Date.now());
    const referencePhotos=$("#orderReferencePhotos",customForm);
    const referencePhotoNames=$("[data-reference-files]",customForm);
    const enquiryStatus=$("[data-enquiry-status]",customForm);
    let customSubmissionKey=window.crypto?.randomUUID?.()||("ornate-"+Date.now()+"-"+Math.random().toString(36).slice(2));
    referencePhotos?.addEventListener("change",()=>{
      const count=Array.from(referencePhotos.files||[]).length;
      if(referencePhotoNames)referencePhotoNames.textContent=count?count+" photo(s) selected. They will be stored securely with this enquiry.":"No reference photos selected.";
    });
    async function prepareReference(file){
      if(!["image/jpeg","image/png","image/webp"].includes(file.type))throw new Error("Please use JPG, PNG or WebP reference photos.");
      if(file.size<=600*1024)return file;
      if(!("createImageBitmap" in window))throw new Error("Please choose photos smaller than 600 KB.");
      let bitmap;
      try{bitmap=await createImageBitmap(file)}catch{throw new Error("A photo could not be read. Please use JPG, PNG or WebP.")};
      const scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement("canvas");
      canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
      const context=canvas.getContext("2d",{alpha:false});context.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close?.();
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",.76));canvas.width=0;canvas.height=0;
      if(!blob||blob.size>600*1024)throw new Error("A photo is still too large after compression. Please choose a smaller image.");
      return new File([blob],file.name.replace(/\\.[^.]+$/,"")+".jpg",{type:"image/jpeg",lastModified:Date.now()});
    }
    customForm.addEventListener("submit",async event=>{
      event.preventDefault();
      if(!customForm.reportValidity())return;
      const value=id=>$(id,customForm)?.value.trim()||"",selected=id=>$(id,customForm)?.selectedOptions?.[0]?.textContent.trim()||"";
      const fields=collectFields(customForm),savedLooks=window.__ornateReadBag?.()||[],files=Array.from(referencePhotos?.files||[]);
      if(fields.company_website){showFormStatus(customForm,"Please try submitting the form again.","error");return}
      if(files.length>3){showFormStatus(customForm,"Please attach no more than three reference photos.","error");return}
      const submit=$('button[type="submit"]',customForm),original=submit?.textContent||"";
      if(submit){submit.disabled=true;submit.textContent="Preparing your garment enquiry…"}
      let waWindow=null;
      try{waWindow=window.open("about:blank","_blank");if(waWindow)waWindow.opener=null}catch{}
      try{
        const prepared=[];for(const file of files)prepared.push(await prepareReference(file));
        const body=new FormData();
        body.set("payload",JSON.stringify({kind:"custom_order",fields,saved_looks:savedLooks,idempotency_key:customSubmissionKey,started_at:Number(startedAtInput?.value||Date.now())}));
        prepared.forEach(file=>body.append("references",file,file.name));
        if(submit)submit.textContent="Saving your enquiry…";
        const response=await fetch("/api/enquiries",{method:"POST",body});
        const data=await response.json();
        if(!response.ok||!data.ok)throw new Error(data.error||"The studio could not save your enquiry.");
        const lines=["ORNATE — CUSTOM GARMENT ENQUIRY","Hello Ornate, I'd like to discuss making or customising an outfit.","","ENQUIRY REFERENCE",data.reference,"","SAVED LOOKBOOK DESIGNS",...(savedLooks.length?savedLooks.map((item,index)=>(index+1)+". "+item.name+" — "+item.garment):["No saved designs"]),"","THE PIECE","Garment / service: "+(selected("#orderGarment")||"To discuss"),"Quantity: "+(value("#orderQuantity")||"1"),"Lookbook reference: "+(value("#orderLook")||"No specific look"),"Shape: "+(selected("#orderSilhouette")||"Not decided"),"Fit: "+(selected("#orderFit")||"To discuss"),"Changes requested: "+(value("#orderChanges")||"To discuss"),"Alterations: "+(Array.isArray(fields.modification)?fields.modification.join(", "):fields.modification||"To discuss"),"","SIZE & FIT","Sizing method: "+selected("#sizeMode"),"Standard size: "+(value("#orderStandardSize")||"Not supplied"),"Measurement unit: "+(unitInput?.value||"cm")];
        const labels={bust:"Bust",waist:"Waist",hip:"Hip",shoulder:"Shoulder",underbust:"Underbust",armhole:"Armhole","sleeve length":"Sleeve length","blouse length":"Blouse length","front neck depth":"Front neck depth","back neck depth":"Back neck depth","skirt or bottom length":"Skirt / bottom length","desired flare":"Desired flare","full garment length":"Full garment length","top length":"Top length","bottom length":"Bottom length","current garment length":"Current garment length","desired finished length":"Desired finished length"};
        const measurements=Object.entries(fields).filter(([key,val])=>labels[key]&&String(val).trim()).map(([key,val])=>labels[key]+": "+val+" "+(unitInput?.value||"cm"));
        lines.push("Measurements: "+(measurements.length?measurements.join(" · "):"Please guide me on the required measurements."));
        lines.push("","FABRIC & FINISH","Fabric source: "+selected("#fabricSource"),"Fabric type: "+selected("#fabricType"),"Fabric condition: "+selected("#fabricCondition"),"Available length: "+(value("#fabricLength")?value("#fabricLength")+" metres":"Not supplied"),"Fabric width: "+(value("#fabricWidth")?value("#fabricWidth")+" inches":"Not supplied"),"Fabric issues: "+(value("#orderFabricIssues")||"None noted"),"Colour: "+(value("#orderColour")||"Open to discussion"),"Border / pallu / trims: "+selected("#orderBorder"),"Lining / inner finish: "+selected("#orderLining"),"Embroidery: "+selected("#orderWork"),"Neckline: "+selected("#orderNeck"),"Sleeves: "+selected("#orderSleeve"),"Other finishing: "+(value("#orderFinish")||"None supplied"),"Reference photos stored with enquiry: "+data.attachments,"","OCCASION & DELIVERY","Occasion: "+selected("#orderOccasion"),"Required by: "+(value("#orderNeedBy")||"To be discussed"),"Delivery: "+selected("#deliveryType"),"Location: "+(value("#orderLocation")||"To be confirmed"),"Budget: "+selected("#orderBudget"),"Consultation: "+selected("#orderConsultation"),"","CUSTOMER","Name: "+value("#orderCustomer"),"WhatsApp: "+value("#orderPhone"),"Email: "+(value("#orderEmail")||"Not supplied"),"Time zone: "+(value("#orderTimezone")||"To be confirmed"),"","Please review the design, fabric and fitting requirements. Kindly share feasibility, estimate, production timeline and the next step.","Reference photos are stored with enquiry "+data.reference+".");
        const link=waUrl(lines.join("\\n"));
        if(waWindow)waWindow.location.replace(link);
        showFormStatus(customForm,"Your enquiry is saved. Reference "+data.reference+". "+data.attachments+" reference photo(s) securely stored.","success",waWindow?null:link);
        customSubmissionKey=window.crypto?.randomUUID?.()||("ornate-"+Date.now()+"-"+Math.random().toString(36).slice(2));
        if(submit){submit.disabled=true;submit.textContent="Enquiry saved ✓"}
      }catch(error){
        if(waWindow&&!waWindow.closed)waWindow.close();
        showFormStatus(customForm,error.message||"We could not save this enquiry. Please try again or contact Ornate directly.","error");
        if(submit){submit.disabled=false;submit.textContent=original}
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

  // Persistent enquiry bag: a shortlist of designs, not a payment cart or stock reservation.
  const BAG_KEY = "ornate-enquiry-bag-v1";
  const safeBagImage = value => typeof value === "string" && value.startsWith("/assets/") && !value.includes("..") ? value : "/assets/hero/yellow-occasion-look.webp";
  const readBag = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(BAG_KEY) || "[]");
      return Array.isArray(saved) ? saved.filter(item => item && typeof item.id === "string" && typeof item.name === "string").slice(0, 12) : [];
    } catch { return window.__ornateBagCache || []; }
  };
  const writeBag = items => {
    window.__ornateBagCache = items;
    try { localStorage.setItem(BAG_KEY, JSON.stringify(items)); } catch {}
    renderBag();
    window.dispatchEvent(new CustomEvent("ornate-bag-updated"));
  };
  window.__ornateReadBag = readBag;

  const bagIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>';
  const desktopActions = $(".nav-actions");
  if (desktopActions && !$(".bag-trigger", desktopActions)) {
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "bag-trigger";
    trigger.setAttribute("data-bag-open", "");
    trigger.setAttribute("aria-label", "Open your enquiry bag");
    trigger.innerHTML = bagIcon + '<span>My bag</span><span class="bag-count" data-bag-count>0</span>';
    desktopActions.insertBefore(trigger, desktopActions.lastElementChild);
  }
  if (mobilePanel && !$(".mobile-bag-open", mobilePanel)) {
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "mobile-bag-open";
    trigger.setAttribute("data-bag-open", "");
    trigger.innerHTML = '<span>My enquiry bag</span><span class="bag-count" data-bag-count>0</span>';
    const mobileCta = $(".mobile-wa", mobilePanel);
    mobilePanel.insertBefore(trigger, mobileCta || null);
  }

  const bagOverlay = document.createElement("div");
  bagOverlay.className = "bag-backdrop";
  bagOverlay.hidden = true;
  bagOverlay.innerHTML = '<aside class="bag-panel" role="dialog" aria-modal="true" aria-labelledby="bagTitle" tabindex="-1"><header class="bag-head"><div><small>ORNATE · YOUR DESIGN SELECTION</small><h2 id="bagTitle">My saved looks</h2></div><button type="button" class="bag-close" data-bag-close aria-label="Close enquiry bag">×</button></header><div class="bag-items" data-bag-items aria-live="polite"></div><footer class="bag-footer"><p>This is a design shortlist, not a checkout. Add your garment, fabric and fit details in the next step. Ornate will confirm availability, price and timing with you.</p><a class="btn" href="/bespoke/?fromBag=1#custom-enquiry">Continue to garment brief ↗</a><button type="button" class="btn btn-light" data-bag-close>Keep browsing</button><button type="button" class="bag-clear" data-bag-clear>Clear saved looks</button></footer></aside>';
  document.body.appendChild(bagOverlay);
  const bagItemsNode = $("[data-bag-items]", bagOverlay);
  const bagPanel = $(".bag-panel", bagOverlay);
  const bagToast = document.createElement("div");
  bagToast.className = "bag-toast";
  bagToast.setAttribute("role", "status");
  bagToast.setAttribute("aria-live", "polite");
  document.body.appendChild(bagToast);
  let bagToastTimer = 0;
  let previousBodyOverflow = "";
  let lastBagTrigger = null;

  const toastBag = message => {
    bagToast.textContent = message;
    bagToast.classList.add("is-visible");
    window.clearTimeout(bagToastTimer);
    bagToastTimer = window.setTimeout(() => bagToast.classList.remove("is-visible"), 2100);
  };
  const renderBag = () => {
    const items = readBag();
    const count = items.length;
    $$("[data-bag-count]").forEach(node => node.textContent = String(count));
    $$("[data-add-to-bag]").forEach(button => {
      const id = (button.getAttribute("data-design-name") || "Selected Ornate look").toLowerCase().replace(/[^a-z0-9]+/g, "-") + "|" + safeBagImage(button.getAttribute("data-design-image"));
      const saved = items.some(item => item.id === id);
      button.textContent = saved ? "Saved ✓" : "+ Add to bag";
      button.classList.toggle("is-saved", saved);
      button.setAttribute("aria-pressed", String(saved));
    });
    if (!bagItemsNode) return;
    bagItemsNode.replaceChildren();
    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "bag-empty";
      const title = document.createElement("strong");
      title.textContent = "Your bag is ready for a look.";
      const copy = document.createElement("p");
      copy.textContent = "Save a design from the lookbook. Your selections will travel with you into the custom order brief.";
      empty.append(title, copy);
      bagItemsNode.appendChild(empty);
      return;
    }
    items.forEach(item => {
      const row = document.createElement("article");
      row.className = "bag-row";
      const image = document.createElement("img");
      image.src = safeBagImage(item.image);
      image.alt = "";
      image.loading = "lazy";
      const details = document.createElement("div");
      const heading = document.createElement("h3");
      heading.textContent = item.name;
      const note = document.createElement("p");
      note.textContent = (item.category || "Lookbook selection") + " · Saved design";
      const customise = document.createElement("a");
      customise.className = "bag-row-customise";
      customise.href = "/bespoke/?fromBag=1&look=" + encodeURIComponent(item.name) + "&garment=" + encodeURIComponent(item.garment || "occasionwear") + "#custom-enquiry";
      customise.textContent = "Customise this look ↗";
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "bag-remove";
      remove.setAttribute("aria-label", "Remove " + item.name + " from bag");
      remove.setAttribute("data-bag-remove", item.id);
      remove.textContent = "×";
      details.append(heading, note, customise);
      row.append(image, details, remove);
      bagItemsNode.appendChild(row);
    });
  };
  const openBag = trigger => {
    lastBagTrigger = trigger || document.activeElement;
    if (lastBagTrigger.closest?.("#mobilePanel")) {
      mobilePanel?.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
      lastBagTrigger = menuButton || lastBagTrigger;
    }
    previousBodyOverflow = document.body.style.overflow;
    bagOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      bagOverlay.classList.add("is-open");
      bagPanel?.focus();
      renderBag();
    });
  };
  const closeBag = () => {
    bagOverlay.classList.remove("is-open");
    document.body.style.overflow = previousBodyOverflow;
    window.setTimeout(() => {
      if (!bagOverlay.classList.contains("is-open")) bagOverlay.hidden = true;
    }, 330);
    if (lastBagTrigger && typeof lastBagTrigger.focus === "function") lastBagTrigger.focus({preventScroll:true});
  };

  document.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const addButton = target.closest("[data-add-to-bag]");
    if (addButton) {
      const name = addButton.getAttribute("data-design-name") || "Selected Ornate look";
      const image = safeBagImage(addButton.getAttribute("data-design-image"));
      const garment = addButton.getAttribute("data-design-garment") || "occasionwear";
      const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "|" + image;
      const items = readBag();
      const existing = items.find(item => item.id === id);
      if (existing) {
        writeBag(items.filter(item => item.id !== id));
        toastBag("Removed from your saved looks");
      } else {
        if (items.length >= 12) { toastBag("Your bag is full. Remove a look to add another."); return; }
        items.push({id,name,image,garment,category:"Lookbook selection"});
        writeBag(items);
        toastBag("Saved to your bag");
      }
      return;
    }
    const openButton = target.closest("[data-bag-open]");
    if (openButton) { openBag(openButton); return; }
    if (target.closest("[data-bag-close]") || target === bagOverlay) { closeBag(); return; }
    const removeButton = target.closest("[data-bag-remove]");
    if (removeButton) {
      const id = removeButton.getAttribute("data-bag-remove");
      writeBag(readBag().filter(item => item.id !== id));
      return;
    }
    if (target.closest("[data-bag-clear]")) { writeBag([]); toastBag("Your enquiry bag is clear"); return; }
  });

  document.addEventListener("keydown", event => {
    if (bagOverlay.hidden) return;
    if (event.key === "Escape") { closeBag(); return; }
    if (event.key !== "Tab" || !bagPanel) return;
    const focusable = $$('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])', bagPanel);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  window.addEventListener("storage", event => { if (event.key === BAG_KEY) { renderBag(); window.dispatchEvent(new CustomEvent("ornate-bag-updated")); } });
  renderBag();
  window.dispatchEvent(new CustomEvent("ornate-bag-updated"));
  const bagQuery = new URLSearchParams(window.location.search);
  const savedForBrief = readBag();
  if (bagQuery.get("fromBag") === "1" && savedForBrief.length) {
    const briefForm = $("#customOrderForm");
    const lookField = $("#orderLook", briefForm || document);
    const garmentField = $("#orderGarment", briefForm || document);
    if (lookField) {
      lookField.value = savedForBrief.map(item => item.name).join(" · ");
      lookField.dispatchEvent(new Event("input", {bubbles:true}));
    }
    if (savedForBrief.length === 1 && garmentField &&
        Array.from(garmentField.options).some(option => option.value === savedForBrief[0].garment)) {
      garmentField.value = savedForBrief[0].garment;
      garmentField.dispatchEvent(new Event("change", {bubbles:true}));
    }
    window.dispatchEvent(new CustomEvent("ornate-bag-updated"));
  }

})();