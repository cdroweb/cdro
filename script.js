document.querySelectorAll('.mobile-toggle').forEach(b => b.addEventListener('click', () => document.querySelector('.navlinks')?.classList.toggle('open')));
document.querySelectorAll('form[data-demo]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const s = f.querySelector('.status'); if (s) { s.style.display = 'block'; s.textContent = f.dataset.demo === 'login' ? 'Demo only: authentication is not connected. No login was performed.' : 'Demo only: this form is not connected to CDRO servers. Your information was not sent.'; } }));
const current = location.pathname.split('/').pop() || 'index.html'; document.querySelectorAll('.navlinks a').forEach(a => { if (a.getAttribute('href') === current) a.classList.add('active') });

// Reveal content gently as it enters the viewport.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll(
    '.hero, .section-title, .story, .text-story, .longread, .page-title, .article-body, .formbox, .side .callout, .footergrid'
  );
  if (!targets.length) return;

  targets.forEach((element, index) => {
    element.classList.add('reveal');
    if (element.matches('.story, .text-story')) {
      element.dataset.revealDelay = String(index % 4);
    }
  });

  document.documentElement.classList.add('reveal-ready');
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });

  targets.forEach(element => observer.observe(element));
})();
