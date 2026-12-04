import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { grainFragmentShader, grainVertexShader } from "./shaders/grain";

type ScrollDetail = { progress: number; chapter: number; local: number };

function createHeadphone() {
  const root = new THREE.Group();
  const graphite = new THREE.MeshPhysicalMaterial({ color: 0x171a1e, metalness: 0.82, roughness: 0.24, clearcoat: 0.8, clearcoatRoughness: 0.16 });
  const satin = new THREE.MeshStandardMaterial({ color: 0x626a72, metalness: 0.9, roughness: 0.28 });
  const cushion = new THREE.MeshStandardMaterial({ color: 0x08090b, metalness: 0.08, roughness: 0.94 });
  const accent = new THREE.MeshStandardMaterial({ color: 0xc8ff00, emissive: 0x5b7800, emissiveIntensity: 0.42, metalness: 0.48, roughness: 0.26 });
  const perforation = new THREE.MeshBasicMaterial({ color: 0x050607 });

  const band = new THREE.Group();
  const bandCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.1, -0.02, 0), new THREE.Vector3(-1.13, 0.62, 0),
    new THREE.Vector3(-0.88, 1.3, 0), new THREE.Vector3(-0.38, 1.67, 0),
    new THREE.Vector3(0, 1.72, 0), new THREE.Vector3(0.38, 1.67, 0),
    new THREE.Vector3(0.88, 1.3, 0), new THREE.Vector3(1.13, 0.62, 0),
    new THREE.Vector3(1.1, -0.02, 0)
  ]);
  band.add(new THREE.Mesh(new THREE.TubeGeometry(bandCurve, 128, 0.115, 24, false), graphite));
  const innerCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.0, 0.22, 0.03), new THREE.Vector3(-0.8, 1.0, 0.03),
    new THREE.Vector3(0, 1.48, 0.03), new THREE.Vector3(0.8, 1.0, 0.03),
    new THREE.Vector3(1.0, 0.22, 0.03)
  ]);
  band.add(new THREE.Mesh(new THREE.TubeGeometry(innerCurve, 96, 0.041, 12, false), satin));
  root.add(band);

  const leftCup = new THREE.Group();
  const rightCup = new THREE.Group();
  const makeCup = (cup: THREE.Group) => {
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.54, 0.34, 80, 1), graphite);
    shell.rotation.x = Math.PI / 2; cup.add(shell);
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.455, 0.455, 0.035, 80), satin);
    plate.rotation.x = Math.PI / 2; plate.position.z = 0.19; cup.add(plate);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.405, 80), graphite);
    face.position.z = 0.215; cup.add(face);
    const trim = new THREE.Mesh(new THREE.TorusGeometry(0.465, 0.022, 16, 96), accent);
    trim.position.z = 0.225; cup.add(trim);
    const cushionRing = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.092, 24, 80), cushion);
    cushionRing.position.z = -0.17; cup.add(cushionRing);
    const center = new THREE.Mesh(new THREE.CircleGeometry(0.12, 64), satin);
    center.position.z = 0.228; cup.add(center);

    // Fine acoustic perforations create a machined, tactile outer shell.
    for (let ring = 0; ring < 3; ring += 1) {
      const radius = 0.19 + ring * 0.065;
      const count = 12 + ring * 6;
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + ring * 0.17;
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), perforation);
        dot.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.232);
        cup.add(dot);
      }
    }
    for (let i = 0; i < 4; i += 1) {
      const screw = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 8), accent);
      const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
      screw.position.set(Math.cos(angle) * 0.34, Math.sin(angle) * 0.34, 0.236);
      cup.add(screw);
    }
  };
  makeCup(leftCup); makeCup(rightCup);
  leftCup.position.set(-1.1, -0.39, 0.04);
  rightCup.position.set(1.1, -0.39, 0.04);
  root.add(leftCup, rightCup);

  const makeArm = (x: number) => {
    const arm = new THREE.Group();
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.68, 24), satin);
    bar.position.y = 0.3; arm.add(bar);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.09, 24, 20), graphite);
    cap.position.y = 0.63; arm.add(cap);
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 48), accent);
    hinge.rotation.x = Math.PI / 2; hinge.position.set(0, 0.62, 0.02); arm.add(hinge);
    arm.position.set(x, 0.05, -0.015);
    return arm;
  };
  const leftArm = makeArm(-1.1);
  const rightArm = makeArm(1.1);
  root.add(leftArm, rightArm);

  const tech = new THREE.Group();
  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xc8ff00, transparent: true, opacity: 0.24 });
  [1.95, 2.25, 2.55].forEach((radius, index) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.006, 8, 160), ringMaterial);
    ring.rotation.x = index === 1 ? 0.22 : -0.12;
    ring.rotation.y = index === 2 ? 0.38 : 0;
    tech.add(ring);
  });
  tech.visible = false; root.add(tech);
  return { root, leftCup, rightCup, band, leftArm, rightArm, tech };
}

