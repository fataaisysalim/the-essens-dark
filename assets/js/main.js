const heroSlides = document.querySelectorAll('.hero-slide');
const testimonialSlides = document.querySelectorAll('.testimonial');
const testimonialDots = document.querySelectorAll('.slider-dots button');
let heroIndex = 0;
let testimonialIndex = 0;

const rotateHero = () => {
  heroSlides.forEach((slide, index) => {
    slide.classList.toggle('active', index === heroIndex);
  });
  heroIndex = (heroIndex + 1) % heroSlides.length;
};

if (heroSlides.length) {
  rotateHero();
  setInterval(rotateHero, 6000);
}

const activateTestimonial = (index) => {
  testimonialSlides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === index);
  });
  testimonialDots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === index);
  });
  testimonialIndex = index;
};

if (testimonialSlides.length) {
  activateTestimonial(0);
  setInterval(() => {
    const next = (testimonialIndex + 1) % testimonialSlides.length;
    activateTestimonial(next);
  }, 7000);

  testimonialDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => activateTestimonial(idx));
  });
}

const highlightActiveNav = () => {
  const links = document.querySelectorAll('nav ul li a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    const isActive = href === current || (current === 'index.html' && href === './');
    link.classList.toggle('active', isActive);
  });
};

highlightActiveNav();

const yearEl = document.querySelector('[data-year]');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
