/**
 * Three.js Interactive 3D Cybernetic Core Scene
 * Mahdi Hemdane Portfolio - Premium WebGL Experience
 */
(function() {
  function initThreeHero(retries = 30) {
    const container = document.getElementById('three-hero-container');
    if (!container) {
      if (retries > 0) setTimeout(() => initThreeHero(retries - 1), 100);
      return;
    }

    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
      if (retries > 0) {
        setTimeout(() => initThreeHero(retries - 1), 100);
        return;
      }
      console.warn('Three.js not found, falling back to 2D Canvas');
      init2DCanvasFallback(container);
      return;
    }

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 18;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('WebGL init failed, using 2D canvas fallback:', e);
      init2DCanvasFallback(container);
      return;
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x3867ff, 4, 50);
    blueLight.position.set(10, 10, 10);
    scene.add(blueLight);

    const purpleLight = new THREE.PointLight(0x8b5cf6, 4, 50);
    purpleLight.position.set(-10, -10, 10);
    scene.add(purpleLight);

    const cyanLight = new THREE.PointLight(0x00f0ff, 2, 40);
    cyanLight.position.set(0, 0, 12);
    scene.add(cyanLight);

    // Master Group for Mouse Parallax
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Central Cybernetic Core (Inner sphere + outer wireframe icosahedron)
    const coreGroup = new THREE.Group();
    masterGroup.add(coreGroup);

    // Inner Glowing Crystal Core
    const innerGeom = new THREE.DodecahedronGeometry(2.4, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x3867ff,
      emissive: 0x1d2d88,
      roughness: 0.2,
      metalness: 0.8,
      wireframe: false,
      transparent: true,
      opacity: 0.85
    });
    const innerCore = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerCore);

    // Outer Wireframe Cage
    const outerGeom = new THREE.IcosahedronGeometry(3.6, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const outerCore = new THREE.Mesh(outerGeom, outerMat);
    coreGroup.add(outerCore);

    // 2. Glowing Concentric Orbital Rings
    const ringMaterials = [
      new THREE.MeshBasicMaterial({ color: 0x3867ff, wireframe: true, transparent: true, opacity: 0.5 }),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.45 }),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff, wireframe: true, transparent: true, opacity: 0.4 })
    ];

    const rings = [];
    const ringRadii = [5.2, 6.8, 8.4];
    const ringTilts = [
      { x: Math.PI / 4, y: Math.PI / 6 },
      { x: -Math.PI / 3, y: Math.PI / 4 },
      { x: Math.PI / 2.5, y: -Math.PI / 5 }
    ];

    ringRadii.forEach((radius, i) => {
      const geom = new THREE.TorusGeometry(radius, 0.04, 16, 100);
      const ring = new THREE.Mesh(geom, ringMaterials[i]);
      ring.rotation.x = ringTilts[i].x;
      ring.rotation.y = ringTilts[i].y;
      coreGroup.add(ring);
      rings.push(ring);
    });

    // 3. Floating 3D Technology Satellites
    const techSatellites = [
      { name: "React.js", color: "#00F0FF", distance: 5.6, speed: 0.012, offset: 0 },
      { name: "Docker", color: "#3867FF", distance: 7.2, speed: 0.009, offset: Math.PI * 0.4 },
      { name: "Kubernetes", color: "#8B5CF6", distance: 8.8, speed: 0.007, offset: Math.PI * 0.8 },
      { name: "Kafka", color: "#FF6B6B", distance: 6.4, speed: 0.011, offset: Math.PI * 1.2 },
      { name: "Spring Boot", color: "#10B981", distance: 7.8, speed: 0.008, offset: Math.PI * 1.6 },
      { name: "Python", color: "#F59E0B", distance: 6.0, speed: 0.013, offset: Math.PI * 1.9 }
    ];

    const satelliteMeshes = [];
    techSatellites.forEach((sat) => {
      const satGroup = new THREE.Group();

      // Node Glowing Sphere
      const sphereGeom = new THREE.SphereGeometry(0.35, 16, 16);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(sat.color),
        emissive: new THREE.Color(sat.color),
        emissiveIntensity: 0.6,
        roughness: 0.3
      });
      const sphere = new THREE.Mesh(sphereGeom, sphereMat);
      satGroup.add(sphere);

      // Node Label Sprite
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(8, 11, 20, 0.75)';
      if (ctx.roundRect) {
        ctx.roundRect(4, 4, 248, 56, 12);
      } else {
        ctx.rect(4, 4, 248, 56);
      }
      ctx.fill();
      ctx.strokeStyle = sat.color;
      ctx.lineWidth = 2;
      if (ctx.roundRect) {
        ctx.roundRect(4, 4, 248, 56, 12);
      } else {
        ctx.rect(4, 4, 248, 56);
      }
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 22px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sat.name, 128, 32);

      const texture = new THREE.CanvasTexture(canvas);
      const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.y = 0.8;
      sprite.scale.set(2.4, 0.6, 1);
      satGroup.add(sprite);

      satGroup.userData = sat;
      coreGroup.add(satGroup);
      satelliteMeshes.push(satGroup);
    });

    // 4. Particle Constellation
    const particleCount = prefersReducedMotion ? 300 : 1000;
    const particleGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x3867ff);
    const color2 = new THREE.Color(0x8b5cf6);
    const color3 = new THREE.Color(0x00f0ff);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 35;
      particlePositions[i + 1] = (Math.random() - 0.5) * 35;
      particlePositions[i + 2] = (Math.random() - 0.5) * 25;

      const mixedColor = Math.random() < 0.4 ? color1 : (Math.random() < 0.7 ? color2 : color3);
      particleColors[i] = mixedColor.r;
      particleColors[i + 1] = mixedColor.g;
      particleColors[i + 2] = mixedColor.b;
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeom.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeom, particleMat);
    masterGroup.add(particles);

    // Mouse Parallax Interaction
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    function onMouseMove(e) {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetMouseX = x * 1.5;
      targetMouseY = y * 1.5;
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Handle Resize
    function onResize() {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', onResize);
    setTimeout(onResize, 100);
    setTimeout(onResize, 500);

    // Visibility Observer to pause when off-screen
    let isVisible = true;
    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
    }, { threshold: 0.1 });
    observer.observe(container);

    // Animation Loop
    let clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Smooth Mouse Parallax Interpolation
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      masterGroup.rotation.y = currentMouseX * 0.4;
      masterGroup.rotation.x = -currentMouseY * 0.4;

      if (!prefersReducedMotion) {
        // Continuous Core Rotations
        innerCore.rotation.y += 0.008;
        innerCore.rotation.x += 0.004;

        outerCore.rotation.y -= 0.005;
        outerCore.rotation.z += 0.003;

        // Orbital Rings Spin
        rings[0].rotation.z += 0.006;
        rings[1].rotation.z -= 0.008;
        rings[2].rotation.z += 0.004;

        // Animate Orbiting Satellites
        satelliteMeshes.forEach((mesh) => {
          const sat = mesh.userData;
          const angle = time * sat.speed * 8 + sat.offset;
          mesh.position.x = Math.cos(angle) * sat.distance;
          mesh.position.z = Math.sin(angle) * sat.distance;
          mesh.position.y = Math.sin(angle * 2) * 1.2;

          // Gentle bobbing
          mesh.rotation.y = -angle;
        });

        // Slow particle drift
        particles.rotation.y = time * 0.02;
      }

      renderer.render(scene, camera);
    }

    animate();
  }

  // 2D Canvas Fallback in case WebGL is unavailable
  function init2DCanvasFallback(container) {
    const canvas = document.createElement('canvas');
    canvas.className = 'w-full h-full';
    container.innerHTML = '';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width = canvas.width = container.clientWidth || 600;
    let height = canvas.height = container.clientHeight || 600;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: Math.random() * 2.5 + 1,
      color: Math.random() > 0.5 ? '#3867FF' : '#8B5CF6'
    }));

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Draw cyber radial glow
      const grad = ctx.createRadialGradient(width / 2, height / 2, 20, width / 2, height / 2, width / 2);
      grad.addColorStop(0, 'rgba(56, 103, 255, 0.15)');
      grad.addColorStop(0.5, 'rgba(139, 92, 246, 0.08)');
      grad.addColorStop(1, 'rgba(8, 11, 20, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw connecting lines and particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 100) {
            ctx.strokeStyle = `rgba(56, 103, 255, ${1 - dist / 100})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }
    draw();

    window.addEventListener('resize', () => {
      width = canvas.width = container.clientWidth || 600;
      height = canvas.height = container.clientHeight || 600;
    });
  }

  window.initThreeHero = initThreeHero;
})();
