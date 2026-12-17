/* ============================================================
   NEXIS 07 — Real-Time WebGL 3D Hero Animation (Three.js)
   Deconstructed Orbit -> Smooth Assembly into 3D Digital Product
   ============================================================ */

(function () {
  const container = document.getElementById('hero3dStage');
  if (!container || typeof THREE === 'undefined') return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 0.25, 6.4);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.domElement.className = 'hero-3d-canvas';
  container.prepend(renderer.domElement);

  function resize() {
    const w = container.clientWidth || 560;
    const h = container.clientHeight || 470;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', resize);
  resize();

  // Studio Lighting (Warm Champagne Gold + Amber Rim + Ivory Fill)
  const ambient = new THREE.AmbientLight(0xf4efe6, 0.55);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffe0a6, 2.2);
  keyLight.position.set(4, 5, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd4aa63, 2.4);
  rimLight.position.set(-4.5, 2.5, -3);
  scene.add(rimLight);

  const coreLight = new THREE.PointLight(0xe09f3e, 3.2, 12);
  coreLight.position.set(0, 0, 0.4);
  scene.add(coreLight);

  // Shared Materials
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4aa63,
    metalness: 0.88,
    roughness: 0.22
  });

  const amberGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3a857,
    metalness: 0.1,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    transparent: true,
    opacity: 0.88
  });

  const darkObsidianMat = new THREE.MeshStandardMaterial({
    color: 0x161412,
    metalness: 0.35,
    roughness: 0.42
  });

  const ivoryCoverMat = new THREE.MeshStandardMaterial({
    color: 0xf1eadc,
    metalness: 0.12,
    roughness: 0.48
  });

  const pagesEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xe5dccb,
    metalness: 0.05,
    roughness: 0.78
  });

  // Procedural Canvas Texture Helpers (Zero external texture requests!)
  function makeBookCoverTexture(bg, fg, accent, titleTop, titleMain, subtitle) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 680;
    const ctx = c.getContext('2d');

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, c.width, c.height);

    // Subtle double editorial frame
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, c.width - 56, c.height - 56);
    ctx.lineWidth = 1;
    ctx.strokeRect(38, 38, c.width - 76, c.height - 76);

    ctx.fillStyle = accent;
    ctx.font = '600 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(titleTop, c.width / 2, 110);

    ctx.fillStyle = fg;
    ctx.font = '700 54px Georgia, serif';
    const words = titleMain.split('\n');
    words.forEach((line, idx) => {
      ctx.fillText(line, c.width / 2, 275 + idx * 66);
    });

    ctx.fillStyle = accent;
    ctx.fillRect(c.width / 2 - 45, 420, 90, 3);

    ctx.fillStyle = fg;
    ctx.globalAlpha = 0.75;
    ctx.font = '500 20px sans-serif';
    ctx.fillText(subtitle, c.width / 2, 475);
    ctx.globalAlpha = 1;

    ctx.fillStyle = accent;
    ctx.font = '700 18px sans-serif';
    ctx.fillText('EDITION 2026  •  PDF HD', c.width / 2, 600);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeTabletTexture(isLaptop) {
    const c = document.createElement('canvas');
    c.width = isLaptop ? 640 : 420;
    c.height = isLaptop ? 400 : 540;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#0d0c0a';
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.strokeStyle = 'rgba(212, 170, 99, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, c.width - 32, c.height - 32);

    ctx.fillStyle = '#d4aa63';
    ctx.font = '700 20px sans-serif';
    ctx.fillText(isLaptop ? 'NEXIS MASTERCLASS • HD' : 'NEXIS.PDF', 38, 60);

    // Draw clean UI blocks / video timeline
    ctx.fillStyle = '#1b1814';
    ctx.fillRect(38, 86, c.width - 76, isLaptop ? 185 : 150);

    // Play circle or chart
    ctx.beginPath();
    ctx.arc(c.width / 2, isLaptop ? 178 : 160, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#d4aa63';
    ctx.fill();

    ctx.fillStyle = '#0d0c0a';
    ctx.beginPath();
    ctx.moveTo(c.width / 2 - 7, (isLaptop ? 178 : 160) - 11);
    ctx.lineTo(c.width / 2 + 13, isLaptop ? 178 : 160);
    ctx.lineTo(c.width / 2 - 7, (isLaptop ? 178 : 160) + 11);
    ctx.closePath();
    ctx.fill();

    // Progress bars
    ctx.fillStyle = '#2d2821';
    ctx.fillRect(38, isLaptop ? 295 : 265, c.width - 76, 10);
    ctx.fillStyle = '#d4aa63';
    ctx.fillRect(38, isLaptop ? 295 : 265, (c.width - 76) * 0.62, 10);

    ctx.fillStyle = 'rgba(244,239,230,0.6)';
    for (let i = 0; i < 3; i++) {
      ctx.fillRect(38, (isLaptop ? 326 : 305) + i * 24, (c.width - 76) * (0.85 - i * 0.16), 8);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Build 3 Assembled 3D Products (Exhibits 01, 02, 03)
  const productRoot = new THREE.Group();
  scene.add(productRoot);

  // Exhibit 01: Luxury Matte-Black Hardcover Book + Floating Glass Tablet
  function buildExhibit01() {
    const group = new THREE.Group();

    const bookGroup = new THREE.Group();
    const coverTex = makeBookCoverTexture('#12100e', '#f4efe6', '#d4aa63', 'NEXIS', 'DIGITAL\nEMPIRE', 'GUIDES PDF & KITS');
    const coverFaceMat = new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.36, metalness: 0.25 });

    const bookCore = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.92, 0.24), [
      pagesEdgeMat, // right
      goldMat,      // spine
      pagesEdgeMat, // top
      pagesEdgeMat, // bottom
      coverFaceMat, // front
      darkObsidianMat // back
    ]);
    bookGroup.add(bookCore);
    bookGroup.position.set(-0.36, 0.05, 0.12);
    bookGroup.rotation.set(0.08, 0.32, -0.04);
    group.add(bookGroup);

    // Floating Glass Tablet beside book
    const tabGroup = new THREE.Group();
    const tabTex = makeTabletTexture(false);
    const tabScreenMat = new THREE.MeshStandardMaterial({ map: tabTex, roughness: 0.15, metalness: 0.2, emissive: 0x241c10, emissiveIntensity: 0.35 });
    const tabBody = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.56, 0.07), [
      goldMat, goldMat, goldMat, goldMat, tabScreenMat, darkObsidianMat
    ]);
    tabGroup.add(tabBody);
    tabGroup.position.set(0.68, -0.08, -0.18);
    tabGroup.rotation.set(-0.06, -0.28, 0.05);
    group.add(tabGroup);

    return group;
  }

  // Exhibit 02: Standing Ivory & Gold-Leaf Editorial Manual
  function buildExhibit02() {
    const group = new THREE.Group();
    const coverTex = makeBookCoverTexture('#f2ebde', '#161412', '#b6893e', 'NEXIS PRESS', 'MANUEL\nDIGITAL', '140 PAGES • EDITION PRO');
    const coverMat = new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.42, metalness: 0.1 });

    const book = new THREE.Mesh(new THREE.BoxGeometry(1.62, 2.18, 0.28), [
      pagesEdgeMat,
      goldMat,
      pagesEdgeMat,
      pagesEdgeMat,
      coverMat,
      ivoryCoverMat
    ]);
    book.rotation.set(0.06, -0.25, 0.02);
    group.add(book);

    // Gold bookmark ribbon accent
    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.48, 0.03), goldMat);
    ribbon.position.set(0.28, -1.14, 0.06);
    ribbon.rotation.z = 0.08;
    group.add(ribbon);

    return group;
  }

  // Exhibit 03: Sleek Matte-Black Video Masterclass Laptop
  function buildExhibit03() {
    const group = new THREE.Group();
    const screenTex = makeTabletTexture(true);
    const screenMat = new THREE.MeshStandardMaterial({ map: screenTex, roughness: 0.18, metalness: 0.15, emissive: 0x22180b, emissiveIntensity: 0.4 });

    // Base deck
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.09, 1.55), darkObsidianMat);
    base.position.set(0, -0.58, 0.35);
    base.rotation.x = 0.12;
    group.add(base);

    // Gold trim strip on front lip
    const trim = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.02, 0.04), goldMat);
    trim.position.set(0, -0.62, 1.12);
    group.add(trim);

    // Screen lid
    const lid = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.48, 0.07), [
      goldMat, goldMat, goldMat, goldMat, screenMat, darkObsidianMat
    ]);
    lid.position.set(0, 0.15, -0.36);
    lid.rotation.x = -0.14;
    group.add(lid);

    group.rotation.y = -0.22;
    return group;
  }

  const exhibits = [buildExhibit01(), buildExhibit02(), buildExhibit03()];
  exhibits.forEach((ex, i) => {
    ex.visible = i === 0;
    productRoot.add(ex);
  });

  // Orbiting 3D Elements (Floating PDF Sheets, Amber Glass Droplets, Gold Rings)
  const orbitGroup = new THREE.Group();
  scene.add(orbitGroup);

  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.012, 12, 96), goldMat);
  ring1.rotation.set(1.15, 0.35, 0);
  orbitGroup.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.009, 12, 96), goldMat);
  ring2.rotation.set(-0.9, 0.6, 0.3);
  orbitGroup.add(ring2);

  // Glowing Amber Core Sphere (visible during deconstructed orbit)
  const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 32), amberGlassMat);
  orbitGroup.add(coreMesh);

  // Create 18 Orbiting Fragments (Curved PDF pages + Amber spheres + Gold shards)
  const fragments = [];
  const pageGeo = new THREE.BoxGeometry(0.46, 0.62, 0.02);
  const sphereGeo = new THREE.SphereGeometry(0.14, 24, 24);
  const shardGeo = new THREE.OctahedronGeometry(0.16, 0);

  for (let i = 0; i < 18; i++) {
    let mesh;
    if (i % 3 === 0) {
      mesh = new THREE.Mesh(pageGeo, i % 6 === 0 ? ivoryCoverMat : darkObsidianMat);
    } else if (i % 3 === 1) {
      mesh = new THREE.Mesh(sphereGeo, amberGlassMat);
      const s = 0.65 + (i % 4) * 0.28;
      mesh.scale.set(s, s, s);
    } else {
      mesh = new THREE.Mesh(shardGeo, goldMat);
    }

    const angle = (i / 18) * Math.PI * 2;
    const radius = 1.45 + (i % 3) * 0.45;
    const yOff = ((i % 5) - 2) * 0.38;

    fragments.push({
      mesh,
      baseAngle: angle,
      radius,
      yOff,
      speed: 0.32 + (i % 4) * 0.12,
      spinX: (Math.random() - 0.5) * 1.1,
      spinY: (Math.random() - 0.5) * 1.1
    });
    orbitGroup.add(mesh);
  }

  // Ambient Golden Dust Motes
  const moteCount = 90;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = (Math.random() - 0.5) * 8;
    motePositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
    motePositions[i * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteMat = new THREE.PointsMaterial({ color: 0xe6be78, size: 0.035, transparent: true, opacity: 0.55 });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  // Animation State: 0 = Deconstructed Orbit, 1 = Assembled 3D Product
  let assemblyProgress = reducedMotion ? 1 : 0;
  let targetAssembly = 1;
  let startTime = performance.now();
  let autoCycleDone = false;

  // Pointer & Hover Interaction
  let pointerX = 0;
  let pointerY = 0;
  let isHoveringStage = false;

  container.addEventListener('mousemove', (e) => {
    const r = container.getBoundingClientRect();
    pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointerY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });

  container.addEventListener('mouseenter', () => {
    isHoveringStage = true;
    // Slight deconstruct-and-reassemble pulse on mouse approach if already settled
    if (!reducedMotion && autoCycleDone) {
      assemblyProgress = 0.25;
      targetAssembly = 1;
    }
  });

  container.addEventListener('mouseleave', () => {
    isHoveringStage = false;
    pointerX = 0;
    pointerY = 0;
  });

  // Expose switcher for 01 / 02 / 03 vertical rail & replay button
  window.nexisHero3D = {
    setExhibit(idx) {
      exhibits.forEach((ex, i) => { ex.visible = i === idx; });
      if (!reducedMotion) {
        assemblyProgress = 0;
        targetAssembly = 1;
      }
    },
    replay() {
      if (reducedMotion) return;
      assemblyProgress = 0;
      targetAssembly = 1;
      startTime = performance.now();
      autoCycleDone = false;
    }
  };

  function easeOutCubic(x) {
    return 1 - Math.pow(1 - x, 3);
  }

  let lastFrame = performance.now();

  function animate(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    const elapsed = (now - startTime) / 1000;

    // Choreographed Opening: Orbit freely for first 1.5s, then assemble smoothly into 3D product!
    if (!reducedMotion && !autoCycleDone) {
      if (elapsed < 1.5) {
        assemblyProgress = 0;
      } else {
        autoCycleDone = true;
      }
    }

    if (autoCycleDone || reducedMotion) {
      assemblyProgress += (targetAssembly - assemblyProgress) * Math.min(1, dt * 2.1);
    }

    const p = easeOutCubic(Math.max(0, Math.min(1, assemblyProgress)));

    // Product emerges & scales up as fragments spiral in
    const prodScale = 0.15 + p * 0.85;
    productRoot.scale.set(prodScale, prodScale, prodScale);
    productRoot.visible = p > 0.08;

    // Gentle floating + smooth mouse parallax rotation on the 3D product
    const targetRotY = pointerX * 0.45 + Math.sin(elapsed * 0.7) * 0.14;
    const targetRotX = pointerY * 0.28 + Math.cos(elapsed * 0.55) * 0.06;
    productRoot.rotation.y += (targetRotY - productRoot.rotation.y) * Math.min(1, dt * 5);
    productRoot.rotation.x += (targetRotX - productRoot.rotation.x) * Math.min(1, dt * 5);
    productRoot.position.y = Math.sin(elapsed * 1.4) * 0.07;

    // Move rim light dynamically with cursor for liquid gold reflections
    keyLight.position.x = 4 + pointerX * 3.5;
    keyLight.position.y = 5 - pointerY * 2.5;

    // Animate Orbiting Fragments (spiral inward as p -> 1)
    const spread = 1 - p * 0.92;
    const fragScale = 1 - p * 0.85;
    coreMesh.scale.setScalar(Math.max(0.01, (1 - p) * 1.25));
    coreMesh.visible = p < 0.94;

    ring1.rotation.z += dt * 0.25;
    ring2.rotation.z -= dt * 0.32;
    ring1.scale.setScalar(1.0 + (1 - p) * 0.15 - p * 0.08);
    ring2.scale.setScalar(0.95 + (1 - p) * 0.12);

    for (const f of fragments) {
      const a = f.baseAngle + elapsed * f.speed + p * 2.4;
      const r = f.radius * spread;
      f.mesh.position.set(
        Math.cos(a) * r,
        f.yOff * spread + Math.sin(elapsed * 1.5 + f.baseAngle) * 0.08,
        Math.sin(a) * r
      );
      f.mesh.rotation.x += dt * f.spinX;
      f.mesh.rotation.y += dt * f.spinY;
      f.mesh.scale.setScalar(Math.max(0.001, fragScale));
      f.mesh.visible = p < 0.95;
    }

    // Subtle rotation on background golden motes
    motes.rotation.y = elapsed * 0.04 + pointerX * 0.15;
    motes.rotation.x = pointerY * 0.08;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
