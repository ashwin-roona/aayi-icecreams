/* ===== THREE.JS SCENES — MILJO ===== */

function makeRenderer(canvas, alpha = true) {
  if (!canvas || typeof THREE === 'undefined') return null;
  const r = new THREE.WebGLRenderer({ canvas, alpha, antialias:true });
  r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  return r;
}

function makeParticles(count, spread, colors) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  colors = colors.map(c => new THREE.Color(c));
  for (let i = 0; i < count; i++) {
    pos[i*3]   = (Math.random()-.5) * spread[0];
    pos[i*3+1] = (Math.random()-.5) * spread[1];
    pos[i*3+2] = (Math.random()-.5) * (spread[2] || spread[0]);
    const c = colors[Math.floor(Math.random()*colors.length)];
    col[i*3]=c.r; col[i*3+1]=c.g; col[i*3+2]=c.b;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return new THREE.Points(geo, new THREE.PointsMaterial({ size:.06, vertexColors:true, transparent:true, opacity:.7 }));
}

/* ---- HERO SCENE ---- */
function initHeroScene() {
  const canvas = document.getElementById('hero-canvas');
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 5;

  // Sprinkle particles in ice cream colors
  const particles = makeParticles(300, [22, 16, 10], ['#3A045B','#E040FB','#FF9800','#FFF8F0','#F5A623','#FF6B9D']);
  scene.add(particles);

  // Floating ice cream scoops orbiting around center
  const scoopColors = [0x3A045B, 0xE040FB, 0xFF9800, 0xF5A623, 0x3A045B, 0xFF6B9D];
  const scoops = scoopColors.map((c, i) => {
    const scoop = new THREE.Mesh(
      new THREE.SphereGeometry(0.2 + Math.random() * 0.18, 28, 28),
      new THREE.MeshPhongMaterial({ color: c, opacity: 0.55, transparent: true })
    );
    const angle = (i / scoopColors.length) * Math.PI * 2;
    const radius = 3.0 + (i % 2) * 1.0;
    scoop.position.set(Math.cos(angle) * radius, Math.sin(angle) * 2.2, (Math.random() - 0.5) * 2);
    scoop.userData = { angle, radius, speed: 0.003 + Math.random() * 0.002, vOffset: i * 1.1 };
    scene.add(scoop); return scoop;
  });

  // Subtle glow ring around the ice cream bowl
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.1, 0.05, 8, 64),
    new THREE.MeshPhongMaterial({ color: 0x3A045B, wireframe: true, opacity: 0.1, transparent: true })
  );
  scene.add(ring);

  scene.add(new THREE.PointLight(0x3A045B, 2, 20));
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));

  let mouse = { x: 0, y: 0 };
  window.addEventListener('mousemove', e => {
    mouse.x = (e.clientX / window.innerWidth - .5) * 2;
    mouse.y = -(e.clientY / window.innerHeight - .5) * 2;
  });

  function resize() {
    const w = canvas.parentElement?.clientWidth || window.innerWidth;
    const h = canvas.parentElement?.clientHeight || window.innerHeight;
    r.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  let t = 0;
  (function tick() {
    requestAnimationFrame(tick); t += .005;
    ring.rotation.y = t * 0.3 + mouse.x * 0.1;
    ring.rotation.x = t * 0.15 + mouse.y * 0.1;
    scoops.forEach(s => {
      s.userData.angle += s.userData.speed;
      s.position.x = Math.cos(s.userData.angle) * s.userData.radius;
      s.position.y = Math.sin(s.userData.angle * 0.7) * 2.2 + Math.sin(t + s.userData.vOffset) * 0.3;
      s.rotation.y += 0.012;
    });
    const p = particles.geometry.attributes.position.array;
    for (let i = 0; i < 300; i++) p[i * 3 + 1] += Math.sin(t * 2 + i) * .0008;
    particles.geometry.attributes.position.needsUpdate = true;
    r.render(scene, camera);
  })();
}

/* ---- SHOWCASE WAVE ---- */
function initShowcaseScene() {
  const canvas = document.getElementById('showcase-canvas');
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 2, 8); camera.lookAt(0, 0, 0);

  const geo = new THREE.PlaneGeometry(20, 10, 60, 30);
  const plane = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color:0xffffff, wireframe:true, opacity:.2, transparent:true }));
  plane.rotation.x = -Math.PI/4;
  scene.add(plane);

  function resize() {
    const w = canvas.parentElement?.clientWidth || 1200;
    const h = canvas.parentElement?.clientHeight || 450;
    r.setSize(w, h); camera.aspect = w/h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  let t = 0;
  (function tick() {
    requestAnimationFrame(tick); t += .018;
    const pos = geo.attributes.position;
    for (let i=0; i<pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, Math.sin(x*.5+t)*.3 + Math.cos(y*.5+t)*.25);
    }
    pos.needsUpdate = true;
    r.render(scene, camera);
  })();
}

