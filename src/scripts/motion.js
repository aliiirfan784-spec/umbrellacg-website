// Site-wide motion: scroll reveal, count-up, word rotator, card spotlight, header state, progress bar.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveal: tag common blocks, stagger siblings inside grids.
const sel = '.section h2, .section .lead, .section .eyebrow, .card, .shot, .pill, .stat, .reveal, .page-hero h1, .page-hero .lead';
document.querySelectorAll(sel).forEach((el) => {
  if (el.closest('.hero, .sp-hero, [data-panel], .timeline')) return;
  el.classList.add('rv');
  const parent = el.parentElement;
  if (parent && parent.classList.contains('grid')) el.style.setProperty('--d', `${[...parent.children].indexOf(el) * 90}ms`);
  else if (el.classList.contains('pill')) el.style.setProperty('--d', `${[...parent.children].indexOf(el) * 40}ms`);
});
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.rv').forEach((el) => (reduce ? el.classList.add('in') : io.observe(el)));

// Count-up numbers: <b data-count="10" data-suffix="+">
const cio = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target; cio.unobserve(el);
    const end = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = end + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => { const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = v + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));

// Word rotator
document.querySelectorAll('.rotator').forEach((r) => {
  const items = [...r.children]; let i = 0; items[0].classList.add('on');
  if (reduce || items.length < 2) return;
  setInterval(() => {
    const cur = items[i]; cur.classList.remove('on'); cur.classList.add('out');
    setTimeout(() => cur.classList.remove('out'), 500);
    i = (i + 1) % items.length; items[i].classList.add('on');
  }, 2600);
});

// Card spotlight follows the pointer
document.addEventListener('pointermove', (e) => {
  const c = e.target.closest && e.target.closest('.card'); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
});

// Header shadow and scroll progress
const hdr = document.querySelector('.hdr'), bar = document.querySelector('.scroll-bar');
const onScroll = () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  hdr?.classList.toggle('scrolled', y > 10);
  if (bar) bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
