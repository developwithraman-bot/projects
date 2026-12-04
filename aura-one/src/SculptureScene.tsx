import { useEffect, useRef } from "react";
import * as THREE from "three";

type ScrollDetail = { progress: number; chapter: number; local: number };

type SculptShaderUniforms = {
  uTime: { value: number };
  uProgress: { value: number };
  uPointer: { value: THREE.Vector3 };
  uPointerActive: { value: number };
  uPointerVelocity: { value: THREE.Vector2 };
  uImpulse: { value: number };
  uTouchColor: { value: THREE.Color };
};

const palette = {
  backgrounds: [0xeee7db, 0xb95e43, 0x244b9c, 0x244c3e, 0xeee5d6].map((value) => new THREE.Color(value)),
  sculpture: [0xb95139, 0xe8b18e, 0xe8dfce, 0xd9bd86, 0xc65b3d].map((value) => new THREE.Color(value)),
  touch: [0xd36d50, 0xf1c4a7, 0xf0e8d8, 0xe4c994, 0xd56d4c].map((value) => new THREE.Color(value))
};

function smoothstep(edge0: number, edge1: number, value: number) {
  const x = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return x * x * (3 - 2 * x);
}

function samplePalette(colors: THREE.Color[], amount: number, target: THREE.Color) {
  const position = THREE.MathUtils.clamp(amount, 0, 0.9999) * (colors.length - 1);
  const index = Math.floor(position);
  return target.lerpColors(colors[index], colors[Math.min(index + 1, colors.length - 1)], position - index);
}

function createSculptureMaterial(uniforms: SculptShaderUniforms) {
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xb95139,
    metalness: 0.08,
    roughness: 0.27,
    clearcoat: 0.82,
    clearcoatRoughness: 0.18,
    sheen: 0.35,
    sheenColor: new THREE.Color(0xf2c1a0)
  });

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader.replace(
      "#include <common>",
      `#include <common>
      uniform float uTime;
      uniform float uProgress;
      uniform vec3 uPointer;
      uniform float uPointerActive;
      uniform vec2 uPointerVelocity;
      uniform float uImpulse;
      varying float vTouch;
      `
    );

    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      `vec3 transformed = vec3(position);
      vec3 direction = normalize(position);
      float longitude = atan(direction.y, direction.x);
      float latitude = acos(clamp(direction.z, -1.0, 1.0));

      // The original organic body folds into a continuous portal, then reforms.
      float portalMix = smoothstep(0.34, 0.53, uProgress) * (1.0 - smoothstep(0.61, 0.77, uProgress));
      float stretchMix = smoothstep(0.15, 0.34, uProgress) * (1.0 - smoothstep(0.39, 0.54, uProgress));
      float majorRadius = 1.16;
      float minorRadius = 0.43;
      vec3 portalPosition = vec3(
        (majorRadius + minorRadius * cos(latitude * 1.5)) * cos(longitude),
        (majorRadius + minorRadius * cos(latitude * 1.5)) * sin(longitude),
        minorRadius * sin(latitude * 1.5)
      );
      portalPosition *= 1.0 + 0.045 * sin(longitude * 5.0 + latitude * 3.0);
      transformed = mix(transformed, portalPosition, portalMix);
      transformed.y *= 1.0 + 0.76 * stretchMix;
      transformed.x *= 1.0 - 0.22 * stretchMix;

      float livingSurface = sin(position.x * 3.1 + uTime * 0.28)
        * sin(position.y * 2.7 - uTime * 0.19)
        * cos(position.z * 3.4 + uTime * 0.16);
      transformed += normal * livingSurface * 0.025;

      float pointerDistance = distance(position, uPointer);
      float influence = exp(-pointerDistance * 3.8) * uPointerActive;
      float ripple = sin(pointerDistance * 27.0 - uTime * 8.5)
        * exp(-pointerDistance * 2.2) * uImpulse;
      float velocityForce = clamp(length(uPointerVelocity), 0.0, 1.5);
      float displacement = influence * (0.20 + velocityForce * 0.13) + ripple * 0.095;
      transformed += normal * displacement;
      transformed += vec3(uPointerVelocity * influence * 0.12, 0.0);
      vTouch = clamp(influence + abs(ripple) * 0.65, 0.0, 1.0);`
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <common>",
      `#include <common>
      uniform vec3 uTouchColor;
      varying float vTouch;
      `
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `#include <opaque_fragment>
      gl_FragColor.rgb = mix(gl_FragColor.rgb, uTouchColor, clamp(vTouch * 0.34, 0.0, 0.34));`
    );
  };

  material.customProgramCacheKey = () => "shape-of-elsewhere-sculpture-v1";
  return material;
}

