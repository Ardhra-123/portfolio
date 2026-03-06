/* ============================================================
   main.js — Cursor, Navbar, Skills, Counters, Form, Interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    // =============================================
    // 1. CUSTOM GLOWING CURSOR
    // =============================================
    const cursorEl = document.getElementById('cursor');
    const dot = cursorEl && cursorEl.querySelector('.cursor-dot');
    const ring = cursorEl && cursorEl.querySelector('.cursor-ring');

    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) {
        document.body.classList.add('touch');
        if (cursorEl) cursorEl.style.display = 'none';
    }

    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
        if (dot) {
            // Snappy dot
            dot.style.left = mx + 'px';
            dot.style.top = my + 'px';
        }
    });

    (function animRing() {
        // Elastic smooth ring
        rx += (mx - rx) * 0.15;
        ry += (my - ry) * 0.15;
        if (ring) {
            ring.style.left = rx + 'px';
            ring.style.top = ry + 'px';
        }
        requestAnimationFrame(animRing);
    })();

    // Magnetic buttons and links
    document.querySelectorAll('a, button, .pill, .skill-big-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursorEl) cursorEl.classList.add('hov');
        });
        el.addEventListener('mousemove', e => {
            // Apply magnetic pull only to interactive small elements like buttons
            if (el.classList.contains('btn') || el.classList.contains('hero-social')) {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                el.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
            }
        });
        el.addEventListener('mouseleave', () => {
            if (cursorEl) cursorEl.classList.remove('hov');
            if (el.classList.contains('btn') || el.classList.contains('hero-social')) {
                el.style.transform = `translate(0px, 0px)`;
            }
        });
    });

    // =============================================
    // 2. NAVBAR — shrink + active link tracking
    // =============================================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const allSecs = document.querySelectorAll('section[id]');

    function onScroll() {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 60);

        let cur = '';
        allSecs.forEach(s => {
            if (window.scrollY >= s.offsetTop - 130) cur = s.id;
        });
        navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + cur);
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // =============================================
    // 3. HAMBURGER MENU
    // =============================================
    const hamburger = document.getElementById('hamburger');
    const navLinksEl = document.getElementById('navLinks');
    if (hamburger && navLinksEl) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            navLinksEl.classList.toggle('open');
        });
        navLinksEl.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                hamburger.classList.remove('open');
                navLinksEl.classList.remove('open');
            });
        });
    }

    // =============================================
    // 4. SMOOTH SCROLL
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const t = document.querySelector(a.getAttribute('href'));
            if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
        });
    });

    // =============================================
    // 5. SKILL BAR ANIMATION on scroll
    // =============================================
    const skillsSec = document.getElementById('skills');
    if (skillsSec) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.querySelectorAll('.skc-bar-fill').forEach(bar => {
                        bar.style.width = bar.dataset.width + '%';
                    });
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.25 });
        io.observe(skillsSec);
    }

    // =============================================
    // 6. PARALLAX HERO BACKGROUND ORBS
    // =============================================
    document.addEventListener('mousemove', e => {
        const px = (e.clientX / window.innerWidth - 0.5) * 22;
        const py = (e.clientY / window.innerHeight - 0.5) * 22;

        document.querySelectorAll('.chip').forEach((chip, i) => {
            const factor = 0.5 + i * 0.15;
            chip.style.transform = `translate(${px * factor}px, ${py * factor - 10}px)`;
        });
    });

    // GSAP ScrollTrigger code moved to animations.js to avoid duplicate triggers

    // =============================================
    // 8. CONTACT FORM — floating labels + success
    // =============================================
    const form = document.getElementById('contactForm');
    const success = document.getElementById('successOverlay');
    const resetBtn = document.getElementById('resetFormBtn');
    const submitBtn = document.getElementById('submitBtn');
    const btnLabel = document.getElementById('btnLabel');
    const btnIcon = document.getElementById('btnIcon');

    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('fName').value.trim();
            const email = document.getElementById('fEmail').value.trim();
            const message = document.getElementById('fMessage').value.trim();
            if (!name || !email || !message) return;

            // Loading state
            submitBtn.disabled = true;
            if (btnLabel) btnLabel.textContent = 'Sending...';
            if (btnIcon) btnIcon.className = 'fas fa-spinner fa-spin';

            setTimeout(() => {
                submitBtn.disabled = false;
                if (btnLabel) btnLabel.textContent = 'Send Message';
                if (btnIcon) btnIcon.className = 'fas fa-paper-plane';
                if (success) {
                    success.classList.add('show');
                    // Reset SVG animations
                    const circle = success.querySelector('.success-circle');
                    const tick = success.querySelector('.success-tick');
                    [circle, tick].forEach(el => { if (el) { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; } });
                }
                form.reset();
            }, 1800);
        });
    }

    if (resetBtn && success) {
        resetBtn.addEventListener('click', () => success.classList.remove('show'));
    }

    // =============================================
    // 9. BUTTON RIPPLE EFFECT
    // =============================================
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const r = btn.getBoundingClientRect();
            const size = Math.max(r.width, r.height) * 2;
            const span = document.createElement('span');
            span.style.cssText = `
        position:absolute;border-radius:50%;
        background:rgba(255,255,255,.12);
        width:${size}px;height:${size}px;
        left:${e.clientX - r.left - size / 2}px;
        top:${e.clientY - r.top - size / 2}px;
        transform:scale(0);
        animation:ripple .6s linear;
        pointer-events:none;z-index:0;
      `;
            document.head.insertAdjacentHTML('beforeend', `<style>@keyframes ripple{to{transform:scale(4);opacity:0}}</style>`);
            btn.appendChild(span);
            setTimeout(() => span.remove(), 700);
        });
    });

    // =============================================
    // 10. NAV LOGO hover spark
    // =============================================
    const logo = document.querySelector('.nav-logo');
    if (logo) {
        logo.style.cursor = 'none';
        logo.addEventListener('mouseenter', () => {
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(logo, { letterSpacing: '0px' }, { letterSpacing: '2px', duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1 });
            }
        });
    }

});
