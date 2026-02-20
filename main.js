/* ================================================
   SYED MUSHTAQ AHAMED — main.js
   Handles: Scroll reveals, typed text, navbar,
            skill bars, contact form, FAQ, hamburger
   ================================================ */

'use strict';

// ═══════════════ NAVBAR ═══════════════
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav on link click
navLinks?.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ═══════════════ SCROLL REVEAL ═══════════════
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Trigger skill bars and lang bars when visible
      entry.target.querySelectorAll?.('.skill-bar-fill, .lang-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// Also trigger fills that are already inside revealed parents
document.querySelectorAll('.skill-bar-fill, .lang-fill').forEach(bar => {
  const parent = bar.closest('.reveal');
  if (!parent) {
    // Not inside a reveal, animate immediately
    setTimeout(() => { bar.style.width = bar.dataset.width + '%'; }, 300);
  }
});

// ═══════════════ TYPED TEXT ═══════════════
const typedEl = document.getElementById('typed');
if (typedEl) {
  const phrases = [
    'Game Developer 🎮',
    'CS Engineering Student 🎓',
    'Full Stack Explorer 🌐',
    'Unity & C# Developer 🕹️',
    'Tech Club Coordinator ⚡',
    'Problem Solver 🧠',
  ];

  let phraseIndex = 0, charIndex = 0, isDeleting = false;

  function typeLoop() {
    const current = phrases[phraseIndex];
    if (isDeleting) {
      typedEl.textContent = current.slice(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = current.slice(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 40 : 75;

    if (!isDeleting && charIndex === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 300;
    }

    setTimeout(typeLoop, delay);
  }

  typeLoop();
}

// ═══════════════ CONTACT FORM ═══════════════
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const messageInput = document.getElementById('message');
  const charCount = document.getElementById('char-count');
  const MAX_CHARS = 500;

  messageInput?.addEventListener('input', () => {
    const len = messageInput.value.length;
    charCount.textContent = `${len} / ${MAX_CHARS}`;
    if (len > MAX_CHARS) {
      messageInput.value = messageInput.value.slice(0, MAX_CHARS);
      charCount.style.color = 'var(--accent3)';
    } else {
      charCount.style.color = 'var(--text-3)';
    }
  });

  function showError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  function clearErrors() {
    ['fname-error', 'email-error', 'subject-error', 'message-error'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const fname   = document.getElementById('fname')?.value.trim();
    const email   = document.getElementById('email')?.value.trim();
    const subject = document.getElementById('subject')?.value;
    const message = document.getElementById('message')?.value.trim();
    const btn     = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');

    let valid = true;

    if (!fname) { showError('fname-error', 'Please enter your first name.'); valid = false; }
    if (!email || !validateEmail(email)) { showError('email-error', 'Please enter a valid email address.'); valid = false; }
    if (!subject) { showError('subject-error', 'Please select a topic.'); valid = false; }
    if (!message || message.length < 10) { showError('message-error', 'Message must be at least 10 characters.'); valid = false; }

    if (!valid) return;

    // Simulate sending
    btn.disabled = true;
    btnText.textContent = 'Sending…';
    btn.style.opacity = '0.7';

    setTimeout(() => {
      contactForm.reset();
      charCount.textContent = '0 / 500';
      document.getElementById('form-success').classList.remove('hidden');
      btn.style.display = 'none';
    }, 1500);
  });

  // Real-time validation
  document.getElementById('fname')?.addEventListener('blur', () => {
    if (!document.getElementById('fname').value.trim()) showError('fname-error', 'First name is required.');
    else showError('fname-error', '');
  });

  document.getElementById('email')?.addEventListener('blur', () => {
    const val = document.getElementById('email').value.trim();
    if (!val) showError('email-error', 'Email is required.');
    else if (!validateEmail(val)) showError('email-error', 'Please enter a valid email.');
    else showError('email-error', '');
  });
}

// ═══════════════ FAQ ACCORDION ═══════════════
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  const answer = item.querySelector('.faq-a');

  btn?.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
      openItem.classList.remove('open');
      openItem.querySelector('.faq-a')?.classList.remove('open');
      openItem.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
    });

    // Toggle clicked
    if (!isOpen) {
      item.classList.add('open');
      answer?.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ═══════════════ SKILL BARS (direct trigger on load) ═══════════════
function triggerBarsInView() {
  document.querySelectorAll('.skill-bar-fill, .lang-fill').forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      bar.style.width = (bar.dataset.width || '0') + '%';
    }
  });
}

window.addEventListener('scroll', triggerBarsInView, { passive: true });
setTimeout(triggerBarsInView, 500);

// ═══════════════ SMOOTH NAV LINK HIGHLIGHT ═══════════════
// Already handled by active class in HTML, but update on page load
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPath || (currentPath === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ═══════════════ COUNTER ANIMATION (stats) ═══════════════
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const duration = 1500;
  const steps = 60;
  const increment = target / steps;
  const interval = duration / steps;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Number.isInteger(target) ? Math.round(current) + suffix : current.toFixed(2) + suffix;
  }, interval);
}

// Animate stats on scroll into view
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stats = entry.target.querySelectorAll('.stat-val');
      stats.forEach(stat => {
        const text = stat.textContent;
        const num = parseFloat(text);
        const suffix = text.replace(/[\d.]/g, '');
        if (!isNaN(num)) animateCounter(stat, num, suffix);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stats').forEach(el => statsObserver.observe(el));

// ═══════════════ PAGE LINK BUTTONS ═══════════════
document.querySelectorAll('[data-page]').forEach(el => {
  const page = el.dataset.page;
  if (page) {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = page + '.html';
    });
  }
});

// ═══════════════ CURSOR GLOW (subtle) ═══════════════
const heroSection = document.querySelector('.hero');
if (heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    const blob = heroSection.querySelector('.blob-1');
    if (!blob) return;
    const { left, top } = heroSection.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    blob.style.transform = `translate(${x * 0.03}px, ${y * 0.03}px)`;
  });
}