function createFragments(scene: THREE.Scene) {
  const group = new THREE.Group();
  const fragments: Array<{
    mesh: THREE.Mesh;
    origin: THREE.Vector3;
    scatter: THREE.Vector3;
    rotation: THREE.Euler;
    size: number;
  }> = [];
  const colors = [0xb95e43, 0xd7a77d, 0x244b9c, 0xd8bf91, 0x315d48];

  for (let index = 0; index < 16; index += 1) {
    const angle = (index / 16) * Math.PI * 2;
    const elevation = Math.sin(index * 2.13) * 0.86;
    const direction = new THREE.Vector3(Math.cos(angle), elevation, Math.sin(angle)).normalize();
    const origin = direction.clone().multiplyScalar(1.18);
    const scatter = new THREE.Vector3(
      Math.cos(angle) * (2.2 + (index % 3) * 0.42),
      elevation * 1.9 + Math.sin(index * 1.4) * 0.5,
      Math.sin(angle) * (1.4 + (index % 4) * 0.3)
    );
    const size = 0.13 + (index % 4) * 0.055;
    const material = new THREE.MeshPhysicalMaterial({
      color: colors[index % colors.length],
      roughness: 0.36 + (index % 3) * 0.12,
      metalness: 0.06,
      clearcoat: 0.55,
      transparent: true,
      opacity: 0
    });
    const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 1), material);
    mesh.position.copy(origin);
    mesh.scale.setScalar(0.001);
    mesh.castShadow = true;
    group.add(mesh);
    fragments.push({ mesh, origin, scatter, rotation: new THREE.Euler(index * 0.31, index * 0.57, index * 0.23), size });
  }
  scene.add(group);
  return { group, fragments };
}

function createPortal(scene: THREE.Scene) {
  const group = new THREE.Group();
  const materials = [0xf0dfc9, 0xe5a783, 0x8da8e0].map((color) =>
    new THREE.MeshPhysicalMaterial({
      color,
      metalness: 0.16,
      roughness: 0.28,
      clearcoat: 0.8,
      transparent: true,
      opacity: 0
    })
  );
  const rings: THREE.Mesh[] = [];
  for (let index = 0; index < 3; index += 1) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.55 + index * 0.26, 0.035 + index * 0.008, 14, 144),
      materials[index]
    );
    ring.position.z = -0.55 - index * 0.68;
    ring.rotation.x = (index - 1) * 0.12;
    ring.rotation.y = (index - 1) * 0.16;
    ring.scale.setScalar(0.8 + index * 0.13);
    group.add(ring);
    rings.push(ring);
  }
  scene.add(group);
  return { group, rings, materials };
}

