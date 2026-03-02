
const initScrollReveal = () => {
  const revealElements = document.querySelectorAll('.reveal');

  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
};

/**
 * Active Nav Link
 * Highlights the nav link that matches the
 * current section in view while scrolling.
 */
const initActiveNavLink = () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.remove('active'));
          const activeLink = document.querySelector(
            `.nav__links a[href="#${entry.target.id}"]`
          );
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
};

/**
 * Color Swatch Copy
 * Copies the hex value to the clipboard when
 * a color swatch is clicked, then shows feedback.
 */
const initColorSwatchCopy = () => {
  const swatches = document.querySelectorAll('.color-swatch');

  swatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      const hexEl = swatch.querySelector('.color-swatch__hex');
      if (!hexEl) return;

      const hex = hexEl.textContent.trim();

      navigator.clipboard.writeText(hex).then(() => {
        const originalText = hexEl.textContent;
        hexEl.textContent = '¡Copiado!';
        hexEl.style.color = '#1A7A4A';

        setTimeout(() => {
          hexEl.textContent = originalText;
          hexEl.style.color = '';
        }, 1500);
      });
    });
  });
};

/**
 * Smooth Anchor Scroll
 * Handles smooth scrolling for all anchor links
 * while accounting for the fixed nav height.
 */
const initSmoothScroll = () => {
  const navHeight = document.querySelector('.nav')?.offsetHeight ?? 80;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
};

/**
 * Boot — run all initializers after DOM is ready.
 */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initActiveNavLink();
  initColorSwatchCopy();
  initSmoothScroll();
});