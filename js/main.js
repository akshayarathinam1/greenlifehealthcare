// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  const icon = menuToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-times');
});

// Close mobile menu on link click
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    const icon = menuToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-times');
  });
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  // Scroll-to-top button
  const btn = document.getElementById('scroll-top');
  btn.classList.toggle('visible', window.scrollY > 400);
});

// ===== SCROLL TO TOP =====
document.getElementById('scroll-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

// ===== INTERSECTION OBSERVER =====
const observerOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Counter
      if (entry.target.classList.contains('counter')) {
        animateCounter(entry.target);
      }
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe counters
document.querySelectorAll('.counter').forEach(el => observer.observe(el));

// Add fade-up to key sections
document.querySelectorAll('.service-card, .caregiver-card, .faq-item, .testimonial-card, .step-card').forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// ===== FAQ TOGGLE =====
function toggleFaq(btn) {
  const content = btn.nextElementSibling;
  const icon = btn.querySelector('.faq-icon');
  const isOpen = content.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-content').forEach(c => {
    c.classList.remove('open');
    c.style.display = 'none';
  });
  document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('rotated'));

  if (!isOpen) {
    content.style.display = 'block';
    // Trigger reflow
    content.offsetHeight;
    content.classList.add('open');
    icon.classList.add('rotated');
  }
}

// Initialize faq display
document.querySelectorAll('.faq-content').forEach(c => { c.style.display = 'none'; });

// ===== FORM SUBMIT =====
function handleSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  form.style.display = 'none';
  success.classList.remove('hidden');
}

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul li a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('text-[#1a8a4a]', 'font-semibold');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('text-[#1a8a4a]', 'font-semibold');
    }
  });
});