function createWorldArchitecture(scene: THREE.Scene) {
  const group = new THREE.Group();
  const materials = [0x315d48, 0x8d9a72, 0xc9a66a].map((color) =>
    new THREE.MeshPhysicalMaterial({ color, roughness: 0.72, metalness: 0.02, clearcoat: 0.18, transparent: true, opacity: 0 })
  );

  for (let index = 0; index < 9; index += 1) {
    const height = 1.8 + (index % 4) * 0.62;
    const geometry = index % 2 === 0
      ? new THREE.CylinderGeometry(0.12, 0.42, height, 7, 1)
      : new THREE.IcosahedronGeometry(0.68 + (index % 3) * 0.12, 1);
    const mesh = new THREE.Mesh(geometry, materials[index % materials.length]);
    const side = index % 2 === 0 ? -1 : 1;
    mesh.position.set(side * (2.25 + (index % 3) * 0.55), -0.65 + (index % 4) * 0.37, -1.7 - (index % 3) * 0.7);
    mesh.rotation.set(index * 0.17, index * 0.32, index * 0.21);
    if (index % 2 === 1) mesh.scale.set(0.8, 1.25 + (index % 3) * 0.3, 0.72);
    mesh.castShadow = true;
    group.add(mesh);
  }

  scene.add(group);
  return { group, materials };
}

