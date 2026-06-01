const yearElement = document.querySelector('#year');
yearElement.textContent = new Date().getFullYear();

const header = document.querySelector('.site-header');
const navLinks = document.querySelectorAll('.main-nav a');
const sections = [...document.querySelectorAll('main section[id]')];

const setActiveLink = () => {
  let currentId = sections[0]?.id;

  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top;
    if (top <= 150) currentId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
  });
};

window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 20);
  setActiveLink();
});

setActiveLink();

const revealElements = document.querySelectorAll('.content-card, .skills-grid article, .timeline article, .portrait-card, .contact-section');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealElements.forEach((element) => {
  element.classList.add('reveal');
  revealObserver.observe(element);
});

const tiltCards = document.querySelectorAll('.portrait-card, .skills-grid article, .content-card, .timeline article, .contact-section');

tiltCards.forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 6;
    const rotateX = ((y / rect.height) - 0.5) * -6;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
