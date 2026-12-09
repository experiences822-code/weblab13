// WEB.LAB — navegación móvil, filtros de portafolio y microinteracciones
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});
if (nav) nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Abrir menú');
}));

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const selected = button.dataset.filter;
  document.querySelectorAll('.portfolio-card').forEach(card => {
    card.hidden = selected !== 'all' && card.dataset.category !== selected;
  });
}));

// Pointer parallax is deliberately subtle; reduced-motion preferences are respected.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.world-entry, .hero-art').forEach(el => {
    el.addEventListener('pointermove', event => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      el.style.setProperty('--px', `${x * 10}px`);
      el.style.setProperty('--py', `${y * 10}px`);
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--px', '0px'); el.style.setProperty('--py', '0px'); });
  });
}


// WEB.LAB PWA: service worker + instalación cuando el navegador lo permite.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js', { scope: './' }).catch(err => console.warn('WEB.LAB: no se pudo registrar el modo offline', err));
  });
}
let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (document.querySelector('.pwa-install')) return;
  const button = document.createElement('button');
  button.className = 'pwa-install';
  button.type = 'button';
  button.textContent = 'Instalar WEB.LAB';
  button.setAttribute('aria-label', 'Instalar aplicación WEB.LAB');
  button.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    button.remove();
  });
  document.body.appendChild(button);
});
window.addEventListener('appinstalled', () => document.querySelector('.pwa-install')?.remove());
