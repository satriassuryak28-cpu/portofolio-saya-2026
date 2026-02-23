/* =============================================
   PORTFOLIO JAVASCRIPT
   Author: Rizky Pratama
============================================= */

// ==========================================
// 1. CUSTOM CURSOR
// ==========================================
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0;
let dotX = 0, dotY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

// Smooth cursor follow with lerp
function animateCursor() {
  dotX += (mouseX - dotX) * 0.12;
  dotY += (mouseY - dotY) * 0.12;
  cursor.style.left = dotX + 'px';
  cursor.style.top = dotY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect on interactive elements
const hoverTargets = document.querySelectorAll('a, button, .skill-item, .project-card, .tech-icon-item, input, textarea');
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('active'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
});


// ==========================================
// 2. NAVBAR SCROLL EFFECT
// ==========================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ==========================================
// 3. CODE TYPER ANIMATION
// ==========================================
const codeLines = [
  { text: '// portfolio.js', cls: 'cm' },
  { text: '', cls: '' },
  { text: 'const developer = {', cls: '' },
  { text: '  name: <span class="str">"Satria Surya K"</span>,', cls: '' },
  { text: '  role: <span class="str">"Full Stack Dev"</span>,', cls: '' },
  { text: '  location: <span class="str">Nganjuk, ID"</span>,', cls: '' },
  { text: '  skills: [<span class="str">"GitHub"</span>, <span class="str">"JavaScript"</span>],', cls: '' },
  { text: '  coffee: <span class="num">∞</span>,', cls: '' },
  { text: '};', cls: '' },
  { text: '', cls: '' },
  { text: '<span class="kw">function</span> <span class="fn">hire</span>(dev) {', cls: '' },
  { text: '  <span class="kw">return</span> dev.coffee > <span class="num">0</span>', cls: '' },
  { text: '    ? <span class="str">"Let\'s build!"</span>', cls: '' },
  { text: '    : <span class="str">"Brb, coffee..."</span>;', cls: '' },
  { text: '}', cls: '' },
];

const codeTyper = document.getElementById('codeTyper');
let lineIndex = 0;
let charIndex = 0;
let currentSpan = null;

function typeCode() {
  if (lineIndex >= codeLines.length) {
    // Add blinking cursor at end
    const cursorEl = document.createElement('span');
    cursorEl.className = 'cursor-blink';
    codeTyper.appendChild(cursorEl);
    return;
  }

  const line = codeLines[lineIndex];

  if (charIndex === 0) {
    // Create new line div
    currentSpan = document.createElement('div');
    codeTyper.appendChild(currentSpan);
  }

  if (line.text === '') {
    lineIndex++;
    charIndex = 0;
    setTimeout(typeCode, 50);
    return;
  }

  // Type with HTML (since we have spans inside)
  // We'll insert full HTML per line with a reveal effect
  currentSpan.innerHTML = line.text;
  currentSpan.style.opacity = '0';
  currentSpan.style.transform = 'translateX(-5px)';
  currentSpan.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

  setTimeout(() => {
    currentSpan.style.opacity = '1';
    currentSpan.style.transform = 'translateX(0)';
  }, 10);

  lineIndex++;
  charIndex = 0;
  setTimeout(typeCode, 120);
}

// Start after short delay
setTimeout(typeCode, 1000);


// ==========================================
// 4. COUNTER ANIMATION (HERO STATS)
// ==========================================
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(num => {
        const target = parseInt(num.getAttribute('data-count'));
        animateCounter(num, target);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);


// ==========================================
// 5. SKILL BAR ANIMATION
// ==========================================
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const items = entry.target.querySelectorAll('.skill-item');
      items.forEach((item, i) => {
        const level = item.getAttribute('data-level');
        const fill = item.querySelector('.skill-fill');
        setTimeout(() => {
          fill.style.width = level + '%';
        }, i * 150);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skill-category').forEach(cat => {
  skillObserver.observe(cat);
});


// ==========================================
// 6. SCROLL REVEAL ANIMATION
// ==========================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

// Apply reveal class to elements
const revealElements = document.querySelectorAll(
  '.project-card, .skill-category, .about-text p, .info-card, .tech-icon-item, .contact-item'
);

revealElements.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i % 4) * 80 + 'ms';
  revealObserver.observe(el);
});


