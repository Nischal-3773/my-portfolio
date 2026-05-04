/**
 * =============================================
 *  Portfolio JavaScript — Nischal Ghimire
 *  Handles: Navigation, Particles, Scroll
 *  Animations, Skill Bars, Mobile Menu,
 *  Contact Form
 * =============================================
 */

/* -----------------------------------------------
   NAVIGATION — shrink on scroll, active link
----------------------------------------------- */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

function updateNav() {
  // Add scrolled class after 20px
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Highlight active section link
  let currentSection = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) currentSection = sec.getAttribute('id');
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav(); // run once on load

/* -----------------------------------------------
   MOBILE HAMBURGER MENU
----------------------------------------------- */
const hamburger     = document.getElementById('hamburger');
const navLinksMenu  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksMenu.classList.toggle('open');
});

// Close menu on link click (mobile)
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksMenu.classList.remove('open');
  });
});

/* -----------------------------------------------
   HERO FLOATING PARTICLES
----------------------------------------------- */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 28;
  const colors = ['#6c63ff', '#a78bfa', '#38bdf8', '#818cf8'];

  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');

    const size   = Math.random() * 4 + 1;           // 1–5px
    const x      = Math.random() * 100;              // % across
    const y      = Math.random() * 100;              // % down
    const dur    = Math.random() * 12 + 6;           // 6–18s
    const delay  = Math.random() * 8;                // 0–8s delay
    const color  = colors[Math.floor(Math.random() * colors.length)];
    const travel = (Math.random() - 0.5) * 80;      // px drift

    dot.style.cssText = `
      position: absolute;
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: ${color};
      opacity: 0;
      animation: particleFloat ${dur}s ${delay}s ease-in-out infinite;
      --travel: ${travel}px;
    `;
    container.appendChild(dot);
  }

  // Inject keyframes once
  if (!document.getElementById('particleKeyframes')) {
    const style = document.createElement('style');
    style.id = 'particleKeyframes';
    style.textContent = `
      @keyframes particleFloat {
        0%   { opacity: 0; transform: translateY(0) translateX(0); }
        15%  { opacity: 0.6; }
        85%  { opacity: 0.4; }
        100% { opacity: 0; transform: translateY(-60px) translateX(var(--travel)); }
      }
    `;
    document.head.appendChild(style);
  }
}
createParticles();

/* -----------------------------------------------
   SCROLL REVEAL — Intersection Observer
----------------------------------------------- */
const revealEls = document.querySelectorAll('.scroll-reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve so animation only triggers once
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

/* -----------------------------------------------
   SKILL BAR ANIMATION
   Bars animate to their data-width when visible
----------------------------------------------- */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const target = fill.getAttribute('data-width') || '0';
        // Small delay so the card reveal animation completes first
        setTimeout(() => {
          fill.style.width = target + '%';
        }, 300);
        skillObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.5 }
);

skillFills.forEach(fill => skillObserver.observe(fill));

/* -----------------------------------------------
   CONTACT FORM — client-side validation + UX
----------------------------------------------- */
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
      shakeForm();
      return;
    }

    if (!isValidEmail(email)) {
      document.getElementById('email').style.borderColor = '#f87171';
      setTimeout(() => {
        document.getElementById('email').style.borderColor = '';
      }, 2000);
      return;
    }

    // Simulate submission
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Sending…';

    setTimeout(() => {
      submitBtn.style.display = 'none';
      formSuccess.classList.add('show');
      contactForm.reset();

      // Reset after 5s
      setTimeout(() => {
        formSuccess.classList.remove('show');
        submitBtn.style.display = '';
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="bx bx-send"></i> Send Message';
      }, 5000);
    }, 1200);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeForm() {
  contactForm.style.animation = 'shake 0.4s ease';
  contactForm.addEventListener('animationend', () => {
    contactForm.style.animation = '';
  }, { once: true });

  // Inject shake keyframes if not present
  if (!document.getElementById('shakeKeyframes')) {
    const style = document.createElement('style');
    style.id = 'shakeKeyframes';
    style.textContent = `
      @keyframes shake {
        0%,100% { transform: translateX(0); }
        20%      { transform: translateX(-6px); }
        40%      { transform: translateX(6px); }
        60%      { transform: translateX(-4px); }
        80%      { transform: translateX(4px); }
      }
    `;
    document.head.appendChild(style);
  }
}

/* -----------------------------------------------
   SMOOTH SCROLL for anchor links (fallback)
   (CSS scroll-behavior handles most cases)
----------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* -----------------------------------------------
   TYPING ANIMATION — hero tagline
   Adds a blinking cursor effect
----------------------------------------------- */
(function setupCursor() {
  const tagline = document.querySelector('.hero-tagline');
  if (!tagline) return;

  const cursor = document.createElement('span');
  cursor.textContent = '|';
  cursor.style.cssText = `
    display: inline-block;
    color: var(--accent);
    font-style: normal;
    margin-left: 2px;
    animation: blink 1s step-end infinite;
  `;
  tagline.appendChild(cursor);

  if (!document.getElementById('blinkKF')) {
    const style = document.createElement('style');
    style.id = 'blinkKF';
    style.textContent = `
      @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
    `;
    document.head.appendChild(style);
  }
})();

/* -----------------------------------------------
   PROJECT CARDS — tilt effect on hover
----------------------------------------------- */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `
      translateY(-6px)
      rotateX(${-dy * 4}deg)
      rotateY(${dx * 4}deg)
    `;
    card.style.transformStyle  = 'preserve-3d';
    card.style.transition      = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.transition = 'transform 0.5s ease';
  });
});
