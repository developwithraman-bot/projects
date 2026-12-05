import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.179.1/build/three.module.js";

const canvas = document.querySelector("#product-canvas");
const visual = document.querySelector(".product-visual");
const story = document.querySelector(".story");
const heroPanel = document.querySelector('[data-panel="hero"]');
const chapters = [...document.querySelectorAll(".story-copy")];
const progressBar = document.querySelector("#progress-bar");
const chapterCount = document.querySelector("#chapter-count");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let renderer;
let scene;
let camera;
let product;
let materialCore;
let frame = 0;
let resizeObserver;
let scrollProgress = 0;
let targetProgress = 0;
let pointerX = 0;
let pointerY = 0;
let targetPointerX = 0;
let targetPointerY = 0;
let activePanel = -1;

function makeProduct() {
  const group = new THREE.Group();
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf0ece3,
    metalness: 0.04,
    roughness: 0.17,
    transmission: 0.22,
    thickness: 0.42,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    transparent: true,
    opacity: 0.92,
  });
  const profile = [
    new THREE.Vector2(0, -1.34),
    new THREE.Vector2(0.68, -1.34),
    new THREE.Vector2(0.79, -1.22),
    new THREE.Vector2(0.82, -1.02),
    new THREE.Vector2(0.82, 0.48),
    new THREE.Vector2(0.78, 0.68),
    new THREE.Vector2(0.64, 0.81),
    new THREE.Vector2(0.33, 0.87),
    new THREE.Vector2(0.3, 1.1),
    new THREE.Vector2(0, 1.1),
  ];

  const vessel = new THREE.Mesh(new THREE.LatheGeometry(profile, 80), glassMaterial);
  vessel.position.y = -0.08;
  vessel.castShadow = true;
  vessel.receiveShadow = true;
  group.add(vessel);

  materialCore = new THREE.MeshStandardMaterial({ color: 0xc7b59b, roughness: 0.24, metalness: 0.02 });
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.755, 0.755, 1.42, 80, 1, true), materialCore);
  core.position.y = -0.24;
  group.add(core);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.2, 64),
    new THREE.MeshStandardMaterial({ color: 0xc8c5bd, metalness: 0.72, roughness: 0.23 }),
  );
  collar.position.y = 1.17;
  group.add(collar);

  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.33, 0.33, 0.4, 64),
    new THREE.MeshStandardMaterial({ color: 0xd8d5cd, metalness: 0.72, roughness: 0.2 }),
  );
  cap.position.y = 1.47;
  cap.castShadow = true;
  group.add(cap);

  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(1.17, 0.56),
    new THREE.MeshStandardMaterial({ color: 0xf4f1e9, roughness: 0.88 }),
  );
  label.position.set(0, -0.12, 0.824);
  group.add(label);

  const rule = new THREE.Mesh(
    new THREE.PlaneGeometry(0.78, 0.012),
    new THREE.MeshBasicMaterial({ color: 0xb8a78f }),
  );
  rule.position.set(0, -0.33, 0.83);
  group.add(rule);

  const base = new THREE.Mesh(
    new THREE.CircleGeometry(1.05, 64),
    new THREE.MeshBasicMaterial({ color: 0x77736b, transparent: true, opacity: 0.1, depthWrite: false }),
  );
  base.rotation.x = -Math.PI / 2;
  base.scale.set(1.15, 0.52, 1);
  base.position.y = -1.37;
  group.add(base);

  return group;
}

function initScene() {
  if (!canvas || !window.WebGLRenderingContext) return false;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
    camera.position.set(0, 0.08, 6.9);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xd4cec3, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.5);
    key.position.set(4, 5, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xe8e1d4, 1.45);
    rim.position.set(-4, 1, -3);
    scene.add(rim);
    const top = new THREE.PointLight(0xffffff, 34, 18, 2);
    top.position.set(0, 4, 2);
    scene.add(top);

    product = makeProduct();
    scene.add(product);
    resizeObserver = new ResizeObserver(resizeScene);
    resizeObserver.observe(visual);
    resizeScene();
    visual?.classList.add("is-ready");
    return true;
  } catch (error) {
    console.warn("EMBERFALL 3D scene unavailable; using the lightweight product fallback.", error);
    canvas.hidden = true;
    visual?.classList.remove("is-ready");
    return false;
  }
}