// ==========================================
// 7. ACTIVE NAV LINK ON SCROLL
// ==========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
  let currentSection = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) {
      currentSection = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });


// ==========================================
// 8. SMOOTH SCROLL FOR NAV LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ==========================================
// 9. CONTACT FORM HANDLER
// ==========================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.btn-send');
    const originalContent = btn.innerHTML;

    // Loading state
    btn.innerHTML = '<span>Mengirim...</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>';
    btn.disabled = true;

    // Simulate send
    setTimeout(() => {
      btn.innerHTML = '<span>Terkirim! ✓</span>';
      btn.style.background = 'var(--green)';
      contactForm.reset();

      setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
}


// ==========================================
// 10. PARTICLE / STAR BACKGROUND (HERO)
// ==========================================
function createStars() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  for (let i = 0; i < 40; i++) {
    const star = document.createElement('div');
    star.style.cssText = `
      position: absolute;
      width: ${Math.random() * 2 + 1}px;
      height: ${Math.random() * 2 + 1}px;
      background: rgba(0, 212, 255, ${Math.random() * 0.4 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      pointer-events: none;
      animation: twinkle ${Math.random() * 4 + 2}s ${Math.random() * 4}s ease-in-out infinite;
    `;
    hero.appendChild(star);
  }

  // Add twinkle keyframe dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes twinkle {
      0%, 100% { opacity: 0.2; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.5); }
    }
  `;
  document.head.appendChild(style);
}
createStars();


// ==========================================
// 11. PROJECT CARD TILT EFFECT
// ==========================================
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    card.style.perspective = '800px';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.perspective = '';
  });
});


// ==========================================
// 12. TYPING CURSOR IN HERO SUBTITLE (EXTRA EFFECT)
// ==========================================
const heroSub = document.querySelector('.hero-sub');
if (heroSub) {
  const texts = [
    'Saya membangun hal-hal keren di internet.',
    'Backend solid. Frontend eye-catching.',
    'Code adalah seni. Bug adalah misteri.',
    'Available for freelance & collaboration!'
  ];
  let tIdx = 0;
  let cIdx = 0;
  let isDeleting = false;

  function typewriterEffect() {
    const current = texts[tIdx];
    if (isDeleting) {
      heroSub.textContent = current.substring(0, cIdx - 1);
      cIdx--;
    } else {
      heroSub.textContent = current.substring(0, cIdx + 1);
      cIdx++;
    }

    let speed = isDeleting ? 40 : 70;

    if (!isDeleting && cIdx === current.length) {
      speed = 2500;
      isDeleting = true;
    } else if (isDeleting && cIdx === 0) {
      isDeleting = false;
      tIdx = (tIdx + 1) % texts.length;
      speed = 300;
    }

    setTimeout(typewriterEffect, speed);
  }

  // Start typewriter after initial animation
  setTimeout(typewriterEffect, 1800);
}


// ==========================================
// 13. CONSOLE EASTER EGG
// ==========================================
console.log(
  '%c👋 Hey developer!',
  'color: #00d4ff; font-size: 18px; font-weight: bold;'
);
console.log(
  '%cSedang snoop kode saya ya? 😄\nLet\'s connect: satriasurya595@email.com',
  'color: #9999b8; font-size: 12px;'
);
console.log(
  '%c💻 Built with HTML, CSS & Vanilla JS — No frameworks needed for greatness!',
  'color: #10b981; font-size: 11px;'
);


// ==========================================
// INIT LOG
// ==========================================
console.log('%c[Portfolio] All systems initialized ✓', 'color: #00d4ff; font-family: monospace;');