{
  const $ = id => document.getElementById(id);
  const lei = n => n.toLocaleString('ro-RO') + ' lei';
  const MAXIM = 12;

  // localStorage poate lipsi (navigare privată, fișier deschis local).
  const citeste = cheie => { try { return JSON.parse(localStorage.getItem(cheie)); } catch { return null; } };
  const scrie = (cheie, v) => { try { localStorage.setItem(cheie, JSON.stringify(v)); } catch {} };

  const FRUCTE = {
    pruna: '<use href="#pruna" x="18" y="292" width="92" height="115"/><use href="#pruna" x="276" y="306" width="80" height="100"/>',
    cireasa: `<path d="M62 350c8-50 22-76 52-100M106 362c4-50 4-80 8-112" fill="none" stroke="#5e8a4c" stroke-width="5"/>
      <circle cx="58" cy="372" r="32" fill="#7d0b23"/><circle cx="108" cy="380" r="30" fill="#5c0719"/>
      <path d="M38 366c2-10 8-16 16-18M90 374c2-8 6-13 13-15" stroke="#ffc2cb" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  };

  const sticla = p => `<svg viewBox="0 0 370 440" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Ilustrație: sticlă de ${p.nume.toLowerCase()}">
    <path fill="${p.fundal}" d="M0 0h370v440H0z"/><path fill="#28122f" opacity=".3" d="M0 392h370v48H0z"/>
    <path fill="#28122f" opacity=".3" d="M240 392h118l-40 22H140z"/>
    <path fill="#eef0fb" d="M160 66h50v66c0 20 48 28 48 66v194a14 14 0 0 1-14 14H126a14 14 0 0 1-14-14V198c0-38 48-46 48-66Z"/>
    <path fill="${p.lichid}" d="M168 118h34v16c0 26 48 32 48 66v188a10 10 0 0 1-10 10H130a10 10 0 0 1-10-10V200c0-34 48-40 48-66Z"/>
    <path fill="#28122f" opacity=".16" d="M202 118v16c0 26 48 32 48 66v188a10 10 0 0 1-10 10h-24V200c0-30-28-40-28-66v-16Z"/>
    <path fill="#c98f5f" d="M164 28h42v42h-42z"/><path fill="#9a6238" d="M190 28h16v42h-16z"/><path fill="#fff" d="M156 66h58v12h-58z"/>
    <path fill="#fff" d="M112 222h146v128H112z"/><path fill="${p.fundal}" d="M112 338h146v12H112z"/>
    <path fill="#fff" opacity=".7" d="M126 196c2-14 12-22 24-30l6 6c-12 8-20 16-20 28v16h-10z"/>
    <g fill="#28122f" text-anchor="middle"><text x="185" y="262" font-family="Young Serif,Georgia,serif" font-size="26">Distil Art</text>
    <text x="185" y="290" font-family="Figtree,sans-serif" font-size="14" font-weight="600">${p.nume}</text><text x="185" y="316" font-family="Figtree,sans-serif" font-size="13">${p.tarie}% vol. · ${p.volum} ml</text></g>
    ${FRUCTE[p.fruct]}</svg>`;

  $('lista').innerHTML = PRODUSE.map(p => `<article>
    <div class="poza">${sticla(p)}</div>
    <div class="info"><h3>${p.nume}</h3><p class="tarie">${p.tarie}% alcool, ${p.volum} ml</p><p>${p.text}</p>
      <ul>${p.detalii.map(d => `<li>${d}</li>`).join('')}</ul>
      <div class="cumpara"><span class="pret">${lei(p.pret)}</span><button class="buton" type="button" data-adauga="${p.id}" aria-label="Adaugă în coș: ${p.nume}">Adaugă în coș</button></div>
    </div></article>`).join('');

  // Coșul: { idProdus: cantitate }. Intrările necunoscute sau greșite se ignoră.
  const salvat = citeste('distilart-cos') || {};
  const cos = {};
  for (const p of PRODUSE) {
    const n = Math.min(MAXIM, Math.floor(Number(salvat[p.id])));
    if (n > 0) cos[p.id] = n;
  }

  const deseneaza = () => {
    const linii = PRODUSE.filter(p => cos[p.id]);
    const total = linii.reduce((s, p) => s + p.pret * cos[p.id], 0);
    $('numar').textContent = linii.reduce((s, p) => s + cos[p.id], 0);
    $('comanda').hidden = !linii.length;
    $('continut').innerHTML = linii.length
      ? linii.map(p => `<div class="linie"><b>${p.nume}</b><span>${lei(p.pret * cos[p.id])}</span>
          <div class="cant"><button type="button" data-id="${p.id}" data-pas="-1" aria-label="Scade: ${p.nume}">−</button><span>${cos[p.id]}</span><button type="button" data-id="${p.id}" data-pas="1" aria-label="Crește: ${p.nume}">+</button></div>
          <button class="inchide" type="button" data-id="${p.id}" data-pas="-${MAXIM}" aria-label="Scoate din coș: ${p.nume}">Scoate</button></div>`).join('')
        + `<div class="total"><span>Total, fără livrare</span><span class="pret">${lei(total)}</span></div>`
      : '<p>Coșul este gol. Alege o sticlă din magazin.</p>';
  };
  const schimba = (id, pas) => {
    const n = Math.max(0, Math.min(MAXIM, (cos[id] || 0) + pas));
    if (n) cos[id] = n; else delete cos[id];
    scrie('distilart-cos', cos);
    deseneaza();
  };

  $('lista').addEventListener('click', e => {
    const b = e.target.closest('[data-adauga]');
    if (b) { schimba(b.dataset.adauga, 1); $('cos').showModal(); }
  });
  $('continut').addEventListener('click', e => {
    const b = e.target.closest('[data-pas]');
    if (!b) return;
    const { id, pas } = b.dataset;
    schimba(id, Number(pas));
    // Lista se redesenează, deci focusul trebuie pus la loc.
    ($('continut').querySelector(`[data-id="${id}"][data-pas="${pas}"]`) || $('inchide')).focus();
  });
  $('deschide').addEventListener('click', () => { deseneaza(); $('cos').showModal(); });
  $('inchide').addEventListener('click', () => $('cos').close());
  $('cos').addEventListener('click', e => { if (e.target === $('cos')) $('cos').close(); });

  // Demonstrativ: nu există server, nu se trimite și nu se păstrează nimic.
  $('comanda').addEventListener('submit', e => {
    e.preventDefault();
    e.target.reset();
    for (const id in cos) delete cos[id];
    scrie('distilart-cos', cos);
    deseneaza();
    $('continut').innerHTML = '<p class="demo">Așa s-ar încheia o comandă. Fiind o demonstrație, nu s-a trimis nimic și nu ai de plătit nimic.</p>';
    $('inchide').focus();
  });

  if (!citeste('distilart-18')) $('varsta').showModal();
  $('varsta').addEventListener('cancel', e => e.preventDefault());
  // La a doua apăsare pe Escape, Chrome închide fereastra fără „cancel”.
  $('varsta').addEventListener('close', () => { if (!$('varsta').dataset.ok) $('varsta').showModal(); });
  $('da').addEventListener('click', () => { scrie('distilart-18', true); $('varsta').dataset.ok = 1; $('varsta').close(); });
  $('nu').addEventListener('click', () => {
    $('vt').textContent = 'Ne vedem mai târziu';
    $('vp').textContent = 'Site-ul este destinat persoanelor de cel puțin 18 ani.';
    $('da').hidden = $('nu').hidden = true;
  });
  deseneaza();
}
