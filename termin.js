/* Nails by Amanda: Terminanfrage per WhatsApp.
   Das Formular sendet nichts an einen Server. Es baut aus den Angaben eine fertige Nachricht
   und öffnet WhatsApp mit Amandas Nummer. Die Kundin tippt dort nur noch auf «Senden»,
   und Amanda antwortet im gleichen Chat. */
(() => {
  const form = document.getElementById('termin-form');
  if (!form) return;
  const WA_NUMMER = '41782228992';
  const $ = id => document.getElementById(id);
  const status = form.querySelector('[data-form-status]');
  const summary = form.querySelector('[data-error-summary]');
  const list = form.querySelector('[data-error-list]');
  const more = form.querySelector('.more-fields');

  // Tage ab morgen
  const t = new Date(Date.now() + 86400000);
  const min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  ['f-d1', 'f-d2', 'f-d3'].forEach(id => { const el = $(id); if (el) el.min = min; });

  // ein zweiter oder dritter Tag braucht seine Tageszeit
  [2, 3].forEach(i => {
    const d = $(`f-d${i}`), z = $(`f-z${i}`);
    if (!d || !z) return;
    const sync = () => { z.required = !!d.value; };
    d.addEventListener('change', sync); sync();
  });

  function messageFor(el) {
    if (el.validity.valid) return '';
    if (el.type === 'date' && el.validity.rangeUnderflow) return 'Wähle einen Tag ab morgen.';
    return el.dataset.error || 'Bitte ausfüllen.';
  }
  function check(el) {
    const msg = messageFor(el);
    const out = $(`${el.id}-err`);
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    if (out) { out.textContent = msg; out.hidden = !msg; }
    return msg;
  }
  const fields = [...form.querySelectorAll('input, select, textarea')].filter(el => el.name);
  fields.forEach(el => {
    el.addEventListener('blur', () => { if (el.getAttribute('aria-invalid') === 'true' || el.value) check(el); });
    el.addEventListener('change', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
  });

  const TAGE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const datum = iso => {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return `${TAGE[dt.getDay()]} ${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}.${y}`;
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    status.innerHTML = '';
    const bad = fields.map(el => [el, check(el)]).filter(([, m]) => m);
    if (bad.length) {
      if (more && bad.some(([el]) => more.contains(el))) more.open = true;
      list.innerHTML = '';
      bad.forEach(([el, m]) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + el.id; a.textContent = m;
        a.addEventListener('click', ev => { ev.preventDefault(); el.focus(); });
        li.appendChild(a); list.appendChild(li);
      });
      summary.hidden = false;
      summary.focus();
      return;
    }
    summary.hidden = true;

    const wuensche = [1, 2, 3]
      .map(i => ({ d: $(`f-d${i}`).value, z: $(`f-z${i}`).value }))
      .filter(w => w.d && w.z)
      .map(w => `• ${datum(w.d)}, ${w.z}`);
    const nachricht = $('f-nachricht').value.trim();
    const text = [
      'Hallo Amanda, ich möchte gerne einen Termin anfragen.',
      '',
      `Name: ${$('f-name').value.trim()}`,
      `Behandlung: ${$('f-behandlung').value}`,
      wuensche.length > 1 ? 'Wunschtermine:' : 'Wunschtermin:',
      ...wuensche,
      ...(nachricht ? ['', nachricht] : []),
    ].join('\n');

    const url = `https://wa.me/${WA_NUMMER}?text=${encodeURIComponent(text)}`;
    status.className = 'form__status is-ok';
    status.innerHTML = '<strong>WhatsApp öffnet sich …</strong>Tipp dort auf Senden, dann ist deine Anfrage bei mir. '
      + `Falls sich nichts öffnet: <a href="${url}" target="_blank" rel="noreferrer noopener">hier tippen</a>.`;
    const win = window.open(url, '_blank', 'noopener');
    if (!win) location.href = url;
  });
})();