/* ---- NEWSLETTER SPHERES ---- */
function initNewsletterScene() {
  const canvas = document.getElementById('newsletter-canvas');
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 6;

  const cols = [0x3A045B,0xE040FB,0x9B4DCA,0xFF9800,0x00BFA5,0xF5A623];
  const spheres = Array.from({ length:14 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(Math.random()*.4+.1,16,16),
      new THREE.MeshPhongMaterial({ color:cols[i%cols.length], opacity:.45, transparent:true })
    );
    m.position.set((Math.random()-.5)*10, (Math.random()-.5)*6, (Math.random()-.5)*4);
    m.userData = { vx:(Math.random()-.5)*.008, vy:(Math.random()-.5)*.008 };
    scene.add(m); return m;
  });
  scene.add(new THREE.PointLight(0xffffff,1,20));
  scene.add(new THREE.AmbientLight(0xffffff,.5));

  function resize() {
    const w = canvas.parentElement?.clientWidth || 600;
    const h = canvas.parentElement?.clientHeight || 300;
    r.setSize(w,h); camera.aspect=w/h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  (function tick() {
    requestAnimationFrame(tick);
    spheres.forEach(s => {
      s.position.x += s.userData.vx; s.position.y += s.userData.vy;
      if (Math.abs(s.position.x) > 5.5) s.userData.vx *= -1;
      if (Math.abs(s.position.y) > 3.5) s.userData.vy *= -1;
      s.rotation.y += .008;
    });
    r.render(scene, camera);
  })();
}

/* ---- PROCESS SCENE ---- */
function initProcessScene() {
  const canvas = document.getElementById('process-canvas');
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 5;

  const particles = makeParticles(150, [20, 14], ['#3A045B','#E040FB','#9B4DCA']);
  scene.add(particles);

  function resize() {
    const el = canvas.parentElement;
    const w = el?.clientWidth || 1200, h = el?.clientHeight || 500;
    r.setSize(w, h); camera.aspect = w/h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  let t = 0;
  (function tick() {
    requestAnimationFrame(tick); t += .004;
    const p = particles.geometry.attributes.position.array;
    for (let i=0; i<150; i++) { p[i*3] += Math.sin(t+i)*.001; p[i*3+1] += Math.cos(t+i*.5)*.001; }
    particles.geometry.attributes.position.needsUpdate = true;
    r.render(scene, camera);
  })();
}

/* ---- PAGE HERO SCENE ---- */
function initPageHeroScene() {
  const canvas = document.getElementById('page-hero-canvas');
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 5;

  const particles = makeParticles(180, [20, 14], ['#ffffff','#E040FB','#F5A623','#00BFA5']);
  particles.material.opacity = .4;
  scene.add(particles);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2,.12,8,60),
    new THREE.MeshBasicMaterial({ color:0xffffff, wireframe:true, opacity:.1, transparent:true })
  );
  scene.add(ring);

  function resize() {
    const el = canvas.parentElement;
    const w = el?.clientWidth || 1200, h = el?.clientHeight || 420;
    r.setSize(w,h); camera.aspect=w/h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  let t = 0;
  (function tick() {
    requestAnimationFrame(tick); t += .006;
    ring.rotation.y = t*.3; ring.rotation.x = t*.2;
    const p = particles.geometry.attributes.position.array;
    for (let i=0; i<180; i++) p[i*3+1] += Math.sin(t+i*.2)*.001;
    particles.geometry.attributes.position.needsUpdate = true;
    r.render(scene, camera);
  })();
}

/* ---- PRELOADER SCOOPS ---- */
function initPreloaderScene() {
  const canvas = document.getElementById('preloader-canvas');
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 4;
  r.setSize(160, 160);

  const cols = [0x3A045B, 0xE040FB, 0xFF9800];
  const scoops = cols.map((c, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.5,32,32), new THREE.MeshPhongMaterial({ color:c }));
    m.position.set((i-1)*1.1, 0, 0);
    scene.add(m); return m;
  });
  scene.add(new THREE.PointLight(0xffffff,2,10));
  scene.add(new THREE.AmbientLight(0xffffff,.5));

  let t = 0;
  (function tick() {
    requestAnimationFrame(tick); t += .05;
    scoops.forEach((s,i) => { s.position.y = Math.sin(t+i*1.2)*.3; s.rotation.y = t; });
    r.render(scene, camera);
  })();
}