function resizeScene() {
  if (!renderer || !camera || !visual) return;
  const width = visual.clientWidth || window.innerWidth;
  const height = visual.clientHeight || window.innerHeight;
  camera.aspect = width / height;
  camera.position.z = width < 760 ? 7.8 : 6.9;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
  if (product) {
    const compact = width < 760;
    product.scale.setScalar(compact ? 0.78 : 0.98);
    product.position.x = compact ? 0 : 0.78;
    product.position.y = compact ? -0.2 : -0.02;
  }
}

function setActivePanel(next) {
  if (next === activePanel) return;
  activePanel = next;
  heroPanel?.classList.toggle("is-active", next === -1);
  chapters.forEach((panel, index) => panel.classList.toggle("is-active", index === next));
  if (chapterCount) chapterCount.textContent = next < 0 ? "INTRODUCTION / 04" : "CHAPTER " + String(next + 1).padStart(2, "0") + " / 04";
}

function readScroll() {
  if (!story || reduceMotion.matches) return;
  const rect = story.getBoundingClientRect();
  const distance = Math.max(1, story.offsetHeight - window.innerHeight);
  targetProgress = THREE.MathUtils.clamp(-rect.top / distance, 0, 1);
  const chapter = Math.floor(targetProgress * 5) - 1;
  setActivePanel(chapter < 0 ? -1 : Math.min(3, chapter));
  if (progressBar) progressBar.style.width = (targetProgress * 100) + "%";
}

function animate() {
  frame = requestAnimationFrame(animate);
  if (!renderer || !scene || !camera || !product) return;

  if (reduceMotion.matches) {
    scrollProgress = 0;
    pointerX = 0;
    pointerY = 0;
  } else {
    scrollProgress += (targetProgress - scrollProgress) * 0.085;
    pointerX += (targetPointerX - pointerX) * 0.035;
    pointerY += (targetPointerY - pointerY) * 0.035;
  }

  product.rotation.y = scrollProgress * Math.PI * 2.05 + pointerX * 0.12;
  product.rotation.x = 0.06 + Math.sin(scrollProgress * Math.PI * 2) * 0.06 + pointerY * 0.08;
  const scale = 0.98 + Math.sin(scrollProgress * Math.PI) * 0.055;
  product.scale.setScalar((window.innerWidth < 760 ? 0.78 : 0.98) * scale);
  product.position.y = (window.innerWidth < 760 ? -0.2 : -0.02) + Math.sin(scrollProgress * Math.PI * 2) * 0.08;
  renderer.render(scene, camera);
}

function onPointerMove(event) {
  if (reduceMotion.matches || window.innerWidth < 760) return;
  targetPointerX = (event.clientX / window.innerWidth - 0.5) * 2;
  targetPointerY = (event.clientY / window.innerHeight - 0.5) * 2;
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
      if (materialCore && button.dataset.tone) materialCore.color.set(button.dataset.tone);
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

function onMotionPreferenceChange() {
  if (reduceMotion.matches) {
    cancelAnimationFrame(frame);
    targetProgress = 0;
    scrollProgress = 0;
    pointerX = 0;
    pointerY = 0;
    setActivePanel(-1);
    if (progressBar) progressBar.style.width = "0%";
    if (renderer && scene && camera) renderer.render(scene, camera);
  } else {
    readScroll();
    cancelAnimationFrame(frame);
    animate();
  }
}

if (initScene()) {
  readScroll();
  if (reduceMotion.matches) renderer.render(scene, camera);
  else animate();
  window.addEventListener("scroll", readScroll, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("resize", resizeScene, { passive: true });
  reduceMotion.addEventListener?.("change", onMotionPreferenceChange);
  window.addEventListener("pagehide", () => {
    cancelAnimationFrame(frame);
    resizeObserver?.disconnect();
    renderer?.dispose();
  }, { once: true });
} else {
  visual?.classList.remove("is-ready");
  setActivePanel(-1);
  if (story) story.style.height = "auto";
}

initFinishPicker();
initEnquiry();
