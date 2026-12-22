/* Nails by Amanda – Galerie: Bild beim Antippen gross zeigen. */
(() => {
  const grid = document.querySelector('[data-galerie]');
  const dialog = document.querySelector('[data-galerie-gross]');
  if (!grid || !dialog || !dialog.showModal) return;

  const img = dialog.querySelector('img');

  grid.addEventListener('click', e => {
    const tile = e.target.closest('.insta-tile');
    if (!tile || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    img.src = tile.href;
    img.alt = tile.querySelector('img').alt;
    dialog.showModal();
  });

  /* Ein Tipp irgendwohin schliesst das Bild wieder (Escape geht auch). */
  dialog.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => img.removeAttribute('src'));
})();
