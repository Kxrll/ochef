// Menu mobile hamburger
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const overlay = document.getElementById('overlay');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('translate-x-full');
  overlay.classList.toggle('hidden');
});

overlay.addEventListener('click', () => {
  mobileMenu.classList.add('translate-x-full');
  overlay.classList.add('hidden');
});

// Fermer le menu mobile au clic sur un lien
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('translate-x-full');
    overlay.classList.add('hidden');
  });
});

// Animations au scroll (fade-in)
function revealOnScroll() {
  const fadeEls = document.querySelectorAll('.fade-in');
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);

// Parallax léger sur le hero
const hero = document.querySelector('.parallax-hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.3;
    hero.style.backgroundPosition = `center calc(50% + ${offset}px)`;
  });
} 