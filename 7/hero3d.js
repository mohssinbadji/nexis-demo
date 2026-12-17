/* ============================================================
   NEXIS 07 — Expressive Real-Time WebGL 3D Hero (Three.js)
   Curved Printed PDF Pages + Sculptural Open Book + Template Stack
   Zero video elements — 100% focused on PDFs, Books & Templates
   ============================================================ */

(function () {
  const container = document.getElementById('hero3dStage');
  if (!container || typeof THREE === 'undefined') return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scene, Camera & Renderer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  camera.position.set(0, 0.35, 6.5);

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

  // Studio Lighting (Warm Chiaroscuro Photography Lighting)
  scene.add(new THREE.AmbientLight(0xf4efe6, 0.52));

  const keyLight = new THREE.DirectionalLight(0xffe4b3, 2.35);
  keyLight.position.set(4.2, 5.2, 5.0);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd4aa63, 2.5);
  rimLight.position.set(-4.6, 2.8, -3.2);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xe6dfd3, 0.65);
  fillLight.position.set(-2.5, -1.5, 4.0);
  scene.add(fillLight);

  const coreLight = new THREE.PointLight(0xe2a03f, 3.6, 12);
  coreLight.position.set(0, 0.15, 0.5);
  scene.add(coreLight);

  // Studio Floor Grounding Halo
  function makeHaloTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(256, 256, 12, 256, 256, 245);
    g.addColorStop(0, 'rgba(212, 170, 99, 0.28)');
    g.addColorStop(0.45, 'rgba(212, 170, 99, 0.08)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const floorHalo = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 5.6),
    new THREE.MeshBasicMaterial({ map: makeHaloTexture(), transparent: true, opacity: 0.9, depthWrite: false })
  );
  floorHalo.rotation.x = -Math.PI / 2;
  floorHalo.position.y = -1.42;
  scene.add(floorHalo);

  // Materials
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd6ad65, metalness: 0.9, roughness: 0.2 });
  const obsidianBoardMat = new THREE.MeshStandardMaterial({ color: 0x151311, metalness: 0.28, roughness: 0.44 });
  const ivoryBoardMat = new THREE.MeshStandardMaterial({ color: 0xf2ebde, metalness: 0.08, roughness: 0.5 });

  const amberGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3a857,
    metalness: 0.08,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.88
  });

  // Procedural Textures
  function makePageEdgeTexture() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e7dfd0';
    ctx.fillRect(0, 0, 64, 256);
    for (let x = 0; x < 64; x += 4) {
      ctx.fillStyle = x % 8 === 0 ? 'rgba(120, 106, 86, 0.2)' : 'rgba(255, 252, 245, 0.35)';
      ctx.fillRect(x, 0, 2, 256);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }
  const pageBlockMat = new THREE.MeshStandardMaterial({ map: makePageEdgeTexture(), roughness: 0.78, metalness: 0.02 });

  function makeBookCoverTexture(bg, fg, accent, kicker, titleLines, sub) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 680;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 680);

    // Double editorial border
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, 456, 624);
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 40, 432, 600);

    // Minimalist crest mark
    ctx.beginPath();
    ctx.arc(256, 118, 22, 0, Math.PI * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.font = '700 18px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('N', 256, 124);

    ctx.font = '600 18px sans-serif';
    ctx.fillText(kicker, 256, 178);

    ctx.fillStyle = fg;
    ctx.font = '600 50px Georgia, serif';
    titleLines.forEach((line, i) => ctx.fillText(line, 256, 286 + i * 62));

    ctx.fillStyle = accent;
    ctx.fillRect(212, 432, 88, 2.5);

    ctx.fillStyle = fg;
    ctx.globalAlpha = 0.74;
    ctx.font = '500 19px sans-serif';
    ctx.fillText(sub, 256, 480);
    ctx.globalAlpha = 1;

    ctx.fillStyle = accent;
    ctx.font = '700 16px sans-serif';
    ctx.fillText('EDITION 2026  •  PDF VECTORIEL', 256, 598);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makePrintedPdfSheetTexture(variant) {
    const c = document.createElement('canvas');
    c.width = 384;
    c.height = 512;
    const ctx = c.getContext('2d');

    const dark = variant % 2 === 1;
    ctx.fillStyle = dark ? '#161411' : '#f4efe5';
    ctx.fillRect(0, 0, 384, 512);

    ctx.strokeStyle = dark ? 'rgba(212,170,99,0.5)' : 'rgba(182,137,62,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, 348, 476);

    ctx.fillStyle = '#c99b4d';
    ctx.font = '700 14px sans-serif';
    const labels = ['CHAPITRE 01 • STRATÉGIE', 'CAHIER • CHECKLIST', 'SYSTÈME FINANCES', 'MODÈLE CONTRAT PDF'];
    ctx.fillText(labels[variant % labels.length], 34, 56);

    ctx.fillStyle = dark ? '#f4efe5' : '#161411';
    ctx.font = '700 24px Georgia, serif';
    const titles = ['Architecture\nDigitale', 'Plan d\'Action\n& Métriques', 'Trésorerie\n& Revenus', 'Licence &\nConformité'];
    titles[variant % titles.length].split('\n').forEach((ln, i) => ctx.fillText(ln, 34, 102 + i * 30));

    // Clean chart / checklist illustration
    if (variant % 2 === 0) {
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = '#c99b4d';
        ctx.strokeRect(36, 178 + i * 40, 14, 14);
        ctx.fillStyle = dark ? 'rgba(244,239,229,0.32)' : 'rgba(22,20,17,0.22)';
        ctx.fillRect(64, 181 + i * 40, 260 - i * 24, 9);
      }
      // Subtle bar graphic
      const bars = [48, 86, 68, 112, 94];
      bars.forEach((h, i) => {
        ctx.fillStyle = i === 3 ? '#d4aa63' : 'rgba(212,170,99,0.35)';
        ctx.fillRect(40 + i * 56, 445 - h, 34, h);
      });
    } else {
      ctx.fillStyle = 'rgba(244,239,229,0.22)';
      for (let r = 0; r < 6; r++) {
        ctx.fillRect(34, 180 + r * 36, r === 5 ? 180 : 300, 10);
      }
      ctx.strokeStyle = 'rgba(212,170,99,0.4)';
      ctx.strokeRect(34, 405, 310, 56);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeTabletPdfDashboardTexture() {
    const c = document.createElement('canvas');
    c.width = 440;
    c.height = 560;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#0f0e0c';
    ctx.fillRect(0, 0, 440, 560);
    ctx.strokeStyle = 'rgba(212, 170, 99, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, 408, 528);

    ctx.fillStyle = '#d4aa63';
    ctx.font = '700 17px sans-serif';
    ctx.fillText('NEXIS  •  PDF & TEMPLATES', 36, 56);

    // Top document preview panel
    ctx.fillStyle = '#f4efe5';
    ctx.fillRect(36, 82, 174, 210);
    ctx.fillStyle = '#161411';
    ctx.font = '700 18px Georgia, serif';
    ctx.fillText('GUIDE', 52, 128);
    ctx.fillText('2026', 52, 152);
    ctx.fillStyle = '#b6893e';
    ctx.fillRect(52, 168, 42, 3);
    ctx.fillStyle = 'rgba(22,20,17,0.28)';
    ctx.fillRect(52, 190, 120, 7);
    ctx.fillRect(52, 206, 98, 7);

    // Right Notion/Finance cards
    ctx.fillStyle = '#1c1915';
    ctx.fillRect(226, 82, 178, 96);
    ctx.fillRect(226, 194, 178, 98);
    ctx.fillStyle = '#d4aa63';
    ctx.font = '700 13px sans-serif';
    ctx.fillText('CAHIER NOTION', 242, 114);
    ctx.fillText('CHECKLIST PRO', 242, 226);
    ctx.fillStyle = 'rgba(244,239,230,0.45)';
    ctx.fillRect(242, 132, 120, 8);
    ctx.fillRect(242, 148, 90, 8);
    ctx.fillRect(242, 244, 130, 8);
    ctx.fillRect(242, 260, 96, 8);

    // Bottom analytics bars
    ctx.fillStyle = '#171411';
    ctx.fillRect(36, 316, 368, 196);
    const heights = [62, 92, 74, 124, 108, 140];
    heights.forEach((h, i) => {
      ctx.fillStyle = i >= 4 ? '#d4aa63' : 'rgba(212,170,99,0.34)';
      ctx.fillRect(58 + i * 54, 488 - h, 32, h);
    });

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Build Gently Curved Page Geometry (Supple Parchment Look!)
  function createCurvedPageGeometry(w, h, curveAmount) {
    const geo = new THREE.PlaneGeometry(w, h, 14, 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const norm = (x + w / 2) / w; // 0 at spine -> 1 at outer edge
      const z = Math.sin(norm * Math.PI) * curveAmount;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Reusable Sculptural Book Builder (with overhang covers + spine + page block)
  function buildSculpturalBook(coverTex, backMat, width, height, thickness) {
    const book = new THREE.Group();
    const coverMat = new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.36, metalness: 0.2 });

    // Inner ivory page block (slightly recessed inside hardcover lip)
    const block = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.08, height - 0.08, thickness - 0.05),
      pageBlockMat
    );
    block.position.x = 0.02;
    book.add(block);

    // Front cover board
    const front = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, 0.03),
      [goldMat, goldMat, goldMat, goldMat, coverMat, backMat]
    );
    front.position.z = thickness / 2;
    book.add(front);

    // Back cover board
    const back = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.03), backMat);
    back.position.z = -thickness / 2;
    book.add(back);

    // Spine
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.05, height, thickness + 0.03), goldMat);
    spine.position.x = -width / 2;
    book.add(spine);

    return book;
  }

  // ============================================================
  // 3 EXPRESSIVE NON-VIDEO 3D EXHIBITS (01, 02, 03)
  // ============================================================
  const productRoot = new THREE.Group();
  scene.add(productRoot);

  // Exhibit 01: Coffret Intégral (Sculptural Matte-Black Book + Hovering PDF/Notion Tablet + Bookmark)
  let exhibit01Book, exhibit01Tab;
  function buildExhibit01() {
    const group = new THREE.Group();
    const tex = makeBookCoverTexture('#12100e', '#f4efe6', '#d4aa63', 'NEXIS', ['DIGITAL', 'EMPIRE'], 'LIVRES PDF & SYSTÈMES');
    exhibit01Book = buildSculpturalBook(tex, obsidianBoardMat, 1.46, 1.98, 0.26);
    exhibit01Book.position.set(-0.42, 0.04, 0.16);
    exhibit01Book.rotation.set(0.08, 0.34, -0.04);
    group.add(exhibit01Book);

    const tabScreenMat = new THREE.MeshStandardMaterial({
      map: makeTabletPdfDashboardTexture(),
      roughness: 0.16,
      metalness: 0.18,
      emissive: 0x1e160b,
      emissiveIntensity: 0.32
    });
    exhibit01Tab = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 1.6, 0.065),
      [goldMat, goldMat, goldMat, goldMat, tabScreenMat, obsidianBoardMat]
    );
    exhibit01Tab.position.set(0.72, -0.06, -0.2);
    exhibit01Tab.rotation.set(-0.06, -0.3, 0.04);
    group.add(exhibit01Tab);

    return group;
  }

  // Exhibit 02: Sculptural Half-Open Editorial Book with Fanning Curved Printed Pages!
  let exhibit02FrontPivot;
  const exhibit02FanPages = [];
  function buildExhibit02() {
    const group = new THREE.Group();
    const tex = makeBookCoverTexture('#f2ebde', '#161412', '#b6893e', 'NEXIS PRESS', ['MANUEL', 'DIGITAL'], '140 PAGES • EDITION PRO');
    const coverMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.38, metalness: 0.12 });

    const w = 1.48, h = 1.98;

    // Back cover & back page block anchored on left spine
    const backCover = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.04), ivoryBoardMat);
    backCover.position.set(0, 0, -0.14);
    group.add(backCover);

    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.08, h, 0.28), goldMat);
    spine.position.set(-w / 2, 0, 0);
    group.add(spine);

    // 6 Curved Printed Pages hinged at spine (-w/2) so they fan open cleanly!
    const curvedGeo = createCurvedPageGeometry(w - 0.08, h - 0.08, 0.09);
    for (let i = 0; i < 6; i++) {
      const pivot = new THREE.Group();
      pivot.position.set(-w / 2 + 0.02, 0, -0.1 + i * 0.035);
      const pTex = makePrintedPdfSheetTexture(i);
      const pMat = new THREE.MeshStandardMaterial({ map: pTex, side: THREE.DoubleSide, roughness: 0.72 });
      const sheet = new THREE.Mesh(curvedGeo, pMat);
      sheet.position.x = (w - 0.08) / 2;
      pivot.add(sheet);
      group.add(pivot);
      exhibit02FanPages.push({ pivot, baseAngle: -0.06 - i * 0.09 });
    }

    // Hinged Front Cover that opens gracefully!
    exhibit02FrontPivot = new THREE.Group();
    exhibit02FrontPivot.position.set(-w / 2, 0, 0.12);
    const frontCover = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, 0.035),
      [goldMat, goldMat, goldMat, goldMat, coverMat, ivoryBoardMat]
    );
    frontCover.position.x = w / 2;
    exhibit02FrontPivot.add(frontCover);
    exhibit02FrontPivot.rotation.y = -0.68;
    group.add(exhibit02FrontPivot);

    group.position.set(-0.08, 0.02, 0);
    group.rotation.set(0.12, -0.32, 0.02);
    return group;
  }

  // Exhibit 03: Architectural Cascading Stack of 4 Digital Template & System Cards (Replaces Video Laptop!)
  const exhibit03Cards = [];
  function buildExhibit03() {
    const group = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const tex = makePrintedPdfSheetTexture(i);
      const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.34, metalness: 0.15 });
      const card = new THREE.Mesh(
        new THREE.BoxGeometry(1.42, 1.84, 0.045),
        [goldMat, goldMat, goldMat, goldMat, faceMat, obsidianBoardMat]
      );
      const offsetX = (i - 1.5) * 0.38;
      const offsetY = (1.5 - i) * 0.14;
      const offsetZ = (1.5 - i) * -0.26;
      card.position.set(offsetX, offsetY, offsetZ);
      card.rotation.y = -0.24 + i * 0.05;
      group.add(card);
      exhibit03Cards.push({ card, baseX: offsetX, baseY: offsetY, baseZ: offsetZ, idx: i });
    }
    return group;
  }

  const exhibits = [buildExhibit01(), buildExhibit02(), buildExhibit03()];
  exhibits.forEach((ex, i) => { ex.visible = i === 0; productRoot.add(ex); });

  // ============================================================
  // ORBITING CURVED PRINTED PDF PAGES & AMBER SPHERES
  // ============================================================
  const orbitGroup = new THREE.Group();
  scene.add(orbitGroup);

  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.01, 14, 110), goldMat);
  ring1.rotation.set(1.18, 0.36, 0);
  orbitGroup.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.008, 14, 110), goldMat);
  ring2.rotation.set(-0.92, 0.58, 0.32);
  orbitGroup.add(ring2);

  const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(0.4, 36, 36), amberGlassMat);
  orbitGroup.add(coreMesh);

  const orbitPages = [];
  const curvedOrbitGeo = createCurvedPageGeometry(0.56, 0.74, 0.065);
  const pageTextures = [0, 1, 2, 3].map((v) => makePrintedPdfSheetTexture(v));

  for (let i = 0; i < 10; i++) {
    const mat = new THREE.MeshStandardMaterial({
      map: pageTextures[i % pageTextures.length],
      side: THREE.DoubleSide,
      roughness: 0.65,
      metalness: 0.08
    });
    const mesh = new THREE.Mesh(curvedOrbitGeo, mat);
    orbitPages.push({
      mesh,
      baseAngle: (i / 10) * Math.PI * 2,
      radius: 1.5 + (i % 3) * 0.42,
      yOff: ((i % 5) - 2) * 0.36,
      speed: 0.34 + (i % 3) * 0.12,
      tiltZ: (Math.random() - 0.5) * 0.5,
      tiltX: (Math.random() - 0.5) * 0.5
    });
    orbitGroup.add(mesh);
  }

  // Smooth Amber Glass Droplet Orbs (No low-poly octahedrons!)
  const orbitOrbs = [];
  const orbGeo = new THREE.SphereGeometry(0.13, 28, 28);
  for (let i = 0; i < 8; i++) {
    const mesh = new THREE.Mesh(orbGeo, amberGlassMat);
    const s = 0.55 + (i % 3) * 0.35;
    mesh.scale.setScalar(s);
    orbitOrbs.push({
      mesh,
      baseScale: s,
      baseAngle: (i / 8) * Math.PI * 2 + 0.3,
      radius: 1.35 + (i % 2) * 0.55,
      yOff: ((i % 4) - 1.5) * 0.44,
      speed: 0.45 + (i % 3) * 0.14
    });
    orbitGroup.add(mesh);
  }

  // Subtle Ambient Golden Dust Motes
  const moteCount = 95;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 8.5;
    motePos[i * 3 + 1] = (Math.random() - 0.5) * 6;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({ color: 0xe6be78, size: 0.032, transparent: true, opacity: 0.55 }));
  scene.add(motes);

  // Animation & Interaction State
  let assemblyProgress = reducedMotion ? 1 : 0;
  let targetAssembly = 1;
  let startTime = performance.now();
  let autoCycleDone = false;
  let pointerX = 0, pointerY = 0;
  let hoverBoost = 0, targetHover = 0;

  container.addEventListener('mousemove', (e) => {
    const r = container.getBoundingClientRect();
    pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointerY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });

  container.addEventListener('mouseenter', () => {
    targetHover = 1;
    if (!reducedMotion && autoCycleDone && assemblyProgress > 0.92) {
      // Gentle artistic micro-pulse on mouse entry
      assemblyProgress = 0.62;
    }
  });

  container.addEventListener('mouseleave', () => {
    targetHover = 0;
    pointerX = 0;
    pointerY = 0;
  });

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

  const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  let lastFrame = performance.now();

  function animate(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    const elapsed = (now - startTime) / 1000;

    if (!reducedMotion && !autoCycleDone) {
      if (elapsed < 1.55) {
        assemblyProgress = 0;
      } else {
        autoCycleDone = true;
      }
    }

    if (autoCycleDone || reducedMotion) {
      assemblyProgress += (targetAssembly - assemblyProgress) * Math.min(1, dt * 1.9);
    }

    hoverBoost += (targetHover - hoverBoost) * Math.min(1, dt * 4.5);

    const p = easeInOutCubic(Math.max(0, Math.min(1, assemblyProgress)));

    // 3D Product Reveal & Hover Expression
    const prodScale = 0.14 + p * 0.86;
    productRoot.scale.setScalar(prodScale);
    productRoot.visible = p > 0.06;

    const targetRotY = pointerX * 0.48 + Math.sin(elapsed * 0.65) * 0.12;
    const targetRotX = pointerY * 0.25 + Math.cos(elapsed * 0.55) * 0.05;
    productRoot.rotation.y += (targetRotY - productRoot.rotation.y) * Math.min(1, dt * 5);
    productRoot.rotation.x += (targetRotX - productRoot.rotation.x) * Math.min(1, dt * 5);
    productRoot.position.y = Math.sin(elapsed * 1.35) * 0.065;

    // Expressive per-exhibit mouse reaction
    if (exhibit01Book && exhibit01Tab) {
      exhibit01Book.position.x = -0.42 - hoverBoost * 0.12;
      exhibit01Tab.position.x = 0.72 + hoverBoost * 0.12;
    }
    if (exhibit02FrontPivot) {
      // Fan open the 3D book & pages wider when mouse hovers!
      exhibit02FrontPivot.rotation.y = -0.68 - hoverBoost * 0.42;
      exhibit02FanPages.forEach((fp, i) => {
        fp.pivot.rotation.y = fp.baseAngle - hoverBoost * (0.08 + i * 0.055);
      });
    }
    if (exhibit03Cards.length) {
      exhibit03Cards.forEach((c) => {
        c.card.position.x = c.baseX * (1 + hoverBoost * 0.32);
        c.card.position.z = c.baseZ * (1 + hoverBoost * 0.25);
      });
    }

    // Dynamic Rim & Key Light tracking cursor
    keyLight.position.x = 4.2 + pointerX * 3.8;
    keyLight.position.y = 5.2 - pointerY * 2.5;
    floorHalo.material.opacity = 0.35 + p * 0.58;

    // Orbiting Curved Pages & Amber Orbs spiraling smoothly inward
    const spread = 1 - p * 0.94;
    const fragScale = 1 - p * 0.88;
    coreMesh.scale.setScalar(Math.max(0.01, (1 - p) * 1.15));
    coreMesh.visible = p < 0.94;

    ring1.rotation.z += dt * 0.24;
    ring2.rotation.z -= dt * 0.3;
    ring1.scale.setScalar(1.04 - p * 0.08);
    ring2.scale.setScalar(0.96 - p * 0.05);

    for (const op of orbitPages) {
      const a = op.baseAngle + elapsed * op.speed + p * 2.5;
      const r = op.radius * spread;
      op.mesh.position.set(
        Math.cos(a) * r,
        op.yOff * spread + Math.sin(elapsed * 1.5 + op.baseAngle) * 0.07,
        Math.sin(a) * r
      );
      op.mesh.rotation.y = -a + Math.PI / 2;
      op.mesh.rotation.z = op.tiltZ * spread;
      op.mesh.rotation.x = op.tiltX * spread;
      op.mesh.scale.setScalar(Math.max(0.001, fragScale));
      op.mesh.visible = p < 0.95;
    }

    for (const orb of orbitOrbs) {
      const a = orb.baseAngle + elapsed * orb.speed + p * 2.8;
      const r = orb.radius * spread;
      orb.mesh.position.set(
        Math.cos(a) * r,
        orb.yOff * spread + Math.cos(elapsed * 1.7 + orb.baseAngle) * 0.08,
        Math.sin(a) * r
      );
      orb.mesh.scale.setScalar(Math.max(0.001, orb.baseScale * fragScale));
      orb.mesh.visible = p < 0.95;
    }

    motes.rotation.y = elapsed * 0.035 + pointerX * 0.14;
    motes.rotation.x = pointerY * 0.07;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
