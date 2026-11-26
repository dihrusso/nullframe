const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  items.forEach(item => observer.observe(item));
} else { items.forEach(item => item.classList.add('visible')); }

// Movimentos sutis para cliques e ativações por teclado, respeitando a preferência do sistema.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('click', (event) => {
  const target = event.target.closest('a, button:not(:disabled), summary');
  if (!target || reducedMotion.matches || typeof target.animate !== 'function') return;
  target.animate([
    { scale: '1' },
    { scale: '0.96', offset: 0.35 },
    { scale: '1' }
  ], { duration: 260, easing: 'cubic-bezier(.2,.75,.25,1)' });
});
document.querySelectorAll('.faq details').forEach((detail) => {
  detail.addEventListener('toggle', () => {
    const text = detail.querySelector('p');
    if (detail.open && text && !reducedMotion.matches && typeof text.animate === 'function') {
      text.animate([
        { opacity: 0, transform: 'translateY(-7px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 220, easing: 'ease-out' });
    }
  });
});
