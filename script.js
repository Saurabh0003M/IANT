// ============================================================
//  IANT — Upgraded Script
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCursor();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initCounters();
    initContactForm();
    initTechCards();
    initWebGL();
    console.log('🚀 IANT — Systems Online');
});

// ===================== LOADER =====================
function initLoader() {
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (!loader) return;
        setTimeout(() => {
            loader.classList.add('done');
            setTimeout(() => loader.remove(), 700);
        }, 2400);
    });
}

// ===================== CUSTOM CURSOR =====================
function initCursor() {
    const dot  = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left  = mx + 'px';
        dot.style.top   = my + 'px';
    });

    // Smooth ring follow
    (function animRing() {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.left = rx + 'px';
        ring.style.top  = ry + 'px';
        requestAnimationFrame(animRing);
    })();

    document.querySelectorAll('a, button, .svc-card, .tech-card, input, select, textarea').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
    });
}

// ===================== NAVBAR =====================
function initNavbar() {
    const navbar   = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Smooth-scroll
    document.querySelectorAll('[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const target = document.querySelector(link.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            const offset = target.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: offset, behavior: 'smooth' });
            // Close mobile menu if open
            document.getElementById('mobileMenu')?.classList.remove('open');
            document.getElementById('hamburger')?.classList.remove('open');
        });
    });

    // Scroll effects
    const onScroll = () => {
        // Navbar state
        navbar.classList.toggle('scrolled', window.scrollY > 40);

        // Active link
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
        });
        navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + current);
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
}

// ===================== MOBILE MENU =====================
function initMobileMenu() {
    const btn  = document.getElementById('hamburger');
    const menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
        btn.classList.toggle('open');
        menu.classList.toggle('open');
    });
}

// ===================== SCROLL REVEAL =====================
function initScrollReveal() {
    const items = document.querySelectorAll('.reveal-item');
    const techCards = document.querySelectorAll('.tech-card');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    items.forEach(item => observer.observe(item));
    techCards.forEach(card => observer.observe(card));
}

// ===================== COUNTERS =====================
function initCounters() {
    const stats = document.querySelectorAll('.stat-val[data-target]');
    let triggered = false;

    const runCounters = () => {
        if (triggered) return;
        const hero = document.querySelector('.hero-stats');
        if (!hero) return;
        const rect = hero.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
            triggered = true;
            stats.forEach(el => animateCount(el));
        }
    };

    const animateCount = (el) => {
        const target = parseInt(el.dataset.target);
        const dur = 2000;
        const step = target / (dur / 16);
        let current = 0;
        const tick = () => {
            current = Math.min(current + step, target);
            el.textContent = Math.floor(current);
            if (current < target) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', runCounters, { passive: true });
    runCounters();
}

// ===================== CONTACT FORM =====================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const msg  = document.getElementById('message');
    const charEl = document.getElementById('charCount');

    if (msg && charEl) {
        msg.addEventListener('input', () => {
            charEl.textContent = msg.value.length;
        });
    }

    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();

        const data = {
            name:    form.name?.value?.trim(),
            email:   form.email?.value?.trim(),
            subject: form.subject?.value?.trim(),
            message: form.message?.value?.trim(),
        };

        // Validate
        if (!data.name) return notify('Please enter your name.', 'error');
        if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
            return notify('Please enter a valid email.', 'error');
        if (!data.subject) return notify('Please enter a subject.', 'error');
        if (!data.message || data.message.length < 10)
            return notify('Message must be at least 10 characters.', 'error');

        console.log('Form submitted:', data);
        notify('Thank you! We\'ll get back to you within 24 hours.', 'success');
        form.reset();
        if (charEl) charEl.textContent = '0';
    });
}

// ===================== TECH CARD BUTTONS =====================
function initTechCards() {
    document.querySelectorAll('.tech-explore-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const tech = btn.dataset.tech;
            notify(`Exploring ${tech} courses…`, 'success');
        });
    });
}

// ===================== NOTIFICATION =====================
function notify(message, type = 'success') {
    const el  = document.getElementById('notification');
    const txt = document.getElementById('notif-msg');
    const cls = document.getElementById('notif-close');
    if (!el || !txt) return;

    txt.textContent = message;
    el.className = `notification ${type}`;

    let timer = setTimeout(() => el.classList.add('hidden'), 4000);
    cls?.addEventListener('click', () => {
        clearTimeout(timer);
        el.classList.add('hidden');
    }, { once: true });
}

// ===================== THREE.JS BACKGROUND =====================
function initWebGL() {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    camera.position.z = 5;

    // Wireframe icosahedron
    const geo  = new THREE.IcosahedronGeometry(2.2, 1);
    const mat  = new THREE.MeshBasicMaterial({
        color: 0x4F8FFF, wireframe: true,
        transparent: true, opacity: 0.06
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    // Particle cloud — more refined, smaller, blue-tinted
    const N = 1200;
    const pos = new Float32Array(N * 3);
    const cols = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi   = Math.acos(2 * Math.random() - 1);
        const r     = 2 + Math.random() * 6;
        pos[i*3]   = r * Math.sin(phi) * Math.cos(theta);
        pos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
        pos[i*3+2] = r * Math.cos(phi);
        // Subtle blue/teal palette
        cols[i*3]   = 0.25 + Math.random() * 0.3;
        cols[i*3+1] = 0.45 + Math.random() * 0.3;
        cols[i*3+2] = 0.8 + Math.random() * 0.2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color',    new THREE.BufferAttribute(cols, 3));
    const pMat = new THREE.PointsMaterial({
        size: 0.02, vertexColors: true,
        transparent: true, opacity: 0.7
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', e => {
        mouseX = (e.clientX / innerWidth  - 0.5) * 2;
        mouseY = (e.clientY / innerHeight - 0.5) * 2;
    });

    const clock = new THREE.Clock();
    const tick = () => {
        requestAnimationFrame(tick);
        const t = clock.getElapsedTime();
        mesh.rotation.x   = t * 0.04;
        mesh.rotation.y   = t * 0.07;
        points.rotation.y = t * 0.03;
        camera.position.x += (mouseX * 0.4 - camera.position.x) * 0.04;
        camera.position.y += (-mouseY * 0.3 - camera.position.y) * 0.04;
        camera.lookAt(scene.position);
        renderer.render(scene, camera);
    };
    tick();

    window.addEventListener('resize', () => {
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(innerWidth, innerHeight);
    });
}

// ===================== KONAMI EASTER EGG =====================
let kCode = [];
const kPattern = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
document.addEventListener('keydown', e => {
    kCode.push(e.key);
    kCode = kCode.slice(-10);
    if (kCode.join(',') === kPattern.join(',')) {
        notify('🎮 ULTRA MODE ACTIVATED!', 'success');
        document.body.style.animation = 'hue-spin 3s linear infinite';
        const s = document.createElement('style');
        s.textContent = '@keyframes hue-spin{0%{filter:hue-rotate(0deg)}100%{filter:hue-rotate(360deg)}}';
        document.head.appendChild(s);
        setTimeout(() => { document.body.style.animation = ''; s.remove(); }, 8000);
    }
});