(function () {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !isHidden);
      mobileMenuButton.setAttribute('aria-expanded', String(isHidden));
    });
  }

  // Active nav link based on current path
  const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const links = document.querySelectorAll('a.nav-link');
  links.forEach((link) => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    const isIndex = (path === '' || path === 'index.html');
    const linkIsIndex = href.endsWith('index.html');
    if ((isIndex && linkIsIndex) || (!isIndex && href.endsWith(path))) {
      link.classList.add('text-brand', 'font-semibold');
    }
  });

  // Footer dynamic year
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Simple contact form handler (shows success message only)
  const contactForm = document.getElementById('contact-form');
  const contactSuccess = document.getElementById('contact-success');
  if (contactForm && contactSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactSuccess.classList.remove('hidden');
      contactForm.reset();
      // To enable real submissions, set form action to a service like Formspree
    });
  }
})();