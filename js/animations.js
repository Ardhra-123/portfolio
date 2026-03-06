/* ============================================================
   animations.js — v2.0 · Rose/Amber/Emerald palette
   3D Canvas · Particles · Typed · Tilt · AOS · GSAP
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // =============================================
  // 1. 3D ANIMATED NODE CANVAS BACKGROUND
  // =============================================
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    nodes.forEach(n => { n.x = Math.random() * W; n.y = Math.random() * H; });
  });

  const palette = ['#f43f5e', '#f59e0b', '#10b981', '#8b5cf6', '#6366f1'];

  const nodes = Array.from({ length: 65 }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.38,
    vy: (Math.random() - 0.5) * 0.38,
    r: Math.random() * 2.5 + 0.8,
    color: palette[Math.floor(Math.random() * palette.length)],
    pulse: Math.random() * Math.PI * 2   // phase offset for pulsing
  }));

  let frame = 0;
  function drawCanvas() {
    ctx.clearRect(0, 0, W, H);
    frame++;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];

      // Draw connections
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = n.x - nodes[j].x;
        const dy = n.y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          ctx.beginPath();
          // Color interpolation between the two nodes
          const alpha = 0.08 * (1 - dist / 160);
          ctx.strokeStyle = `rgba(244,63,94,${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }

      // Pulsing node glow
      const pulse = Math.sin(frame * 0.02 + n.pulse);
      const gR = n.r + pulse * 1.5;

      // Glow halo
      const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, gR * 4);
      grad.addColorStop(0, n.color + 'aa');
      grad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(n.x, n.y, gR * 4, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Core dot
      ctx.beginPath();
      ctx.arc(n.x, n.y, gR, 0, Math.PI * 2);
      ctx.fillStyle = n.color + '99';
      ctx.fill();

      // Move
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    }
    requestAnimationFrame(drawCanvas);
  }
  drawCanvas();

  // =============================================
  // 2. PARTICLES.JS — new palette
  // =============================================
  if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
      particles: {
        number: { value: 55, density: { enable: true, value_area: 900 } },
        color: { value: ['#f43f5e', '#f59e0b', '#10b981', '#8b5cf6'] },
        shape: { type: 'circle' },
        opacity: {
          value: 0.38, random: true,
          anim: { enable: true, speed: 0.7, opacity_min: 0.05, sync: false }
        },
        size: {
          value: 2.5, random: true,
          anim: { enable: true, speed: 1.8, size_min: 0.3, sync: false }
        },
        line_linked: {
          enable: true, distance: 130,
          color: '#f43f5e', opacity: 0.07, width: 0.8
        },
        move: {
          enable: true, speed: 1.0, direction: 'none',
          random: true, out_mode: 'out', bounce: false
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'bubble' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          bubble: { distance: 140, size: 7, duration: 0.5, opacity: 0.8 },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }

  // =============================================
  // 3. TYPED.JS
  // =============================================
  if (typeof Typed !== 'undefined') {
    new Typed('#typed-role', {
      strings: [
        'Student Developer.',
        'Python Enthusiast.',
        'Problem Solver.',
        'Tech Innovator.',
        'Future Engineer.',
        'Code Dreamer.'
      ],
      typeSpeed: 58,
      backSpeed: 36,
      backDelay: 1900,
      loop: true,
      showCursor: false
    });
  }

  // =============================================
  // 4. VANILLA TILT — enhanced
  // =============================================
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
      max: 12,
      speed: 380,
      glare: true,
      'max-glare': 0.18,
      perspective: 900,
      scale: 1.04,
      easing: 'cubic-bezier(.03,.98,.52,.99)',
      gyroscope: true
    });
  }

  // =============================================
  // 5. GSAP MIGRATED (formerly AOS)
  // =============================================
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Animate generic section tags and subtitles
    gsap.utils.toArray('.section-tag, .section-sub').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        { scrollTrigger: { trigger: el, start: 'top 85%' }, opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
      );
    });

    // About section elements
    gsap.from('.about-img-side', { scrollTrigger: { trigger: '#about', start: 'top 80%' }, x: -50, opacity: 0, duration: 0.8, ease: 'power3.out' });
    gsap.from('.about-text-side', { scrollTrigger: { trigger: '#about', start: 'top 80%' }, x: 50, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.2 });
    gsap.from('.highlight-item', { scrollTrigger: { trigger: '.about-highlights', start: 'top 85%' }, scale: 0.8, opacity: 0, duration: 0.6, ease: 'back.out(1.5)', stagger: 0.15, delay: 0.3 });
    gsap.from('.extra-skills', { scrollTrigger: { trigger: '.extra-skills', start: 'top 85%' }, y: 30, opacity: 0, duration: 0.6, ease: 'power3.out' });
    gsap.from('.projects-cta', { scrollTrigger: { trigger: '.projects-cta', start: 'top 85%' }, y: 30, opacity: 0, duration: 0.6, ease: 'power3.out' });
  }

  // =============================================
  // 6. GSAP HERO ENTRANCE  + advanced effects
  // =============================================
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // --- Hero staggered entrance ---
    const tl = gsap.timeline({ delay: 0.2 });
    tl.to('#heroBadge', { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' })
      .to('#heroGreeting', { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, '-=0.35')
      .to('#heroName', { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' }, '-=0.4')
      .to('#heroTagline', { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, '-=0.4')
      .to('#heroBio', { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, '-=0.35')
      .to('#heroCta', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .to('#heroSocials', { opacity: 1, duration: 0.55, ease: 'power3.out' }, '-=0.2');

    // --- Chip floats (desktop) ---
    gsap.to('.chip-1', { y: -14, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to('.chip-2', { y: -9, duration: 4.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1 });
    gsap.to('.chip-3', { y: -16, duration: 3.7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 });
    gsap.to('.chip-4', { y: -11, duration: 2.9, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5 });

    // --- About image pulse ring ---
    gsap.to('.img-glow-ring', { scale: 1.18, opacity: 0.85, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });

    // --- Skill cards 3D stagger with elastic bounce ---
    gsap.from('.skill-big-card', {
      scrollTrigger: { trigger: '#skills', start: 'top 75%' },
      y: 100, opacity: 0, rotationX: 45, rotationZ: -5, duration: 1.2, ease: 'elastic.out(1, 0.5)',
      stagger: 0.15
    });

    // --- Extra pills stagger ---
    gsap.from('.pill', {
      scrollTrigger: { trigger: '.extra-pills', start: 'top 85%' },
      scale: 0.2, opacity: 0, rotation: 15, duration: 0.8, ease: 'back.out(2)',
      stagger: 0.08
    });

    // --- Project cards 3D fan entrance ---
    gsap.from('.proj-card', {
      scrollTrigger: { trigger: '#projects', start: 'top 75%' },
      y: 120, opacity: 0, rotationY: 30, rotationX: 15, duration: 1.2, ease: 'power4.out',
      stagger: 0.2
    });

    // --- Contact section slide in ---
    gsap.from('.contact-info-card', {
      scrollTrigger: { trigger: '#contact', start: 'top 80%' },
      x: -60, opacity: 0, duration: 0.85, ease: 'power3.out'
    });
    gsap.from('.contact-form-wrap', {
      scrollTrigger: { trigger: '#contact', start: 'top 80%' },
      x: 60, opacity: 0, duration: 0.85, ease: 'power3.out', delay: 0.15
    });

    // --- Contact detail items stagger ---
    gsap.from('.cid-item', {
      scrollTrigger: { trigger: '.cic-details', start: 'top 88%' },
      x: -30, opacity: 0, duration: 0.5, ease: 'power3.out',
      stagger: 0.1, delay: 0.3
    });

    // --- Section titles glow pulse on view ---
    gsap.utils.toArray('.section-title').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 32 },
        {
          scrollTrigger: { trigger: el, start: 'top 88%' },
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out'
        }
      );
    });

    // --- Footer wave entrance ---
    gsap.from('.footer-inner', {
      scrollTrigger: { trigger: '#footer', start: 'top 92%' },
      y: 40, opacity: 0, duration: 0.9, ease: 'power3.out'
    });

    // --- Continuous glow pulse on project visual icons ---
    gsap.to('.proj-vis-icon', {
      textShadow: '0 0 40px currentColor',
      duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.4
    });

    // --- Skill bar percent label bounce ---
    gsap.to('.skc-pct', {
      scrollTrigger: { trigger: '#skills', start: 'top 78%' },
      scale: 1.15, duration: 0.35, ease: 'back.out(3)',
      yoyo: true, repeat: 1, stagger: 0.1
    });
  }
});
