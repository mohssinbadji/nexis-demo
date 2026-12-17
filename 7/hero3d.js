/* ============================================================
   NEXIS 07 — Expressive Real-Time 3D Digital Products Stage
   Pure Digital Products (PDF Books, Templates, Notion & UI Kits)
   Zero Video References • Realistic Bevelled Geometry & Textures
   ============================================================ */

(function () {
  const container = document.getElementById('hero3dStage');
  if (!container || typeof THREE === 'undefined') return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  camera.position.set(0, 0.18, 6.6);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.domElement.className = 'hero-3d-canvas';
  container.prepend(renderer.domElement);

  function resize() {
    const w = container.clientWidth || 560;
    const h = container.clientHeight || 490;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', resize);
  resize();

  // Studio Lighting (Warm Champagne Key, Amber Rim, Soft Ivory Fill)
  scene.add(new THREE.AmbientLight(0xf4efe6, 0.58));

  const keyLight = new THREE.DirectionalLight(0xffe4b3, 2.3);
  keyLight.position.set(4.2, 5.2, 5.5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd4aa63, 2.5);
  rimLight.position.set(-4.8, 2.8, -3.2);
  scene.add(rimLight);

  const coreLight = new THREE.PointLight(0xe09f3e, 3.0, 12);
  coreLight.position.set(0, 0.1, 0.6);
  scene.add(coreLight);

  // Procedural Linen Bump Texture for Realistic Hardcover Fabric
  function makeLinenBump() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(0, y, 256, 1);
    }
    for (let x = 0; x < 256; x += 2) {
      ctx.fillStyle = x % 4 === 0 ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';
      ctx.fillRect(x, 0, 1, 256);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 4);
    return tex;
  }

  const linenBump = makeLinenBump();

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4aa63,
    metalness: 0.9,
    roughness: 0.2
  });

  const amberCrystalMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3a857,
    metalness: 0.08,
    roughness: 0.07,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.88
  });

  const darkLinenMat = new THREE.MeshStandardMaterial({
    color: 0x161412,
    metalness: 0.25,
    roughness: 0.52,
    bumpMap: linenBump,
    bumpScale: 0.015
  });

  const ivoryPaperMat = new THREE.MeshStandardMaterial({
    color: 0xf0e8d8,
    metalness: 0.04,
    roughness: 0.72
  });

  // Procedural Editorial Book Cover Texture
  function makeBookCoverTexture(bg, fg, accent, kicker, titleMain, subtitle) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 680;
    const ctx = c.getContext('2d');

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, c.width - 56, c.height - 56);
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 40, c.width - 80, c.height - 80);

    ctx.fillStyle = accent;
    ctx.font = '600 21px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(kicker, c.width / 2, 114);

    ctx.fillStyle = fg;
    ctx.font = '700 52px Georgia, serif';
    titleMain.split('\n').forEach((line, i) => {
      ctx.fillText(line, c.width / 2, 268 + i * 64);
    });

    ctx.fillStyle = accent;
    ctx.fillRect(c.width / 2 - 42, 418, 84, 3);

    ctx.fillStyle = fg;
    ctx.globalAlpha = 0.78;
    ctx.font = '500 20px sans-serif';
    ctx.fillText(subtitle, c.width / 2, 474);
    ctx.globalAlpha = 1;

    ctx.fillStyle = accent;
    ctx.font = '700 17px sans-serif';
    ctx.fillText('PDF HD  •  EDITION 2026', c.width / 2, 598);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Procedural Printed PDF Sheet Texture (Real Page Look with Charts & Text Lines)
  function makePdfPageTexture(badgeText, headingText, isChart) {
    const c = document.createElement('canvas');
    c.width = 400;
    c.height = 540;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#f4efe5';
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.strokeStyle = 'rgba(22, 20, 18, 0.12)';
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, c.width - 36, c.height - 36);

    ctx.fillStyle = '#b4863a';
    ctx.font = '700 14px sans-serif';
    ctx.fillText(badgeText, 38, 56);

    ctx.fillStyle = '#161412';
    ctx.font = '700 26px Georgia, serif';
    ctx.fillText(headingText, 38, 96);

    ctx.fillStyle = '#d4aa63';
    ctx.fillRect(38, 114, 56, 3);

    if (isChart) {
      // Minimalist financial bar chart
      ctx.fillStyle = '#e7dfd0';
      ctx.fillRect(38, 144, 324, 150);
      const heights = [58, 92, 74, 118, 104, 128];
      heights.forEach((hVal, i) => {
        ctx.fillStyle = i === 5 ? '#b4863a' : '#2a2621';
        ctx.fillRect(58 + i * 48, 276 - hVal, 28, hVal);
      });
    } else {
      // Editorial structured paragraphs
      ctx.fillStyle = '#332f29';
      for (let i = 0; i < 6; i++) {
        const w = i === 5 ? 210 : 320;
        ctx.fillRect(38, 148 + i * 22, w, 7);
      }
    }

    // Lower checklist block
    ctx.fillStyle = '#221f1b';
    for (let r = 0; r < 4; r++) {
      ctx.fillStyle = '#b4863a';
      ctx.fillRect(38, 332 + r * 36, 12, 12);
      ctx.fillStyle = '#3d3831';
      ctx.fillRect(62, 335 + r * 36, 260 - r * 24, 7);
    }

    ctx.fillStyle = '#8b8377';
    ctx.font = '600 12px sans-serif';
    ctx.fillText('NEXIS.PDF  •  LICENCE NOMINATIVE', 38, 496);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Procedural Frosted Dark-Glass UI / Notion Board Texture (Zero Video!)
  function makeGlassCardTexture(tag, title, mode) {
    const c = document.createElement('canvas');
    c.width = 480;
    c.height = 360;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#12100e';
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.strokeStyle = 'rgba(212, 170, 99, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(14, 14, c.width - 28, c.height - 28);

    ctx.fillStyle = '#d4aa63';
    ctx.font = '700 16px sans-serif';
    ctx.fillText(tag, 36, 52);

    ctx.fillStyle = '#f4efe6';
    ctx.font = '700 26px Georgia, serif';
    ctx.fillText(title, 36, 88);

    if (mode === 'notion') {
      // Structured Kanban / Grid columns
      for (let col = 0; col < 3; col++) {
        const x = 36 + col * 140;
        ctx.fillStyle = '#1c1916';
        ctx.fillRect(x, 118, 126, 200);
        ctx.fillStyle = '#d4aa63';
        ctx.fillRect(x + 12, 134, 62, 6);
        for (let card = 0; card < 3; card++) {
          ctx.fillStyle = '#27231e';
          ctx.fillRect(x + 10, 156 + card * 48, 106, 36);
          ctx.fillStyle = 'rgba(244,239,230,0.45)';
          ctx.fillRect(x + 18, 170 + card * 48, 72, 5);
        }
      }
    } else if (mode === 'finance') {
      // Clean KPI Metrics + Analytics Bars
      for (let k = 0; k < 2; k++) {
        ctx.fillStyle = '#1c1916';
        ctx.fillRect(36 + k * 210, 118, 194, 72);
        ctx.fillStyle = '#d4aa63';
        ctx.font = '700 24px Georgia, serif';
        ctx.fillText(k === 0 ? '+148 %' : 'PDF + KIT', 54 + k * 210, 162);
      }
      ctx.fillStyle = '#1c1916';
      ctx.fillRect(36, 208, 404, 112);
      const bars = [38, 62, 50, 78, 68, 86, 94];
      bars.forEach((b, i) => {
        ctx.fillStyle = i >= 5 ? '#d4aa63' : '#3a342c';
        ctx.fillRect(58 + i * 52, 304 - b, 30, b);
      });
    } else {
      // UI Component Grid (Figma / Code Kit)
      ctx.fillStyle = '#1c1916';
      ctx.fillRect(36, 118, 190, 200);
      ctx.fillStyle = '#d4aa63';
      ctx.fillRect(54, 140, 154, 76);
      ctx.fillStyle = '#2a251f';
      ctx.fillRect(54, 232, 154, 22);
      ctx.fillRect(54, 266, 108, 22);

      ctx.fillStyle = '#1c1916';
      ctx.fillRect(246, 118, 194, 92);
      ctx.fillRect(246, 226, 194, 92);
      ctx.fillStyle = '#f4efe6';
      ctx.globalAlpha = 0.55;
      ctx.fillRect(266, 148, 120, 8);
      ctx.fillRect(266, 168, 90, 8);
      ctx.fillRect(266, 256, 134, 8);
      ctx.fillRect(266, 276, 80, 8);
      ctx.globalAlpha = 1;
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Helper: Build a Realistic Layered Hardcover Book with Fanned Ivory Pages
  function createRealisticBook(coverTex, spineMat, backMat, width, height, depth) {
    const g = new THREE.Group();
    const coverMat = new THREE.MeshStandardMaterial({
      map: coverTex,
      roughness: 0.42,
      metalness: 0.18,
      bumpMap: linenBump,
      bumpScale: 0.01
    });

    // Back & Front Covers
    const coverThick = 0.032;
    const frontCover = new THREE.Mesh(new THREE.BoxGeometry(width, height, coverThick), [
      goldMat, spineMat, goldMat, goldMat, coverMat, ivoryPaperMat
    ]);
    frontCover.position.z = depth / 2 - coverThick / 2;
    g.add(frontCover);

    const backCover = new THREE.Mesh(new THREE.BoxGeometry(width, height, coverThick), backMat);
    backCover.position.z = -depth / 2 + coverThick / 2;
    g.add(backCover);

    // Rounded Spine
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.045, height, depth), spineMat);
    spine.position.x = -width / 2 + 0.01;
    g.add(spine);

    // Multi-layered stepped page block (authentic paper edge depth!)
    const sheetCount = 5;
    for (let s = 0; s < sheetCount; s++) {
      const t = (s / (sheetCount - 1)) - 0.5;
      const sheet = new THREE.Mesh(
        new THREE.BoxGeometry(width - 0.07, height - 0.08, (depth - coverThick * 2) / sheetCount * 0.92),
        ivoryPaperMat
      );
      sheet.position.set(0.02 + Math.abs(t) * 0.012, 0, t * (depth - coverThick * 2.3));
      g.add(sheet);
    }

    return g;
  }

  // Build 3 Expressive Non-Video Digital Product Exhibits
  const productRoot = new THREE.Group();
  scene.add(productRoot);

  const pageTex1 = makePdfPageTexture('CHAPITRE 01 • PDF', 'Architecture Digitale', false);
  const pageTex2 = makePdfPageTexture('CHAPITRE 04 • ANALYSE', 'Croissance & Ventes', true);
  const pageMat1 = new THREE.MeshStandardMaterial({ map: pageTex1, roughness: 0.65, side: THREE.DoubleSide });
  const pageMat2 = new THREE.MeshStandardMaterial({ map: pageTex2, roughness: 0.65, side: THREE.DoubleSide });

  // Exhibit 01: Coffret Digital Complet (Hardcover Book + Fanned PDF Sheets + Floating Notion/UI Glass Cards)
  function buildExhibit01() {
    const group = new THREE.Group();

    const bookTex = makeBookCoverTexture('#12100e', '#f4efe6', '#d4aa63', 'NEXIS', 'DIGITAL\nEMPIRE', 'LIVRES PDF • KITS • UI');
    const book = createRealisticBook(bookTex, goldMat, darkLinenMat, 1.46, 1.96, 0.28);
    book.position.set(-0.46, 0.04, 0.14);
    book.rotation.set(0.08, 0.34, -0.04);
    group.add(book);

    // Fanned printed PDF pages floating gracefully next to book
    const fanPage = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.28), pageMat2);
    fanPage.position.set(0.18, 0.28, -0.18);
    fanPage.rotation.set(-0.04, 0.14, -0.08);
    group.add(fanPage);

    // Floating Frosted Glass Notion Board
    const notionTex = makeGlassCardTexture('NOTION • 80 TEMPLATES', 'Système Opérationnel', 'notion');
    const notionMat = new THREE.MeshStandardMaterial({ map: notionTex, roughness: 0.18, metalness: 0.22, emissive: 0x1c150b, emissiveIntensity: 0.28 });
    const notionCard = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.02, 0.05), [
      goldMat, goldMat, goldMat, goldMat, notionMat, darkLinenMat
    ]);
    notionCard.position.set(0.76, -0.22, 0.22);
    notionCard.rotation.set(-0.08, -0.32, 0.04);
    group.add(notionCard);

    return group;
  }

  // Exhibit 02: Livre & Manuel PDF (Museum Ivory Hardcover on Obsidian Pedestal + Fanned Pages)
  function buildExhibit02() {
    const group = new THREE.Group();

    // Dark obsidian circular pedestal
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.1, 48), darkLinenMat);
    plinth.position.set(0, -1.16, 0);
    group.add(plinth);
    const plinthRing = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.014, 12, 64), goldMat);
    plinthRing.rotation.x = Math.PI / 2;
    plinthRing.position.set(0, -1.11, 0);
    group.add(plinthRing);

    const bookTex = makeBookCoverTexture('#f2ebde', '#161412', '#b4863a', 'NEXIS ÉDITIONS', 'MANUEL\nBUSINESS', '140 PAGES • FORMAT PDF');
    const book = createRealisticBook(bookTex, goldMat, ivoryPaperMat, 1.54, 2.08, 0.3);
    book.position.set(-0.1, -0.03, 0.16);
    book.rotation.set(0.05, -0.28, 0.02);
    group.add(book);

    // 2 Printed PDF sample pages fanned gracefully behind the book
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.56), pageMat1);
    p1.position.set(0.62, 0.1, -0.15);
    p1.rotation.set(0.02, -0.45, -0.08);
    group.add(p1);

    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.46), pageMat2);
    p2.position.set(-0.68, 0.05, -0.26);
    p2.rotation.set(0.04, 0.38, 0.1);
    group.add(p2);

    return group;
  }

  // Exhibit 03: Systèmes Notion, Excel & Kits UI (3 Stepped Isometric Glass Boards — Zero Video!)
  function buildExhibit03() {
    const group = new THREE.Group();

    const boards = [
      { tex: makeGlassCardTexture('NOTION • EXCEL', 'Pilotage Financier', 'finance'), pos: [-0.45, 0.36, -0.28], rot: [0.08, 0.24, -0.03] },
      { tex: makeGlassCardTexture('FIGMA • HTML / CSS', 'Architecture UI Kit', 'ui'), pos: [0.35, -0.02, 0.05], rot: [0.04, -0.22, 0.02] },
      { tex: makeGlassCardTexture('WORKSPACE • 80 MODÈLES', 'Pack Productivité', 'notion'), pos: [-0.15, -0.42, 0.36], rot: [-0.06, 0.15, 0] }
    ];

    boards.forEach((b) => {
      const faceMat = new THREE.MeshStandardMaterial({ map: b.tex, roughness: 0.16, metalness: 0.24, emissive: 0x1a140a, emissiveIntensity: 0.32 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.68, 1.24, 0.045), [
        goldMat, goldMat, goldMat, goldMat, faceMat, darkLinenMat
      ]);
      mesh.position.set(...b.pos);
      mesh.rotation.set(...b.rot);
      group.add(mesh);
    });

    return group;
  }

  const exhibits = [buildExhibit01(), buildExhibit02(), buildExhibit03()];
  exhibits.forEach((ex, i) => {
    ex.visible = i === 0;
    productRoot.add(ex);
  });

  // Orbiting Elements: Printed Curved PDF Sheets + Amber Crystals + Gold Rings
  const orbitGroup = new THREE.Group();
  scene.add(orbitGroup);

  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.011, 12, 96), goldMat);
  ring1.rotation.set(1.18, 0.32, 0);
  orbitGroup.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.008, 12, 96), goldMat);
  ring2.rotation.set(-0.88, 0.58, 0.28);
  orbitGroup.add(ring2);

  const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 32), amberCrystalMat);
  orbitGroup.add(coreMesh);

  const fragments = [];
  const orbitPageGeo = new THREE.PlaneGeometry(0.52, 0.7);
  const sphereGeo = new THREE.SphereGeometry(0.13, 24, 24);
  const crystalGeo = new THREE.OctahedronGeometry(0.15, 0);

  for (let i = 0; i < 18; i++) {
    let mesh;
    if (i % 3 === 0) {
      mesh = new THREE.Mesh(orbitPageGeo, i % 6 === 0 ? pageMat1 : pageMat2);
    } else if (i % 3 === 1) {
      mesh = new THREE.Mesh(sphereGeo, amberCrystalMat);
      const s = 0.65 + (i % 4) * 0.25;
      mesh.scale.set(s, s, s);
    } else {
      mesh = new THREE.Mesh(crystalGeo, goldMat);
    }

    fragments.push({
      mesh,
      baseAngle: (i / 18) * Math.PI * 2,
      radius: 1.52 + (i % 3) * 0.44,
      yOff: ((i % 5) - 2) * 0.38,
      speed: 0.34 + (i % 4) * 0.11,
      spinX: (Math.random() - 0.5) * 1.0,
      spinY: (Math.random() - 0.5) * 1.0
    });
    orbitGroup.add(mesh);
  }

  // Ambient Golden Dust Motes
  const moteCount = 85;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 8;
    motePos[i * 3 + 1] = (Math.random() - 0.5) * 6;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({ color: 0xe6be78, size: 0.034, transparent: true, opacity: 0.55 }));
  scene.add(motes);

  // Interactive State (Opening Orbit -> Smooth Binding Assembly + Drag/Hover Rotation)
  let assemblyProgress = reducedMotion ? 1 : 0;
  let targetAssembly = 1;
  let startTime = performance.now();
  let autoCycleDone = false;

  let pointerX = 0;
  let pointerY = 0;
  let dragYaw = 0;
  let isDragging = false;
  let lastClientX = 0;

  container.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastClientX = e.clientX;
  });
  window.addEventListener('pointerup', () => { isDragging = false; });

  container.addEventListener('mousemove', (e) => {
    const r = container.getBoundingClientRect();
    pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointerY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (isDragging) {
      dragYaw += (e.clientX - lastClientX) * 0.008;
      lastClientX = e.clientX;
    }
  });

  container.addEventListener('mouseenter', () => {
    if (!reducedMotion && autoCycleDone) {
      assemblyProgress = 0.28;
      targetAssembly = 1;
    }
  });

  container.addEventListener('mouseleave', () => {
    pointerX = 0;
    pointerY = 0;
  });

  window.nexisHero3D = {
    setExhibit(idx) {
      exhibits.forEach((ex, i) => { ex.visible = i === idx; });
      dragYaw = 0;
      if (!reducedMotion) {
        assemblyProgress = 0;
        targetAssembly = 1;
      }
    },
    replay() {
      if (reducedMotion) return;
      dragYaw = 0;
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

    if (!reducedMotion && !autoCycleDone) {
      if (elapsed < 1.35) {
        assemblyProgress = 0;
      } else {
        autoCycleDone = true;
      }
    }

    if (autoCycleDone || reducedMotion) {
      assemblyProgress += (targetAssembly - assemblyProgress) * Math.min(1, dt * 2.2);
    }

    const p = easeOutCubic(Math.max(0, Math.min(1, assemblyProgress)));

    const prodScale = 0.14 + p * 0.86;
    productRoot.scale.setScalar(prodScale);
    productRoot.visible = p > 0.08;

    const targetRotY = dragYaw + pointerX * 0.42 + Math.sin(elapsed * 0.65) * 0.14;
    const targetRotX = pointerY * 0.26 + Math.cos(elapsed * 0.5) * 0.05;
    productRoot.rotation.y += (targetRotY - productRoot.rotation.y) * Math.min(1, dt * 5.2);
    productRoot.rotation.x += (targetRotX - productRoot.rotation.x) * Math.min(1, dt * 5.2);
    productRoot.position.y = Math.sin(elapsed * 1.35) * 0.065;

    keyLight.position.x = 4.2 + pointerX * 3.5;
    keyLight.position.y = 5.2 - pointerY * 2.5;

    const spread = 1 - p * 0.92;
    const fragScale = 1 - p * 0.85;
    coreMesh.scale.setScalar(Math.max(0.01, (1 - p) * 1.2));
    coreMesh.visible = p < 0.94;

    ring1.rotation.z += dt * 0.24;
    ring2.rotation.z -= dt * 0.3;
    ring1.scale.setScalar(1.0 + (1 - p) * 0.15 - p * 0.06);
    ring2.scale.setScalar(0.95 + (1 - p) * 0.12);

    for (const f of fragments) {
      const a = f.baseAngle + elapsed * f.speed + p * 2.5;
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

    motes.rotation.y = elapsed * 0.04 + pointerX * 0.15;
    motes.rotation.x = pointerY * 0.08;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