/* ---- VIRTUAL TOUR / CTA CANVAS ---- */
function initGenericCanvas(id) {
  const canvas = document.getElementById(id);
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 5;
  const particles = makeParticles(100, [18, 12], ['#ffffff','#E040FB']);
  particles.material.opacity = .3; scene.add(particles);

  function resize() {
    const el = canvas.parentElement;
    const w = el?.clientWidth || 800, h = el?.clientHeight || 300;
    r.setSize(w, h); camera.aspect=w/h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  let t = 0;
  (function tick() {
    requestAnimationFrame(tick); t += .005;
    const p = particles.geometry.attributes.position.array;
    for (let i=0; i<100; i++) p[i*3+1] += Math.sin(t+i)*.001;
    particles.geometry.attributes.position.needsUpdate = true;
    r.render(scene, camera);
  })();
}

/* ---- STORE MAP CANVAS ---- */
function initStoreMapScene() {
  const canvas = document.getElementById('store-map-canvas');
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 5;

  const geo = new THREE.PlaneGeometry(10, 8, 20, 16);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color:0x3A045B, wireframe:true, opacity:.1, transparent:true }));
  scene.add(mesh);
  const particles = makeParticles(60, [10,8], ['#3A045B','#E040FB']);
  particles.material.opacity = .5; scene.add(particles);

  function resize() {
    const el = canvas.parentElement;
    const w = el?.clientWidth || 600, h = el?.clientHeight || 380;
    r.setSize(w, h); camera.aspect=w/h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  let t = 0;
  (function tick() {
    requestAnimationFrame(tick); t += .008;
    const pos = geo.attributes.position;
    for (let i=0; i<pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i)*.5+t)*.1);
    pos.needsUpdate = true;
    r.render(scene, camera);
  })();
}

/* ---- SUCCESS CONFETTI ---- */
function initSuccessScene() {
  const canvas = document.getElementById('success-canvas');
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 5;

  const colors = [0x3A045B,0xE040FB,0xFF9800,0x00BFA5,0xFFD700];
  const confetti = Array.from({ length:80 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(.08,.08,.02), new THREE.MeshBasicMaterial({ color:colors[i%colors.length] }));
    m.position.set((Math.random()-.5)*10, Math.random()*8+2, (Math.random()-.5)*4);
    m.userData = { vy:-(Math.random()*.03+.01), rx:Math.random()*.05, ry:Math.random()*.05 };
    scene.add(m); return m;
  });

  function resize() {
    const el = canvas.parentElement;
    const w = el?.clientWidth || 600, h = el?.clientHeight || 400;
    r.setSize(w, h); camera.aspect=w/h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  (function tick() {
    requestAnimationFrame(tick);
    confetti.forEach(p => {
      p.position.y += p.userData.vy;
      p.rotation.x += p.userData.rx; p.rotation.y += p.userData.ry;
      if (p.position.y < -5) p.position.y = 8;
    });
    r.render(scene, camera);
  })();
}

/* ---- CHECKOUT BG ---- */
function initCheckoutScene() {
  const canvas = document.getElementById('checkout-canvas');
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 100);
  camera.position.z = 5;
  r.setSize(window.innerWidth, window.innerHeight);
  const particles = makeParticles(100, [20,15], ['#3A045B','#E040FB']);
  particles.material.opacity = .4; scene.add(particles);
  window.addEventListener('resize', () => { r.setSize(window.innerWidth, window.innerHeight); camera.aspect = window.innerWidth/window.innerHeight; camera.updateProjectionMatrix(); });
  (function tick() { requestAnimationFrame(tick); r.render(scene, camera); })();
}

/* ---- CARD CANVAS ---- */
function initCardScene() {
  const canvas = document.getElementById('card-canvas');
  const r = makeRenderer(canvas); if (!r) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth/canvas.clientHeight, 0.1, 10);
  camera.position.z = 2;
  r.setSize(canvas.clientWidth, canvas.clientHeight);
  const particles = makeParticles(50, [4, 3, 1], ['#ffffff']);
  particles.material.opacity = .8; scene.add(particles);
  (function tick() {
    requestAnimationFrame(tick);
    const p = particles.geometry.attributes.position.array;
    for (let i=0; i<50; i++) { p[i*3]+=(Math.random()-.5)*.002; p[i*3+1]+=(Math.random()-.5)*.002; }
    particles.geometry.attributes.position.needsUpdate = true;
    r.render(scene, camera);
  })();
}

/* ---- INIT ALL ON DOM READY ---- */
document.addEventListener('DOMContentLoaded', () => {
  initPreloaderScene();
  initShowcaseScene();
  initNewsletterScene();
  initProcessScene();
  initPageHeroScene();
  initStoreMapScene();
  ['vt-canvas','cta-canvas','sustain-canvas','offer-canvas','contact-map-canvas'].forEach(id => initGenericCanvas(id));
  if (document.getElementById('checkout-canvas')) initCheckoutScene();
  if (document.getElementById('card-canvas')) initCardScene();
  if (document.getElementById('success-canvas')) initSuccessScene();
});
