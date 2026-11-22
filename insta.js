/* Nails by Amanda – Galerie im Instagram-Look.
   LIVE: Sobald Amanda bei behold.so einen JSON-Feed erstellt hat, die Feed-ID hier eintragen
   (der letzte Teil der Adresse https://feeds.behold.so/XXXX). Dann zeigt die Galerie automatisch
   ihre neuesten Instagram-Beiträge. Leer = es werden die Fotos aus /Bilder gezeigt. */
const BEHOLD_FEED_ID = 'GEvfOotIHjZGdVOOTHKP';

(() => {
  const grid = document.querySelector('[data-insta-grid]');
  if (!grid || !BEHOLD_FEED_ID) return;

  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  fetch('https://feeds.behold.so/' + encodeURIComponent(BEHOLD_FEED_ID))
    .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
    .then(feed => {
      const posts = (Array.isArray(feed) ? feed : feed.posts || []).filter(p => p && p.permalink);
      if (!posts.length) return;

      grid.innerHTML = posts.map(p => {
        const s = p.sizes || {};
        const img = (s.medium && s.medium.mediaUrl) || (s.small && s.small.mediaUrl) || p.thumbnailUrl || p.mediaUrl;
        const alt = p.altText || p.prunedCaption || 'Naildesign von Nails by Amanda';
        const kind = p.mediaType === 'VIDEO' ? 'video' : p.mediaType === 'CAROUSEL_ALBUM' ? 'album' : '';
        return `<a class="insta-tile${kind ? ' insta-tile--' + kind : ''}" href="${esc(p.permalink)}" target="_blank" rel="noreferrer noopener" aria-label="Beitrag auf Instagram ansehen">
          <img src="${esc(img)}" srcset="${esc(['small', 'medium', 'large'].filter(k => s[k] && s[k].mediaUrl && s[k].width).map(k => s[k].mediaUrl + ' ' + s[k].width + 'w').join(', '))}" sizes="(max-width: 600px) 33vw, 300px" alt="${esc(alt).slice(0, 140)}" loading="lazy" decoding="async">
        </a>`;
      }).join('');

      if (feed.profilePictureUrl) {
        const avatar = document.querySelector('[data-insta-avatar]');
        if (avatar) avatar.src = feed.profilePictureUrl;
      }
      if (feed.biography) {
        const bio = document.querySelector('[data-insta-bio]');
        if (bio) bio.textContent = feed.biography;
      }
      grid.dataset.live = 'true';
    })
    .catch(() => { /* Bei einem Fehler bleiben einfach die eigenen Fotos stehen. */ });
})();
