// Basic utilities
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// Dynamic year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

// Smooth scroll for in-page nav links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({
      top,
      behavior: "smooth",
    });
  });
});

// Hero 3D canvas using three.js (via CDN)
const initHeroScene = async () => {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  try {
    const THREE = await import(
      "https://unpkg.com/three@0.160.0/build/three.module.js"
    );

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020617, 0.24);

    const camera = new THREE.PerspectiveCamera(
      52,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      100
    );
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x020617, 1);

    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      if (clientWidth === 0 || clientHeight === 0) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    };

    resize();
    window.addEventListener("resize", resize);

    const group = new THREE.Group();
    scene.add(group);

    // Star field (background points)
    const starCount = 900;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const radius = THREE.MathUtils.randFloat(3, 12);
      const theta = THREE.MathUtils.randFloatSpread(360) * (Math.PI / 180);
      const phi = THREE.MathUtils.randFloat(0.15, Math.PI - 0.15);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      starPositions[i * 3] = x;
      starPositions[i * 3 + 1] = y;
      starPositions[i * 3 + 2] = z;

      const t = Math.random();
      starColors[i * 3] = 0.4 + t * 0.3;
      starColors[i * 3 + 1] = 0.6 + t * 0.25;
      starColors[i * 3 + 2] = 1;
    }

    starGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3)
    );
    starGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(starColors, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
      size: 0.02,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // Constellation sphere (hero object)
    const nodeCount = 450;
    const nodeGeometry = new THREE.BufferGeometry();
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeColors = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      const radius = 2.2;
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;

      const edge = Math.abs(z / radius);
      nodeColors[i * 3] = 0.85 + 0.15 * edge;
      nodeColors[i * 3 + 1] = 0.85;
      nodeColors[i * 3 + 2] = 0.9 + 0.1 * (1 - edge);
    }

    nodeGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(nodePositions, 3)
    );
    nodeGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(nodeColors, 3)
    );

    const nodeMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.98,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const sphere = new THREE.Points(nodeGeometry, nodeMaterial);
    group.add(sphere);

    // Glowing ring orbit
    const ringGeometry = new THREE.TorusGeometry(1.85, 0.02, 24, 240);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 3;
    ring.rotation.y = Math.PI / 9;
    group.add(ring);

    // Small orbiting node
    const orbGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const orbMat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.9,
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    group.add(orb);

    // Interaction: orbit + gentle camera parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0.3;
    let targetRotY = -0.4;

    const updatePointer = (xNorm, yNorm) => {
      mouseX = clamp(xNorm, -1, 1);
      mouseY = clamp(yNorm, -1, 1);
      targetRotY = -0.5 + mouseX * 0.45;
      targetRotX = 0.35 + mouseY * 0.35;
    };

    const onPointerMove = (event) => {
      const bounds = canvas.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      const xNorm = x * 2 - 1;
      const yNorm = y * 2 - 1;
      updatePointer(xNorm, yNorm);
    };

    window.addEventListener("pointermove", onPointerMove);

    let t = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      t += 0.01;

      group.rotation.y += (targetRotY - group.rotation.y) * 0.04;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.04;

      stars.rotation.y += 0.0006;

      const orbitRadius = 2.3;
      orb.position.set(
        orbitRadius * Math.cos(t * 1.6),
        0.6 * Math.sin(t * 1.2),
        orbitRadius * Math.sin(t * 1.6)
      );

      const parallaxX = mouseX * 0.2;
      const parallaxY = mouseY * 0.12;
      camera.position.x += (parallaxX - camera.position.x) * 0.04;
      camera.position.y += (-parallaxY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();
  } catch (error) {
    console.warn("Falling back: WebGL scene init failed", error);
  }
};

initHeroScene();

