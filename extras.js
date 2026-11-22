/* Nails by Amanda – Ergänzungen: Farbe aus dem Link ins Formular, WhatsApp-Text, Karte erst nach Klick. */
(() => {
  /* ---------- Kontakt: Farbe aus der Galerie übernehmen ---------- */
  const farbe = document.getElementById('f-farbe');
  if (farbe) {
    const wanted = new URLSearchParams(location.search).get('farbe');
    if (wanted && [...farbe.options].some(o => o.value === wanted)) farbe.value = wanted;
  }

  /* ---------- Kontakt: WhatsApp-Text mit Farbe ---------- */
  const wa = document.querySelector('[data-wa-termin]');
  if (wa && farbe) {
    const sync = () => {
      const text = farbe.value
        ? `Hallo Amanda, ich möchte gerne einen Termin anfragen. Farbe: ${farbe.value}.`
        : 'Hallo Amanda, ich möchte gerne einen Termin anfragen.';
      wa.href = 'https://wa.me/41782228992?text=' + encodeURIComponent(text);
    };
    farbe.addEventListener('change', sync);
    sync();
  }

  /* ---------- Kontakt: Google Maps erst nach Klick ---------- */
  const mapBtn = document.querySelector('[data-map-load]');
  if (mapBtn) {
    mapBtn.addEventListener('click', () => {
      const box = mapBtn.closest('.map-consent');
      const iframe = document.createElement('iframe');
      iframe.src = mapBtn.dataset.mapLoad;
      iframe.width = '100%';
      iframe.height = '400';
      iframe.style.border = '0';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.title = 'Standort von Nails by Amanda in Haag';
      iframe.allowFullscreen = true;
      box.replaceWith(iframe);
    });
  }
})();

