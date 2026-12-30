/* The menu button on phones and small screens */
document.addEventListener('touchstart', () => {}, { passive: true }); // lets buttons show their pressed look on iPhones
(() => {
  const b = document.querySelector('.menu-btn'), n = document.getElementById('menu'); if (!b || !n) return;
  const set = on => { n.classList.toggle('open', on); b.setAttribute('aria-expanded', on); };
  b.onclick = () => set(!n.classList.contains('open'));
  n.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.site-head')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && n.classList.contains('open')) { set(false); b.focus(); } });
})();
