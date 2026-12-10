// Optional: draw the detection boxes in once the photo is on screen.
// The page is complete without this; CSS skips the animation for reduced motion.
document.querySelectorAll('.frame').forEach((frame) => {
  const img = frame.querySelector('img');
  const draw = () => frame.classList.add('is-drawn');
  if (!img || img.complete) draw();
  else img.addEventListener('load', draw, { once: true });
});

// Phone menu. Without this script the full nav simply stays visible.
const head = document.querySelector('.site-head');
const toggle = head && head.querySelector('.nav-toggle');
const nav = head && head.querySelector('.site-nav');
if (toggle && nav) {
  head.classList.add('has-menu');
  const setOpen = (open) => {
    head.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  };
  toggle.addEventListener('click', () => setOpen(!head.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', (e) => { if (!head.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && head.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
  });
}
