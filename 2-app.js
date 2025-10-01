// Menú móvil
const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
hamburger?.addEventListener('click', () => {
  menu?.classList.toggle('open');
  if (menu?.classList.contains('open')) {
    menu.style.display = 'flex';
  } else {
    menu.style.display = '';
  }
});

// Reveal on scroll (IntersectionObserver)
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealEls.forEach((el) => io.observe(el));

// Cerrar carta (microinteracción)
const closeBtn = document.querySelector('.close-card');
const letterCard = document.querySelector('.letter-card');
closeBtn?.addEventListener('click', () => {
  letterCard.classList.add('closing');
  letterCard.style.transition = 'transform 400ms ease, opacity 400ms ease';
  letterCard.style.transform = 'translateY(-8px) scale(0.98)';
  letterCard.style.opacity = '0';
  setTimeout(() => {
    letterCard.style.display = 'none';
  }, 420);
});

// Parallax sencillo en hero
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroBg) {
    heroBg.style.transform = `translateY(${y * 0.15}px)`;
  }
});

// Envío de formulario (preview)
const form = document.querySelector('.contact-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.querySelector('#nombre').value.trim();
  alert(`¡Gracias, ${nombre}! Me pondré en contacto contigo pronto.`);
});
