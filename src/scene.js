import * as THREE from "three";

// The CSS artwork remains visible until the first successful WebGL render.
export function createHeroScene(container) {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(pointer: fine)");
  const canvas = document.createElement("canvas");
  canvas.className = "hero-canvas";
  canvas.setAttribute("aria-hidden", "true");

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
  } catch {
    return () => {};
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 50);
  camera.position.set(0, 0, 7.8);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, finePointer.matches ? 1.75 : 1.25));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  scene.add(new THREE.AmbientLight(0xa8c7dc, 1.6));
  const key = new THREE.DirectionalLight(0xe8ffd1, 3.5);
  key.position.set(-3, 4, 5);
  scene.add(key);
  const cyan = new THREE.PointLight(0x76e5e8, 32, 14);
  cyan.position.set(3, 1, 3);
  scene.add(cyan);
  const violet = new THREE.PointLight(0xa68cff, 35, 14);
  violet.position.set(-3, -2, 2);
  scene.add(violet);

  const sculpture = new THREE.Group();
  scene.add(sculpture);
  const outline = new THREE.Shape();
  const points = [
    [-0.82, -1],
    [-0.82, 1],
    [-0.42, 1],
    [-0.42, 0.23],
    [0.42, 0.23],
    [0.42, 1],
    [0.82, 1],
    [0.82, -1],
    [0.42, -1],
    [0.42, -0.23],
    [-0.42, -0.23],
    [-0.42, -1],
  ];
  points.forEach(([x, y], i) => (i ? outline.lineTo(x, y) : outline.moveTo(x, y)));
  outline.closePath();
  const letter = new THREE.Mesh(
    new THREE.ExtrudeGeometry(outline, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.095,
      bevelSize: 0.085,
      bevelSegments: 5,
      steps: 1,
    }),
    new THREE.MeshPhysicalMaterial({
      color: 0xb9f76a,
      metalness: 0.38,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.18,
    }),
  );
  letter.position.z = -0.21;
  sculpture.add(letter);

  const backing = new THREE.Mesh(
    new THREE.ExtrudeGeometry(outline, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.055,
      bevelSegments: 3,
      steps: 1,
    }),
    new THREE.MeshPhysicalMaterial({
      color: 0x385c62,
      metalness: 0.65,
      roughness: 0.24,
      clearcoat: 0.8,
    }),
  );
  backing.position.z = -0.36;
  backing.scale.set(1.035, 1.035, 1);
  sculpture.add(backing);
  const engravingMaterial = new THREE.MeshBasicMaterial({
    color: 0xe8ffd1,
    transparent: true,
    opacity: 0.55,
  });
  const engravingGeometry = new THREE.BoxGeometry(0.19, 0.012, 0.006);
  for (const x of [-0.62, 0.62]) {
    for (const y of [0.78, 0.71, 0.64]) {
      const engraving = new THREE.Mesh(engravingGeometry, engravingMaterial);
      engraving.position.set(x, y, 0.307);
      sculpture.add(engraving);
    }
  }

  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(1.55, 48, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0x76e5e8,
      transparent: true,
      opacity: 0.085,
      metalness: 0.1,
      roughness: 0.25,
      depthWrite: false,
    }),
  );
  sculpture.add(halo);

  const orbitGroup = new THREE.Group();
  scene.add(orbitGroup);
  const orbitMaterial = new THREE.MeshBasicMaterial({
    color: 0x76e5e8,
    transparent: true,
    opacity: 0.38,
  });
  [2.02, 2.38].forEach((radius, i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.008, 8, 160), orbitMaterial);
    ring.rotation.set(1.05 + i * 0.19, -0.23 + i * 0.13, -0.28);
    orbitGroup.add(ring);
  });
  const beadMaterial = new THREE.MeshStandardMaterial({
    color: 0xc9fa65,
    emissive: 0x36520c,
    metalness: 0.3,
    roughness: 0.3,
  });
  const beadGeometry = new THREE.SphereGeometry(0.055, 16, 12);
  for (const [x, y, z] of [
    [-1.75, 0.55, -0.7],
    [1.9, -0.48, 0.8],
    [0.7, 1.2, -0.8],
  ]) {
    const bead = new THREE.Mesh(beadGeometry, beadMaterial);
    bead.position.set(x, y, z);
    orbitGroup.add(bead);
  }

  container.prepend(canvas);
  const controls = container.querySelector(".scene-controls");
  const pauseButton = controls.querySelector('[data-scene="pause"]');
  let paused = false,
    visible = true,
    lost = false,
    frame = 0,
    lastTime = 0;
  let targetX = 0,
    targetY = -0.25,
    rotationX = 0,
    rotationY = -0.25;
  let dragging = false,
    lastX = 0,
    lastY = 0,
    turn = 0;

  function wake() {
    if (!frame && visible && !lost && !document.hidden) frame = requestAnimationFrame(render);
  }
  function render(time) {
    frame = 0;
    if (!visible || lost || document.hidden) return;
    if (!finePointer.matches && lastTime && time - lastTime < 33 && !preference.matches) {
      wake();
      return;
    }
    const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
    lastTime = time;
    const moving = !paused && !preference.matches;
    if (moving && !dragging) turn += dt * 0.22;
    const desiredY = targetY + Math.sin(turn) * 0.22;
    const ease = preference.matches ? 1 : 1 - Math.exp(-Math.max(dt, 0.016) * 9);
    rotationX += (targetX - rotationX) * ease;
    rotationY += (desiredY - rotationY) * ease;
    sculpture.rotation.set(rotationX, rotationY, -0.06);
    orbitGroup.rotation.z = moving ? Math.sin(turn * 0.45) * 0.045 : 0;
    renderer.render(scene, camera);
    container.classList.add("webgl-ready");
    if (moving || Math.abs(targetX - rotationX) + Math.abs(desiredY - rotationY) > 0.001) wake();
    else lastTime = 0;
  }
  function resize() {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    camera.aspect = width / height;
    camera.position.z = 7.8 * Math.max(1, 0.95 / camera.aspect);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    wake();
  }
  function down(event) {
    if (event.button !== 0) return;
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add("dragging");
  }
  function move(event) {
    if (dragging) {
      targetY += (event.clientX - lastX) * 0.012;
      targetX = Math.max(-0.7, Math.min(0.7, targetX + (event.clientY - lastY) * 0.009));
      lastX = event.clientX;
      lastY = event.clientY;
    } else if (finePointer.matches && !preference.matches) {
      const rect = container.getBoundingClientRect();
      targetY = -0.25 + ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
      targetX = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;
    }
    wake();
  }
  function up() {
    dragging = false;
    canvas.classList.remove("dragging");
  }
  function leave() {
    if (!dragging) {
      targetX = 0;
      targetY = -0.25;
      wake();
    }
  }
  function control(event) {
    const button = event.target.closest("[data-scene]");
    if (!button) return;
    const action = button.dataset.scene;
    if (action === "pause") {
      paused = !paused;
      pauseButton.setAttribute("aria-pressed", String(paused));
      pauseButton.textContent = paused ? "▶" : "Ⅱ";
      pauseButton.dataset.paused = String(paused);
    } else {
      targetY += action === "left" ? -0.45 : 0.45;
    }
    wake();
  }
  function visibility() {
    lastTime = 0;
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else wake();
  }
  function motionChange() {
    lastTime = 0;
    wake();
  }
  function contextLost(event) {
    event.preventDefault();
    lost = true;
    cancelAnimationFrame(frame);
    frame = 0;
    container.classList.remove("webgl-ready");
  }
  function contextRestored() {
    lost = false;
    resize();
  }

  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("webglcontextlost", contextLost);
  canvas.addEventListener("webglcontextrestored", contextRestored);
  controls.addEventListener("click", control);
  document.addEventListener("visibilitychange", visibility);
  preference.addEventListener("change", motionChange);
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(container);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    lastTime = 0;
    if (visible) wake();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });
  visibilityObserver.observe(container);
  resize();

  return () => {
    cancelAnimationFrame(frame);
    sizeObserver.disconnect();
    visibilityObserver.disconnect();
    document.removeEventListener("visibilitychange", visibility);
    preference.removeEventListener("change", motionChange);
    controls.removeEventListener("click", control);
    const geometries = new Set(),
      materials = new Set();
    scene.traverse((object) => {
      if (object.geometry) geometries.add(object.geometry);
      if (object.material) materials.add(object.material);
    });
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
    renderer.dispose();
    canvas.remove();
    container.classList.remove("webgl-ready");
  };
}
