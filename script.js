// ================================================================
//  Reshmail Aftab — Portfolio Script
//  Features: Custom Cursor · Page Transitions · Scroll Reveal
//           · Navbar · Scroll Progress · Typing · Form
// ================================================================

document.addEventListener('DOMContentLoaded', () => {

  // ─────────────────────────────────────────────
  // 1. CURRENT YEAR
  // ─────────────────────────────────────────────
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  // ─────────────────────────────────────────────
  // 2. PAGE LOAD — exit transition wipe away
  // ─────────────────────────────────────────────
  const pt = document.getElementById('pageTransition');
  if (pt) {
    pt.classList.add('leaving');
    setTimeout(() => {
      pt.classList.remove('leaving');
      pt.querySelectorAll('.pt-block').forEach(b => b.style.animation = 'none');
    }, 800);
  }

  // Intercept nav links for page-transition effect
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target   = document.querySelector(targetId);
      if (!target) return;

      const nav        = document.querySelector('.nav');
      const navH       = nav ? nav.offsetHeight + 24 : 80;
      const top        = target.getBoundingClientRect().top + window.scrollY - navH;

      // Micro-wipe
      if (pt) {
        pt.querySelectorAll('.pt-block').forEach(b => b.style.animation = '');
        pt.classList.add('entering');
        setTimeout(() => {
          window.scrollTo({ top, behavior: 'instant' });
          pt.classList.remove('entering');
          pt.classList.add('leaving');
          setTimeout(() => pt.classList.remove('leaving'), 600);
        }, 400);
      } else {
        window.scrollTo({ top, behavior: 'smooth' });
      }

      // Close mobile menu
      navMenu.classList.remove('open');
      navBurger.classList.remove('open');
      document.body.classList.remove('no-scroll');
    });
  });


  // ─────────────────────────────────────────────
  // 4. NAVBAR — glass + mobile toggle
  // ─────────────────────────────────────────────
  const nav      = document.getElementById('nav');
  const navBurger = document.getElementById('navBurger');
  const navMenu  = document.getElementById('navMenu');

  if (navBurger && navMenu) {
    navBurger.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navBurger.classList.toggle('open');
      document.body.classList.toggle('no-scroll');
    });
  }

  const updateNavState = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', updateNavState, { passive: true });
  updateNavState();

  // Active link highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  const onNavScroll = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  };
  window.addEventListener('scroll', onNavScroll, { passive: true });
  onNavScroll();


  // ─────────────────────────────────────────────
  // 5. SCROLL PROGRESS BAR
  // ─────────────────────────────────────────────
  const progressBar = document.getElementById('scrollProgress');
  const onProgress = () => {
    if (!progressBar) return;
    const scrolled = document.documentElement.scrollTop;
    const max      = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = max > 0 ? (scrolled / max * 100) + '%' : '0%';
  };
  window.addEventListener('scroll', onProgress, { passive: true });


  // ─────────────────────────────────────────────
  // 6. SCROLL REVEAL — Intersection Observer
  // ─────────────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));


  // ─────────────────────────────────────────────
  // 7. ANIMATED NUMBER COUNTERS (stats in hero)
  // ─────────────────────────────────────────────
  const animateCount = (el, target, suffix = '') => {
    let start = 0;
    const dur   = 1600;
    const step  = 16;
    const inc   = target / (dur / step);
    const tick  = () => {
      start = Math.min(start + inc, target);
      el.textContent = Math.floor(start) + suffix;
      if (start < target) setTimeout(tick, step);
    };
    tick();
  };

  const statEls = document.querySelectorAll('.stat strong');
  let statsDone = false;
  const statsObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !statsDone) {
      statsDone = true;
      const targets = [4, 20, 3];
      const suffixes = ['+', '+', ''];
      statEls.forEach((el, i) => animateCount(el, targets[i], suffixes[i]));
    }
  }, { threshold: 0.5 });
  const heroStats = document.querySelector('.hero__stats');
  if (heroStats) statsObserver.observe(heroStats);


  // ─────────────────────────────────────────────
  // 8. MAGNETIC BUTTONS — subtle pull effect
  // ─────────────────────────────────────────────
  const magnetBtns = document.querySelectorAll('.btn--primary, .btn--outline, .btn--nav');
  magnetBtns.forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect  = btn.getBoundingClientRect();
      const cx    = rect.left + rect.width / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) * 0.3;
      const dy    = (e.clientY - cy) * 0.3;
      btn.style.transform = `translate(${dx}px, ${dy}px) translateY(-3px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });


  // ─────────────────────────────────────────────
  // 9. CONTACT FORM — basic validation & submit
  // ─────────────────────────────────────────────
  const form      = document.getElementById('contactForm');
  const cfSuccess = document.getElementById('cfSuccess');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const name  = form.querySelector('#cf-name').value.trim();
      const email = form.querySelector('#cf-email').value.trim();
      const msg   = form.querySelector('#cf-message').value.trim();

      if (!name || !email || !msg) {
        shakeForm(form);
        return;
      }
      if (!isValidEmail(email)) {
        shakeForm(form.querySelector('#cf-email'));
        return;
      }

      // Submit button loading state
      const submitBtn = form.querySelector('.form-submit, .btn--full');
      if (submitBtn) {
        submitBtn.innerHTML = '<span>Sending…</span>';
        submitBtn.disabled = true;
      }

      // Simulate send (replace with your backend/EmailJS call)
      setTimeout(() => {
        form.reset();
        if (submitBtn) {
          submitBtn.innerHTML = '<span>Send Message</span>';
          submitBtn.disabled = false;
        }
        if (cfSuccess) cfSuccess.classList.add('show');
        setTimeout(() => cfSuccess && cfSuccess.classList.remove('show'), 5000);
      }, 1200);
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  function shakeForm(el) {
    el.animate([
      { transform: 'translateX(0)' },
      { transform: 'translateX(-8px)' },
      { transform: 'translateX(8px)' },
      { transform: 'translateX(-6px)' },
      { transform: 'translateX(0)' }
    ], { duration: 400, easing: 'ease-in-out' });
  }


  // ─────────────────────────────────────────────
  // 10. PROJECT ROW HOVER — tilt effect
  // ─────────────────────────────────────────────
  const projectRows = document.querySelectorAll('.project-row');
  projectRows.forEach(row => {
    row.addEventListener('mousemove', e => {
      const rect = row.getBoundingClientRect();
      const x    = (e.clientX - rect.left) / rect.width  - 0.5;
      const y    = (e.clientY - rect.top)  / rect.height - 0.5;
      const img  = row.querySelector('.project-row__img');
      if (img) img.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg)`;
    });
    row.addEventListener('mouseleave', () => {
      const img = row.querySelector('.project-row__img');
      if (img) img.style.transform = '';
    });
  });


  // ─────────────────────────────────────────────
  // 11. SKILL BLOCK PARALLAX on scroll
  // ─────────────────────────────────────────────
  const skillBlocks = document.querySelectorAll('.skill-block');
  window.addEventListener('scroll', () => {
    skillBlocks.forEach((block, i) => {
      const rect   = block.getBoundingClientRect();
      const centre = rect.top + rect.height / 2 - window.innerHeight / 2;
      const shift  = centre * 0.04 * (i % 2 === 0 ? 1 : -1);
      block.style.transform = `translateY(${shift}px)`;
    });
  }, { passive: true });


  // ─────────────────────────────────────────────
  // 12. ABOUT CARDS stagger on hover
  // ─────────────────────────────────────────────
  document.querySelectorAll('.about-card').forEach((card, i) => {
    card.style.transitionDelay = (i * 0.05) + 's';
  });

});