function createAtmosphere() {
  const group = new THREE.Group();
  const points: number[] = [];
  for (let i = 0; i < 260; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 3.1 + Math.random() * 3.4;
    points.push(Math.cos(angle) * radius, (Math.random() - 0.5) * 5.4, (Math.random() - 0.5) * 3.2 - 1.2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  const material = new THREE.PointsMaterial({
    color: 0xc8ff00, size: 0.012, transparent: true, opacity: 0.38,
    sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false
  });
  group.add(new THREE.Points(geometry, material));
  return group;
}

export default function HeadphoneScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 0, 7.8);
    const renderer = new THREE.WebGLRenderer({
      alpha: true, antialias: window.devicePixelRatio < 2, powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    // Desktop gets restrained bloom; mobile keeps a lean direct-render path.
    const composer = window.innerWidth > 760 ? new EffectComposer(renderer) : null;
    if (composer) {
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.55, 0.72, 0.72);
      bloom.threshold = 0.76; bloom.strength = 0.62; bloom.radius = 0.72;
      composer.addPass(bloom);
    }

    scene.add(new THREE.AmbientLight(0x9da8b4, 1.45));
    const key = new THREE.DirectionalLight(0xffffff, 3.5);
    key.position.set(-3.5, 5, 7); scene.add(key);
    const rim = new THREE.PointLight(0xc8ff00, 8, 12);
    rim.position.set(3.5, 1.3, 2.2); scene.add(rim);
    const coolFill = new THREE.PointLight(0x597aaf, 3.5, 11);
    coolFill.position.set(-4, -2, 1); scene.add(coolFill);
    const lowerBounce = new THREE.PointLight(0x6b7c54, 1.8, 10);
    lowerBounce.position.set(0, -3, 2); scene.add(lowerBounce);

    const product = createHeadphone();
    scene.add(product.root);
    let customModel: THREE.Group | null = null;
    let customLeftCup: THREE.Object3D | null = null;
    let customRightCup: THREE.Object3D | null = null;
    let customBand: THREE.Object3D | null = null;
    let customLeftBase: THREE.Vector3 | null = null;
    let customRightBase: THREE.Vector3 | null = null;
    let customBandBase: THREE.Vector3 | null = null;
    new GLTFLoader().load("/models/aura-one.glb", (gltf) => {
      customModel = gltf.scene;
      customModel.position.set(1.05, 0.02, 0);
      customModel.scale.setScalar(1);
      customLeftCup = customModel.getObjectByName("Cup_L") ?? null;
      customRightCup = customModel.getObjectByName("Cup_R") ?? null;
      customBand = customModel.getObjectByName("Headband") ?? null;
      customLeftBase = customLeftCup?.position.clone() ?? null;
      customRightBase = customRightCup?.position.clone() ?? null;
      customBandBase = customBand?.position.clone() ?? null;
      scene.add(customModel);
      product.root.visible = false;
    }, undefined, () => {
      // The procedural Three.js model stays visible when the optional GLB is not present.
    });
    const atmosphere = createAtmosphere();
    scene.add(atmosphere);
    const grain = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 12),
      new THREE.ShaderMaterial({
        vertexShader: grainVertexShader, fragmentShader: grainFragmentShader,
        uniforms: { uTime: { value: 0 }, uOpacity: { value: 0.024 } },
        transparent: true, depthTest: false, depthWrite: false
      })
    );
    grain.position.z = 2.4; grain.renderOrder = 10; scene.add(grain);

    let targetProgress = 0;
    let targetChapter = 0;
    let targetLocal = 0;
    let animationId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleScroll = (event: Event) => {
      const detail = (event as CustomEvent<ScrollDetail>).detail;
      targetProgress = detail.progress;
      targetChapter = detail.chapter;
      targetLocal = detail.local;
    };
    window.addEventListener("aura:scroll", handleScroll);
    const observer = new IntersectionObserver(([entry]) => { isVisible = entry.isIntersecting; });
    observer.observe(host);

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.position.z = width < 720 ? 8.6 : 7.8;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 720 ? 1.2 : 1.65));
      composer?.setSize(width, height);
    };
    window.addEventListener("resize", resize, { passive: true });

    const animate = () => {
      animationId = window.requestAnimationFrame(animate);
      if (!isVisible) return;
      const elapsed = clock.getElapsedTime();
      const mobile = window.innerWidth < 720;
      const desiredX = mobile ? 0.08 : targetChapter === 0 ? 1.3 : targetChapter === 6 ? 1.0 : 1.05;
      const cameraZ = targetChapter === 1 ? 7.05 : targetChapter === 4 ? 8.15 : targetChapter === 6 ? 7.35 : 7.8;
      const cameraX = targetChapter === 2 ? -0.18 : targetChapter === 3 ? 0.12 : 0;
      const cameraY = targetChapter === 5 ? 0.14 : targetChapter === 1 ? -0.08 : 0;
      camera.position.z += (cameraZ - camera.position.z) * 0.035;
      camera.position.x += (cameraX - camera.position.x) * 0.035;
      camera.position.y += (cameraY - camera.position.y) * 0.035;
      camera.lookAt(0, 0, 0);
      rim.position.x += ((targetChapter === 2 ? -3.5 : 3.5) - rim.position.x) * 0.025;
      rim.intensity += ((targetChapter === 2 ? 10 : targetChapter === 3 ? 5 : 8) - rim.intensity) * 0.025;
      const explode = targetChapter === 1 ? Math.sin(Math.max(0, Math.min(1, targetLocal)) * Math.PI) : 0;
      if (customModel) {
        customModel.position.x += (desiredX - customModel.position.x) * 0.035;
        customModel.position.y += ((targetChapter === 6 ? -0.08 : 0.02) - customModel.position.y) * 0.035;
        customModel.rotation.y += ((-0.38 + targetProgress * Math.PI * 1.42) - customModel.rotation.y) * 0.035;
        customModel.rotation.x += ((Math.sin(targetProgress * Math.PI * 2) * 0.11) - customModel.rotation.x) * 0.035;
        customModel.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 0.38) * 0.018;
        if (customLeftCup && customLeftBase) customLeftCup.position.x = customLeftBase.x - explode * 0.58;
        if (customRightCup && customRightBase) customRightCup.position.x = customRightBase.x + explode * 0.58;
        if (customBand && customBandBase) customBand.position.y = customBandBase.y + explode * 0.28;
      } else {
        product.root.position.x += (desiredX - product.root.position.x) * 0.035;
        product.root.position.y += ((targetChapter === 6 ? -0.08 : 0.02) - product.root.position.y) * 0.035;
        product.root.rotation.y += ((-0.38 + targetProgress * Math.PI * 1.42) - product.root.rotation.y) * 0.035;
        product.root.rotation.x += ((Math.sin(targetProgress * Math.PI * 2) * 0.11) - product.root.rotation.x) * 0.035;
        product.root.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 0.38) * 0.018;
      }
      product.leftCup.position.x += (-1.1 - explode * 0.76 - product.leftCup.position.x) * 0.1;
      product.rightCup.position.x += (1.1 + explode * 0.76 - product.rightCup.position.x) * 0.1;
      product.band.position.y += (explode * 0.32 - product.band.position.y) * 0.1;
      product.leftArm.position.x += (-1.1 - explode * 0.26 - product.leftArm.position.x) * 0.1;
      product.rightArm.position.x += (1.1 + explode * 0.26 - product.rightArm.position.x) * 0.1;

      product.tech.visible = targetChapter === 2;
      product.tech.rotation.z = elapsed * 0.055;
      product.tech.scale.setScalar(1 + Math.sin(elapsed * 1.3) * 0.018);
      atmosphere.rotation.y = reducedMotion ? 0 : elapsed * 0.012;
      atmosphere.rotation.x = Math.sin(elapsed * 0.08) * 0.035;
      (grain.material as THREE.ShaderMaterial).uniforms.uTime.value = elapsed;
      if (composer) composer.render();
      else renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("aura:scroll", handleScroll);
      window.removeEventListener("resize", resize);
      observer.disconnect();
      composer?.dispose();
      renderer.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      if (host.contains(renderer.domElement)) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="headphone-stage" ref={hostRef} aria-hidden="true"><span className="stage-aura" /></div>;
}