export default function SculptureScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: window.devicePixelRatio < 2,
        powerPreference: "high-performance"
      });
    } catch {
      host.classList.add("is-fallback");
      return;
    }

    const scene = new THREE.Scene();
    scene.background = palette.backgrounds[0].clone();
    scene.fog = new THREE.Fog(palette.backgrounds[0].clone(), 8, 22);

    const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 90);
    camera.position.set(0, 0.1, 6.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.15 : 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);
    host.classList.add("is-ready");

    const hemisphere = new THREE.HemisphereLight(0xfff4e6, 0x65594c, 2.15);
    scene.add(hemisphere);

    const keyLight = new THREE.DirectionalLight(0xffe6d1, 3.3);
    keyLight.position.set(-3.8, 5.2, 5.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x9caed5, 1.05);
    fillLight.position.set(4, 1.5, 2.5);
    scene.add(fillLight);

    const groundMaterial = new THREE.MeshStandardMaterial({ color: 0xded3c2, roughness: 0.84 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.78;
    ground.receiveShadow = true;
    scene.add(ground);

    const uniforms: SculptShaderUniforms = {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPointer: { value: new THREE.Vector3(10, 10, 10) },
      uPointerActive: { value: 0 },
      uPointerVelocity: { value: new THREE.Vector2() },
      uImpulse: { value: 0 },
      uTouchColor: { value: palette.touch[0].clone() }
    };
    const sculptureMaterial = createSculptureMaterial(uniforms);
    const sculpture = new THREE.Mesh(new THREE.IcosahedronGeometry(1.36, window.innerWidth < 760 ? 5 : 6), sculptureMaterial);
    sculpture.castShadow = true;
    sculpture.receiveShadow = true;
    scene.add(sculpture);

    const portal = createPortal(scene);
    const fragments = createFragments(scene);
    const architecture = createWorldArchitecture(scene);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const previousLocalPointer = new THREE.Vector3();
    const pointerLocal = new THREE.Vector3(10, 10, 10);
    let pointerActiveTarget = 0;
    let pointerKnown = false;
    let targetProgress = 0;
    let targetChapter = 0;
    let visible = true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    const currentBackground = palette.backgrounds[0].clone();
    const currentSculptureColor = palette.sculpture[0].clone();
    const currentTouchColor = palette.touch[0].clone();
    const groundTint = new THREE.Color(0x5b5449);
    const warmLight = new THREE.Color(0xffe4cb);
    const blueLight = new THREE.Color(0xd6e3ff);
    const botanicalFill = new THREE.Color(0xb7c7a0);
    const neutralFill = new THREE.Color(0x9caed5);
    const cameraWaypoints = [
      new THREE.Vector3(0, 0.08, 6.6),
      new THREE.Vector3(0.2, 0.12, 5.95),
      new THREE.Vector3(0, 0.02, 4.05),
      new THREE.Vector3(-0.42, 0.13, 6.35),
      new THREE.Vector3(0, 0.04, 6.15)
    ];

    const handleScroll = (event: Event) => {
      const detail = (event as CustomEvent<ScrollDetail>).detail;
      targetProgress = THREE.MathUtils.clamp(detail.progress, 0, 1);
      targetChapter = detail.chapter;
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.set((event.clientX / window.innerWidth) * 2 - 1, -(event.clientY / window.innerHeight) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObject(sculpture, false)[0];
      if (!hit) {
        if (pointerActiveTarget > 0) {
          window.dispatchEvent(new CustomEvent("elsewhere:hover", { detail: { active: false } }));
        }
        pointerActiveTarget = 0;
        pointerKnown = false;
        return;
      }
      sculpture.worldToLocal(pointerLocal.copy(hit.point));
      uniforms.uPointer.value.copy(pointerLocal);
      if (pointerKnown) {
        const delta = pointerLocal.clone().sub(previousLocalPointer);
        uniforms.uPointerVelocity.value.set(delta.x * 8, delta.y * 8);
      } else {
        uniforms.uPointerVelocity.value.set(0, 0);
      }
      previousLocalPointer.copy(pointerLocal);
      pointerKnown = true;
      pointerActiveTarget = 1;
      window.dispatchEvent(new CustomEvent("elsewhere:hover", { detail: { active: true } }));
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (pointerActiveTarget > 0) {
        uniforms.uImpulse.value = Math.min(1.5, uniforms.uImpulse.value + (event.pointerType === "touch" ? 1.05 : 0.82));
      }
    };

    const handlePointerLeave = () => {
      pointerActiveTarget = 0;
      pointerKnown = false;
      window.dispatchEvent(new CustomEvent("elsewhere:hover", { detail: { active: false } }));
    };

    const visibilityChange = () => { visible = document.visibilityState === "visible"; };
    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 760 ? 1.15 : 1.5));
    };

    window.addEventListener("elsewhere:scroll", handleScroll);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerLeave, { passive: true });
    window.addEventListener("blur", handlePointerLeave);
    document.addEventListener("visibilitychange", visibilityChange);
    window.addEventListener("resize", resize, { passive: true });

    renderer.setAnimationLoop(() => {
      const delta = Math.min(clock.getDelta(), 0.05);
      if (!visible) return;
      const elapsed = clock.elapsedTime;
      uniforms.uTime.value = elapsed;
      uniforms.uProgress.value += (targetProgress - uniforms.uProgress.value) * Math.min(1, delta * 4.2);
      uniforms.uPointerActive.value += (pointerActiveTarget - uniforms.uPointerActive.value) * Math.min(1, delta * 11);
      uniforms.uImpulse.value = Math.max(0, uniforms.uImpulse.value - delta * 1.2);
      uniforms.uPointerVelocity.value.multiplyScalar(Math.pow(0.08, delta));
      samplePalette(palette.backgrounds, uniforms.uProgress.value, currentBackground);
      samplePalette(palette.sculpture, uniforms.uProgress.value, currentSculptureColor);
      samplePalette(palette.touch, uniforms.uProgress.value, currentTouchColor);
      scene.background = currentBackground;
      (scene.fog as THREE.Fog).color.copy(currentBackground);
      groundMaterial.color.copy(currentBackground).lerp(groundTint, 0.19);
      sculptureMaterial.color.copy(currentSculptureColor);
      uniforms.uTouchColor.value.copy(currentTouchColor);
      sculptureMaterial.roughness = 0.24 + 0.13 * Math.sin(uniforms.uProgress.value * Math.PI);

      const cameraSegment = uniforms.uProgress.value * (cameraWaypoints.length - 1);
      const cameraIndex = Math.min(cameraWaypoints.length - 2, Math.floor(cameraSegment));
      const cameraFraction = cameraSegment - cameraIndex;
      const targetCamera = cameraWaypoints[cameraIndex].clone().lerp(cameraWaypoints[cameraIndex + 1], cameraFraction);
      camera.position.lerp(targetCamera, Math.min(1, delta * 2.8));
      camera.lookAt(0, 0.02, 0);

      const chapterOffset = targetChapter === 0 ? 0.34 : targetChapter === 4 ? 0.28 : 0.48;
      const targetX = window.innerWidth < 760 ? 0 : chapterOffset;
      sculpture.position.x += (targetX - sculpture.position.x) * Math.min(1, delta * 2.5);
      sculpture.rotation.y += ((uniforms.uProgress.value * 1.02 + (reducedMotion ? 0 : Math.sin(elapsed * 0.19) * 0.025)) - sculpture.rotation.y) * Math.min(1, delta * 2.3);
      sculpture.rotation.x += ((Math.sin(uniforms.uProgress.value * Math.PI * 2) * 0.08) - sculpture.rotation.x) * Math.min(1, delta * 2.2);
      sculpture.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 0.14) * 0.018;

      const portalOpacity = smoothstep(0.34, 0.47, uniforms.uProgress.value) * (1 - smoothstep(0.64, 0.76, uniforms.uProgress.value));
      portal.group.visible = portalOpacity > 0.006;
      portal.group.rotation.z = uniforms.uProgress.value * 0.2;
      portal.rings.forEach((ring, index) => {
        (ring.material as THREE.MeshPhysicalMaterial).opacity = portalOpacity * (0.62 - index * 0.1);
        ring.rotation.z += reducedMotion ? 0 : delta * (index % 2 === 0 ? 0.055 : -0.04);
      });

      const fragmentOpacity = smoothstep(0.59, 0.7, uniforms.uProgress.value) * (1 - smoothstep(0.83, 0.95, uniforms.uProgress.value));
      const reassembly = smoothstep(0.81, 0.97, uniforms.uProgress.value);
      fragments.group.visible = fragmentOpacity > 0.004 || reassembly > 0.02;
      fragments.fragments.forEach((fragment, index) => {
        const scatteredTarget = fragment.scatter.clone().add(new THREE.Vector3(0, reducedMotion ? 0 : Math.sin(elapsed * 0.55 + index) * 0.08, 0));
        const target = scatteredTarget.lerp(fragment.origin, reassembly);
        fragment.mesh.position.lerp(target, Math.min(1, delta * 2.7));
        fragment.mesh.rotation.x += reducedMotion ? 0 : delta * (0.13 + index * 0.002);
        fragment.mesh.rotation.y -= reducedMotion ? 0 : delta * (0.11 + index * 0.002);
        fragment.mesh.scale.setScalar(0.001 + fragmentOpacity * 0.98);
        (fragment.mesh.material as THREE.MeshPhysicalMaterial).opacity = fragmentOpacity;
      });

      const architectureOpacity = smoothstep(0.61, 0.73, uniforms.uProgress.value) * (1 - smoothstep(0.83, 0.96, uniforms.uProgress.value));
      architecture.group.visible = architectureOpacity > 0.005;
      architecture.materials.forEach((material, index) => {
        material.opacity = architectureOpacity * (0.82 - index * 0.08);
      });

      keyLight.color.lerpColors(warmLight, blueLight, smoothstep(0.34, 0.52, uniforms.uProgress.value));
      fillLight.intensity = 0.8 + smoothstep(0.36, 0.55, uniforms.uProgress.value) * 1.2;
      fillLight.color.copy(uniforms.uProgress.value > 0.58 && uniforms.uProgress.value < 0.86 ? botanicalFill : neutralFill);

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener("elsewhere:scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      document.removeEventListener("visibilitychange", visibilityChange);
      window.removeEventListener("resize", resize);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="sculpture-stage" ref={hostRef} aria-hidden="true">
      <div className="scene-fallback">
        <div className="fallback-orb" />
        <span>AN EXPERIMENT IN FORM</span>
      </div>
    </div>
  );
}
