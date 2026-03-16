// =========================================
// Navigation: Mobile Hamburger Toggle
// =========================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// =========================================
// Navbar: Highlight active link on scroll
// =========================================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function highlightNav() {
  const scrollY = window.scrollY;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNav);

// =========================================
// Scroll Reveal: Fade-in on scroll
// =========================================
const revealElements = document.querySelectorAll(
  '.skill-card, .project-card, .hero-content, .hero-image'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(el => {
  el.classList.add('hidden');
  revealObserver.observe(el);
});

// Inject the reveal animation styles dynamically
const style = document.createElement('style');
style.textContent = `
  .hidden { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .visible { opacity: 1; transform: translateY(0); }
  .nav-links a.active { color: var(--primary); }
`;
document.head.appendChild(style);

// =========================================
// Footer: Dynamic Year
// =========================================
const yearEl = document.querySelector('.footer p');
if (yearEl) {
  yearEl.innerHTML = yearEl.innerHTML.replace(
    /\d{4}/,
    new Date().getFullYear()
  );
}
