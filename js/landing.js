/* Progressive enhancement: content and project details also work without JavaScript. */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((element) => {
    if (element.getBoundingClientRect().top > window.innerHeight) {
      element.classList.add('pending');
      observer.observe(element);
    }
  });
  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) {
      document.querySelectorAll('.pending').forEach((element) => element.classList.remove('pending'));
      observer.disconnect();
    }
  });
}

// Pointer effects are optional and limited to precise pointing devices.
const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('.web-cover').forEach((cover) => {
  const reset = () => ['--tilt-x', '--tilt-y', '--spot-x', '--spot-y'].forEach((key) => cover.style.removeProperty(key));
  cover.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || !precisePointer.matches) return;
    const box = cover.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    cover.style.setProperty('--tilt-x', ((.5 - y) * 5) + 'deg');
    cover.style.setProperty('--tilt-y', ((x - .5) * 5) + 'deg');
    cover.style.setProperty('--spot-x', (x * 100) + '%');
    cover.style.setProperty('--spot-y', (y * 100) + '%');
  });
  cover.addEventListener('pointerleave', reset);
  reducedMotion.addEventListener('change', reset);
  precisePointer.addEventListener('change', reset);
});
const progress = document.querySelector('.reading-progress');
let scrollFrame = false;
const updateProgress = () => {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.transform = 'scaleX(' + (distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0) + ')';
  scrollFrame = false;
};
window.addEventListener('scroll', () => {
  if (!scrollFrame) { scrollFrame = true; requestAnimationFrame(updateProgress); }
}, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();
if ('IntersectionObserver' in window) {
  const navLinks = [...document.querySelectorAll('.header nav a')];
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        if (link.getAttribute('href') === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));
}

// Soft light follows the pointer across the dark opening.
const heroStage = document.querySelector('.hero-stage');
if (heroStage) {
  let lightFrame = 0;
  heroStage.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || !precisePointer.matches || lightFrame) return;
    const x = event.clientX;
    const y = event.clientY;
    lightFrame = requestAnimationFrame(() => {
      const bounds = heroStage.getBoundingClientRect();
      heroStage.style.setProperty('--hero-x', ((x - bounds.left) / bounds.width * 100) + '%');
      heroStage.style.setProperty('--hero-y', ((y - bounds.top) / bounds.height * 100) + '%');
      lightFrame = 0;
    });
  });
  const resetLight = () => {
    cancelAnimationFrame(lightFrame);
    lightFrame = 0;
    heroStage.style.removeProperty('--hero-x');
    heroStage.style.removeProperty('--hero-y');
  };
  heroStage.addEventListener('pointerleave', resetLight);
  reducedMotion.addEventListener('change', resetLight);
  precisePointer.addEventListener('change', resetLight);
}
