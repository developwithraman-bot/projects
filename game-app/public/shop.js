(() => {
  "use strict";

  const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.179.1/build/three.module.js";
  const ANIME_URL = "https://cdn.jsdelivr.net/npm/animejs@4.5.0/+esm";
  const root = document.documentElement;
  const canvas = document.querySelector("#product-canvas");
  const visual = document.querySelector(".product-visual");
  const story = document.querySelector(".story");
  const heroPanel = document.querySelector('[data-panel="hero"]');
  const chapters = [...document.querySelectorAll(".story-copy")];
  const progressBar = document.querySelector("#progress-bar");
  const chapterCount = document.querySelector("#chapter-count");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopLayout = window.matchMedia("(min-width: 901px)");
  const stage = document.querySelector(".story-stage");

  let THREE = null;
  let renderer = null;
  let scene = null;
  let camera = null;
  let product = null;
  let finishMaterial = null;
  let raf = 0;
  let resizeObserver = null;
  let targetProgress = 0;
  let currentProgress = 0;
  let activePanel = -2;
  let pointerAnimatable = null;
  let pointerCleanup = null;
  let desktopStoryEnabled = false;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function roundedShape(width, height, radius) {
    const x = -width / 2;
    const y = -height / 2;
    const shape = new THREE.Shape();
    shape.moveTo(x + radius, y);
    shape.lineTo(x + width - radius, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + radius);
    shape.lineTo(x + width, y + height - radius);
    shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    shape.lineTo(x + radius, y + height);
    shape.quadraticCurveTo(x, y + height, x, y + height - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);
    return shape;
  }

  function makeLabelTexture() {
    const labelCanvas = document.createElement("canvas");
    labelCanvas.width = 768;
    labelCanvas.height = 420;
    const context = labelCanvas.getContext("2d");
    if (!context) return null;

    context.fillStyle = "#eeeae1";
    context.fillRect(0, 0, labelCanvas.width, labelCanvas.height);
    context.strokeStyle = "#b6a78f";
    context.lineWidth = 3;
    context.strokeRect(18, 18, labelCanvas.width - 36, labelCanvas.height - 36);

    context.fillStyle = "#49443b";
    context.textAlign = "center";
    context.font = "600 40px Arial, Helvetica, sans-serif";
    context.fillText("E M B E R F A L L", labelCanvas.width / 2, 176);
    context.fillStyle = "#9b8b73";
    context.fillRect(250, 218, 268, 2);
    context.fillStyle = "#696258";
    context.font = "24px Arial, Helvetica, sans-serif";
    context.fillText("OBJECT 001  /  PARFUM", labelCanvas.width / 2, 268);

    const texture = new THREE.CanvasTexture(labelCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  function makeProduct() {
    const group = new THREE.Group();

    const bodyGeometry = new THREE.ExtrudeGeometry(roundedShape(1.32, 2.34, 0.22), {
      depth: 0.44,
      steps: 1,
      bevelEnabled: true,
      bevelSegments: 8,
      bevelThickness: 0.055,
      bevelSize: 0.055,
      curveSegments: 12,
    });
    bodyGeometry.translate(0, 0, -0.22);

    finishMaterial = new THREE.MeshPhysicalMaterial({
      color: "#c7b59b",
      roughness: 0.2,
      metalness: 0.06,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
    });
    const body = new THREE.Mesh(bodyGeometry, finishMaterial);
    body.position.y = -0.08;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.255, 0.29, 0.22, 64),
      new THREE.MeshStandardMaterial({ color: "#b8ad9a", metalness: 0.62, roughness: 0.3 }),
    );
    neck.position.y = 1.2;
    group.add(neck);

    const capGeometry = new THREE.ExtrudeGeometry(roundedShape(0.62, 0.48, 0.075), {
      depth: 0.54,
      steps: 1,
      bevelEnabled: true,
      bevelSegments: 6,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      curveSegments: 10,
    });
    capGeometry.translate(0, 0, -0.27);
    const cap = new THREE.Mesh(
      capGeometry,
      new THREE.MeshPhysicalMaterial({
        color: "#c6bda9",
        metalness: 0.58,
        roughness: 0.25,
        clearcoat: 0.75,
      }),
    );
    cap.position.y = 1.53;
    cap.castShadow = true;
    group.add(cap);

    const labelTexture = makeLabelTexture();
    if (labelTexture) {
      const label = new THREE.Mesh(
        new THREE.PlaneGeometry(0.98, 0.54),
        new THREE.MeshBasicMaterial({ map: labelTexture, toneMapped: false }),
      );
      label.position.set(0, -0.16, 0.282);
      group.add(label);
    }

    const lowerBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.035, 64),
      new THREE.MeshStandardMaterial({ color: "#aa9a80", metalness: 0.64, roughness: 0.3 }),
    );
    lowerBand.position.y = -1.19;
    group.add(lowerBand);

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1.08, 64),
      new THREE.MeshBasicMaterial({ color: "#6e6a62", transparent: true, opacity: 0.13, depthWrite: false }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.scale.set(1.45, 0.55, 1);
    shadow.position.y = -1.23;
    group.add(shadow);

    return group;
  }

  function setActivePanel(next) {
    if (next === activePanel) return;
    activePanel = next;
    heroPanel?.classList.toggle("is-active", next === -1);
    chapters.forEach((panel, index) => panel.classList.toggle("is-active", index === next));
    if (chapterCount) {
      chapterCount.textContent = next < 0
        ? "INTRODUCTION / 04"
        : "CHAPTER " + String(next + 1).padStart(2, "0") + " / 04";
    }
  }

  function updateLayoutMode() {
    const enabled = desktopLayout.matches && !reducedMotion.matches;
    desktopStoryEnabled = enabled;
    root.classList.toggle("js-desktop-story", enabled);
    if (enabled) {
      readScroll();
    } else {
      setActivePanel(-1);
      if (progressBar) progressBar.style.width = "0%";
    }
    resizeScene();
  }

  function readScroll() {
    if (!story) return;

    if (desktopStoryEnabled) {
      const travel = Math.max(1, story.offsetHeight - window.innerHeight);
      targetProgress = clamp((window.scrollY - story.offsetTop) / travel, 0, 1);
      const chapter = targetProgress < 0.14
        ? -1
        : Math.min(3, Math.floor((targetProgress - 0.14) / 0.215));
      setActivePanel(chapter);
    } else {
      const bounds = story.getBoundingClientRect();
      targetProgress = clamp(
        (window.innerHeight - bounds.top) / Math.max(1, bounds.height + window.innerHeight),
        0,
        1,
      );
    }

    if (progressBar) progressBar.style.width = (targetProgress * 100) + "%";
  }

  function resizeScene() {
    if (!renderer || !camera || !visual) return;
    const width = Math.max(1, visual.clientWidth || window.innerWidth);
    const height = Math.max(1, visual.clientHeight || window.innerHeight);
    const compact = width <= 900;

    camera.aspect = width / height;
    camera.position.set(0, 0.05, compact ? 8.9 : 7.6);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.2 : 1.45));
    renderer.setSize(width, height, false);

    if (product) {
      product.scale.setScalar(compact ? 0.88 : 1.0);
      product.position.set(compact ? 0 : 1.45, compact ? -0.06 : -0.04, 0);
    }
    if (reducedMotion.matches && renderer && scene && camera) renderer.render(scene, camera);
  }

  function renderLoop() {
    raf = window.requestAnimationFrame(renderLoop);
    if (!renderer || !scene || !camera || !product) return;

    currentProgress += (targetProgress - currentProgress) * 0.075;
    if (!reducedMotion.matches) {
      product.rotation.y = currentProgress * Math.PI * 1.8;
      product.rotation.x = 0.035;
      product.position.y = (desktopStoryEnabled ? -0.04 : -0.06) + Math.sin(currentProgress * Math.PI * 2) * 0.035;
    }
    renderer.render(scene, camera);
  }

  async function initThreeScene() {
    if (!canvas || !window.WebGLRenderingContext) return;

    try {
      // Load Three.js after scroll, layout and fallback behaviour are already live.
      THREE = await import(THREE_URL);
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
      camera.position.set(0, 0.05, 7.6);

      scene.add(new THREE.HemisphereLight(0xffffff, 0xd2c9bb, 2.0));
      const key = new THREE.DirectionalLight(0xffffff, 2.7);
      key.position.set(4, 5, 6);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xf1e7d5, 1.25);
      fill.position.set(-4, 1, 3);
      scene.add(fill);
      const rim = new THREE.DirectionalLight(0xffffff, 1.6);
      rim.position.set(1, 3, -4);
      scene.add(rim);

      product = makeProduct();
      scene.add(product);
      resizeScene();
      visual?.classList.add("is-ready");

      if (reducedMotion.matches) renderer.render(scene, camera);
      else renderLoop();
    } catch (error) {
      console.warn("EMBERFALL 3D model unavailable; retaining the CSS product fallback.", error);
      visual?.classList.remove("is-ready");
      if (canvas) canvas.hidden = true;
    }
  }

  async function initPointerMotion() {
    if (!visual || !stage || !desktopLayout.matches || reducedMotion.matches || pointerAnimatable) return;

    try {
      const { createAnimatable, utils } = await import(ANIME_URL);
      if (!desktopLayout.matches || reducedMotion.matches) return;

      let bounds = stage.getBoundingClientRect();
      const refreshBounds = () => {
        bounds = stage.getBoundingClientRect();
      };
      const productDrift = createAnimatable(visual, {
        x: 500,
        y: 500,
        ease: "out(3)",
      });
      pointerAnimatable = productDrift;

      const onMouseMove = (event) => {
        if (!desktopLayout.matches || reducedMotion.matches) return;
        const { width, height, left, top } = bounds;
        const halfWidth = width / 2;
        const halfHeight = height / 2;
        const x = utils.clamp(event.clientX - left - halfWidth, -halfWidth, halfWidth);
        const y = utils.clamp(event.clientY - top - halfHeight, -halfHeight, halfHeight);
        // Keep the movement deliberately restrained: this is depth, not a cursor-chasing card.
        productDrift.x((x / Math.max(1, halfWidth)) * 26);
        productDrift.y((y / Math.max(1, halfHeight)) * 17);
      };

      const reset = () => {
        productDrift.x(0);
        productDrift.y(0);
      };

      window.addEventListener("pointermove", onMouseMove, { passive: true });
      window.addEventListener("scroll", refreshBounds, { passive: true });
      window.addEventListener("resize", refreshBounds, { passive: true });
      window.addEventListener("blur", reset);
      pointerCleanup = () => {
        window.removeEventListener("pointermove", onMouseMove);
        window.removeEventListener("scroll", refreshBounds);
        window.removeEventListener("resize", refreshBounds);
        window.removeEventListener("blur", reset);
        productDrift.revert();
      };
    } catch (error) {
      // Cursor motion is optional; native scroll and the product scene remain fully functional.
      console.info("EMBERFALL pointer easing unavailable; keeping the standard product motion.", error);
    }
  }

  function initFinishPicker() {
    const swatches = [...document.querySelectorAll(".swatch")];
    const finishName = document.querySelector("#finish-name");

    swatches.forEach((button) => {
      button.addEventListener("click", () => {
        swatches.forEach((swatch) => {
          const selected = swatch === button;
          swatch.classList.toggle("is-selected", selected);
          swatch.setAttribute("aria-pressed", String(selected));
        });
        if (finishName) finishName.textContent = button.dataset.name || "Selected finish";
        if (finishMaterial && button.dataset.tone) finishMaterial.color.set(button.dataset.tone);
      });
    });
  }

  function initEnquiry() {
    const form = document.querySelector("#enquiry-form");
    const status = document.querySelector("#form-status");

    form?.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();
      const draft = "EMBERFALL — OBJECT 001 ENQUIRY\n\nName: " + name + "\nEmail: " + email + "\n\n" + message;

      try {
        await navigator.clipboard.writeText(draft);
        if (status) status.textContent = "Your enquiry has been copied. Paste it into your preferred email or message app to send.";
      } catch {
        if (status) status.textContent = "Clipboard access is unavailable in this browser. Select and copy your details manually; nothing has been sent.";
      }
    });
  }

  function onMotionChange() {
    updateLayoutMode();
    readScroll();
    if (reducedMotion.matches) {
      pointerCleanup?.();
      pointerCleanup = null;
      pointerAnimatable = null;
    } else if (desktopLayout.matches && !pointerAnimatable) {
      initPointerMotion();
    }
    if (renderer && scene && camera) {
      if (reducedMotion.matches) {
        cancelAnimationFrame(raf);
        renderer.render(scene, camera);
      } else if (!raf) {
        renderLoop();
      }
    }
  }

  // Install ordinary page scrolling before attempting to load the optional 3D library.
  updateLayoutMode();
  readScroll();
  window.addEventListener("scroll", readScroll, { passive: true });
  window.addEventListener("resize", () => {
    updateLayoutMode();
    readScroll();
  }, { passive: true });
  reducedMotion.addEventListener?.("change", onMotionChange);
  desktopLayout.addEventListener?.("change", () => {
    if (!desktopLayout.matches) {
      pointerCleanup?.();
      pointerCleanup = null;
      pointerAnimatable = null;
    } else if (!reducedMotion.matches) {
      initPointerMotion();
    }
  });

  initFinishPicker();
  initEnquiry();
  initPointerMotion();
  initThreeScene();

  window.addEventListener("pagehide", () => {
    cancelAnimationFrame(raf);
    pointerCleanup?.();
    resizeObserver?.disconnect();
    renderer?.dispose();
  }, { once: true });

  if (typeof ResizeObserver !== "undefined" && visual) {
    resizeObserver = new ResizeObserver(resizeScene);
    resizeObserver.observe(visual);
  }
})();