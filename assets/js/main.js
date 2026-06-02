/* ============================================================
   BLUEDROP SOLAR & IRRIGATION — main.js
   Version 2.0 | Powered by Blaxium (blaxium.com)
   ============================================================ */

'use strict';

/* ── Page Loader ─────────────────────────────────────────────── */
const loader = document.getElementById('page-loader');
window.addEventListener('load', () => {
  setTimeout(() => { loader && loader.classList.add('hidden'); }, 600);
});

/* ── Scroll Progress Bar ─────────────────────────────────────── */
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;

/* ── Active Menu: add `.active` to the current page link ───────────────── */
(function markActiveNav(){
  try {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(a => {
      const href = a.getAttribute('href'); if(!href) return;
      const hrefBase = href.split('/').pop();
      if (hrefBase === path) a.classList.add('active');
    });
  } catch (e) { /* silent */ }
})();
  if (progressBar) progressBar.style.width = scrolled + '%';
});

/* ── Navbar scroll behaviour ─────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

/* ── Mobile Nav Toggle ───────────────────────────────────────── */
const navToggle = document.querySelector('.nav-toggle');
const navMenu   = document.querySelector('.nav-menu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });
  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ── Custom Cursor ───────────────────────────────────────────── */
(function initCursor() {
  if (window.matchMedia('(hover: none)').matches) return;
  const dot  = document.createElement('div');
  const ring = document.createElement('div');
  dot.className  = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
  document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });

  (function animateCursor() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    dot.style.left  = mouseX - 4 + 'px';
    dot.style.top   = mouseY - 4 + 'px';
    ring.style.left = ringX - 16 + 'px';
    ring.style.top  = ringY - 16 + 'px';
    requestAnimationFrame(animateCursor);
  })();

  document.querySelectorAll('a, button, .service-card, .tool-card, .blog-card').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width = '48px'; ring.style.height = '48px'; ring.style.borderColor = 'rgba(76,175,80,0.6)'; });
    el.addEventListener('mouseleave', () => { ring.style.width = '32px'; ring.style.height = '32px'; ring.style.borderColor = 'rgba(26,115,232,0.4)'; });
  });
})();

/* ── Scroll-to-Top ───────────────────────────────────────────── */
const scrollTopBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
  if (!scrollTopBtn) return;
  scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
}, { passive: true });
scrollTopBtn && scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── Animated Stats Counter ──────────────────────────────────── */
function animateCounter(el, target, duration = 2000) {
  const start  = performance.now();
  const isDecimal = String(target).includes('.');
  (function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = target * eased;
    el.textContent = isDecimal ? current.toFixed(1) : Math.round(current).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
  })(start);
}

const statsSection = document.getElementById('stats');
if (statsSection) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-number').forEach(el => {
          const target = parseFloat(el.dataset.target);
          animateCounter(el, target);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });
  observer.observe(statsSection);
}

/* ── Reduced Motion Toggle ───────────────────────────────────── */
const motionToggle = document.querySelector('.motion-toggle');
if (motionToggle) {
  const stored = localStorage.getItem('reduced-motion') === 'true';
  if (stored) { motionToggle.classList.add('active'); document.body.classList.add('reduced-motion'); }
  motionToggle.addEventListener('click', () => {
    motionToggle.classList.toggle('active');
    document.body.classList.toggle('reduced-motion');
    localStorage.setItem('reduced-motion', motionToggle.classList.contains('active'));
    if (typeof AOS !== 'undefined') AOS.refresh();
  });
}

/* ── Three.js Hero Particle Field ────────────────────────────── */
(function initThreeHero() {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000);
  camera.position.z = 5;

  // Particle geometry
  const count  = 1200;
  const positions = new Float32Array(count * 3);
  const colors    = new Float32Array(count * 3);
  const c1 = new THREE.Color('#1A73E8');
  const c2 = new THREE.Color('#4CAF50');
  for (let i = 0; i < count; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 22;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    const t   = Math.random();
    const col = c1.clone().lerp(c2, t);
    colors[i * 3]     = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color',    new THREE.BufferAttribute(colors,    3));
  const mat = new THREE.PointsMaterial({ size: 0.055, vertexColors: true, transparent: true, opacity: 0.7 });
  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  // Water drop wireframe hint
  const dropGeo = new THREE.SphereGeometry(1.4, 12, 12);
  const dropMat = new THREE.MeshBasicMaterial({ color: 0x4CAF50, wireframe: true, transparent: true, opacity: 0.04 });
  const dropMesh = new THREE.Mesh(dropGeo, dropMat);
  scene.add(dropMesh);

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth  - 0.5) * 0.3;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.2;
  });

  const clock = new THREE.Clock();
  (function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    particles.rotation.y = t * 0.04 + mouseX;
    particles.rotation.x = mouseY * 0.5;
    dropMesh.rotation.y  = t * 0.12;
    dropMesh.rotation.x  = Math.sin(t * 0.3) * 0.2;
    renderer.render(scene, camera);
  })();

  window.addEventListener('resize', () => {
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
})();

/* ── AOS Init ────────────────────────────────────────────────── */
if (typeof AOS !== 'undefined') {
  AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic', offset: 60 });
}

/* ── Swiper: Testimonials ────────────────────────────────────── */
if (typeof Swiper !== 'undefined' && document.querySelector('.swiper-testimonials')) {
  new Swiper('.swiper-testimonials', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: {
      640:  { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });
}
