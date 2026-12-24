{
  const $ = id => document.getElementById(id);
  const lei = n => n.toLocaleString('ro-RO') + ' lei';
  const MAXIM = 12;

  // localStorage poate lipsi (navigare privată, fișier deschis local).
  const citeste = cheie => { try { return JSON.parse(localStorage.getItem(cheie)); } catch { return null; } };
  const scrie = (cheie, v) => { try { localStorage.setItem(cheie, JSON.stringify(v)); } catch {} };

  $('lista').innerHTML = PRODUSE.map(p => `<article style="--c:${p.culoare}">
    <img src="assets/poze/sticla-${p.id}.jpg" width="427" height="1140" alt="Sticlă Distil Art: ${p.nume.toLowerCase()}">
    <div class="info"><h3>${p.nume}</h3>${p.tarie ? `<p class="t">${p.tarie}% alcool, ${p.volum} ml</p>` : ''}
      <p>${p.text}</p><p class="gl">${p.gluma}</p>
      <div class="cumpara">${p.pret
        ? `<span class="pret">${lei(p.pret)}</span><button class="buton" type="button" data-adauga="${p.id}" aria-label="Adaugă în coș: ${p.nume}">Adaugă</button>`
        : '<span class="pret nc">Preț de confirmat</span>'}</div>
    </div></article>`).join('');

  // Coșul: { idProdus: cantitate }. Intrările necunoscute sau greșite se ignoră.
  const salvat = citeste('distilart-cos') || {};
  const cos = {};
  for (const p of PRODUSE.filter(p => p.pret)) {
    const n = Math.min(MAXIM, Math.floor(Number(salvat[p.id])));
    if (n > 0) cos[p.id] = n;
  }

  const deseneaza = () => {
    const linii = PRODUSE.filter(p => cos[p.id]);
    const total = linii.reduce((s, p) => s + p.pret * cos[p.id], 0);
    $('numar').textContent = linii.reduce((s, p) => s + cos[p.id], 0);
    $('comanda').hidden = $('bara-cos').hidden = !linii.length;
    const sticle = linii.reduce((s, p) => s + cos[p.id], 0);
    $('bara-nr').textContent = `${sticle === 1 ? 'O sticlă' : sticle + ' sticle'}, ${lei(total)}`;
    $('continut').innerHTML = linii.length
      ? linii.map(p => `<div class="linie"><b>${p.nume}</b><span>${lei(p.pret * cos[p.id])}</span>
          <div class="cant"><button type="button" data-id="${p.id}" data-pas="-1" aria-label="Scade: ${p.nume}">−</button><span>${cos[p.id]}</span><button type="button" data-id="${p.id}" data-pas="1" aria-label="Crește: ${p.nume}">+</button></div>
          <button class="inchide" type="button" data-id="${p.id}" data-pas="-${MAXIM}" aria-label="Scoate din coș: ${p.nume}">Scoate</button></div>`).join('')
        + `<div class="total"><span>Total, fără livrare</span><span class="pret">${lei(total)}</span></div>`
      : '<p>Coșul e gol, ca lista de argumente din Ardeal. Alege o sticlă din magazin.</p>';
  };
  const schimba = (id, pas) => {
    const n = Math.max(0, Math.min(MAXIM, (cos[id] || 0) + pas));
    if (n) cos[id] = n; else delete cos[id];
    scrie('distilart-cos', cos);
    deseneaza();
  };

  $('lista').addEventListener('click', e => {
    const b = e.target.closest('[data-adauga]');
    if (!b) return;
    schimba(b.dataset.adauga, 1);
    // Pe telefon, bara de jos arată coșul fără să acopere sticlele.
    if (matchMedia('(min-width: 761px)').matches) $('cos').showModal();
  });
  $('continut').addEventListener('click', e => {
    const b = e.target.closest('[data-pas]');
    if (!b) return;
    const { id, pas } = b.dataset;
    schimba(id, Number(pas));
    // Lista se redesenează, deci focusul trebuie pus la loc.
    ($('continut').querySelector(`[data-id="${id}"][data-pas="${pas}"]`) || $('inchide')).focus();
  });
  for (const id of ['deschide', 'bara-cos']) $(id).addEventListener('click', () => $('cos').showModal());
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

  const meniu = deschis => { $('nav').classList.toggle('deschis', deschis); $('meniu').setAttribute('aria-expanded', deschis); };
  $('meniu').addEventListener('click', () => meniu(!$('nav').classList.contains('deschis')));
  $('nav').addEventListener('click', () => meniu(false));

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
