(() => {
  document.documentElement.classList.add('js');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const revealItems = document.querySelectorAll('[data-reveal]');
  revealItems.forEach((item, index) => item.style.setProperty('--reveal-delay', `${Math.min(index * 45, 360)}ms`));
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else revealItems.forEach((item) => item.classList.add('is-visible'));

  const lightbox = document.querySelector('[data-lightbox]');
  const lightboxImage = lightbox?.querySelector('img');
  const lightboxCaption = lightbox?.querySelector('[data-lightbox-caption]');
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    lightboxImage?.removeAttribute('src');
  };
  document.querySelectorAll('[data-lightbox-trigger]').forEach((trigger) => trigger.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = trigger.dataset.image || trigger.getAttribute('src') || '';
    lightboxImage.alt = trigger.dataset.alt || trigger.alt || '';
    if (lightboxCaption) lightboxCaption.textContent = trigger.dataset.caption || trigger.alt || '';
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    lightbox.querySelector('button')?.focus();
  }));
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target.closest('[data-lightbox-close]')) closeLightbox();
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLightbox(); });

  const contactForm = document.querySelector('[data-contact-form]');
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name') || 'a visitor'}`);
    const body = encodeURIComponent(`Name: ${data.get('name') || ''}\nEmail: ${data.get('email') || ''}\n\n${data.get('message') || ''}`);
    window.location.href = `mailto:catherine.kamau381@gmail.com?subject=${subject}&body=${body}`;
  });

  document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.project-card, .hero-portrait-wrap').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        card.style.setProperty('--tilt-x', `${(y * -2.4).toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${(x * 2.4).toFixed(2)}deg`);
        card.style.setProperty('--glare-x', `${((x + .5) * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${((y + .5) * 100).toFixed(1)}%`);
        card.classList.add('is-tilting');
      });
      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
        card.classList.remove('is-tilting');
      });
    });
  }
})();
