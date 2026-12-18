document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollSpy();
  initRevealAnimations();
  initTerminalTyping();
  setFooterYear();
});

function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('#primary-nav');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  if (!sections.length || !navItems.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute('id');
        navItems.forEach((item) => {
          item.classList.toggle('active', item.dataset.section === activeId);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function initRevealAnimations() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => revealObserver.observe(el));
}

function initTerminalTyping() {
  const cmdElement = document.getElementById('typed-command');
  if (!cmdElement) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const commands = [
    'cat team-profile.json',
    'npm run build && npm test',
    'git status --short'
  ];

  let cmdIndex = 0;
  let charIndex = commands[0].length;
  let isDeleting = false;

  const tick = () => {
    const current = commands[cmdIndex];

    if (isDeleting) {
      charIndex -= 1;
      cmdElement.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        cmdIndex = (cmdIndex + 1) % commands.length;
        setTimeout(tick, 450);
        return;
      }
      setTimeout(tick, 40);
      return;
    }

    if (charIndex < current.length) {
      charIndex += 1;
      cmdElement.textContent = current.slice(0, charIndex);
      setTimeout(tick, 75);
      return;
    }

    isDeleting = true;
    setTimeout(tick, 2400);
  };

  setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2400);
}

function setFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
