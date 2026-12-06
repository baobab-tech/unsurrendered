// Elements marked [data-ink] start in the most worn Redaction grade and step
// back to their own grade when scrolled into view. data-ink="contested" etc.
// keeps weak evidence worn after it is read.
const steps = ['Redaction 100', 'Redaction 50', 'Redaction 20', 'Redaction 10', 'Redaction'];
const target: Record<string, string> = {
  '': 'Redaction', strong: 'Redaction', moderate: 'Redaction 10',
  preliminary: 'Redaction 20', contested: 'Redaction 50',
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

const els = document.querySelectorAll<HTMLElement>('[data-ink]');
if (!reduced) els.forEach((el) => (el.style.fontFamily = `'${steps[0]}'`));

const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const el = e.target as HTMLElement;
    io.unobserve(el);
    el.classList.add('inked');
    if (reduced) { el.style.fontFamily = ''; continue; }
    const end = target[el.dataset.ink ?? ''] ?? 'Redaction';
    const path = steps.slice(0, steps.indexOf(end) + 1);
    path.forEach((g, i) => setTimeout(() => (el.style.fontFamily = `'${g}'`), i * 140));
  }
}, { rootMargin: '0px 0px -15% 0px' });
els.forEach((el) => io.observe(el));
