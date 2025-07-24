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

// Animations au scroll (fade-in, fade-in-up, slide-in)
function animateOnScroll() {
  const animatedEls = document.querySelectorAll('.fade-in, .fade-in-up, .slide-in-right');
  if (window.innerWidth < 768) {
    // Sur mobile, tout est visible immédiatement
    animatedEls.forEach(el => el.classList.add('visible'));
  } else {
    const observer = new window.IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    animatedEls.forEach((el, i) => {
      el.setAttribute('data-anim-delay', (i % 5) + 1);
      observer.observe(el);
    });
  }
}
window.addEventListener('DOMContentLoaded', animateOnScroll);

// Parallax léger sur le hero
const hero = document.querySelector('.parallax-hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.3;
    hero.style.backgroundPosition = `center calc(50% + ${offset}px)`;
  });
}

// Scroll d'ancrage ultra fluide (tous navigateurs)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#accueil') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href.length > 1 && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      window.scrollTo({
        top: target.offsetTop - 90, // ajuste selon la hauteur du header sticky
        behavior: 'smooth'
      });
    }
  });
}); 