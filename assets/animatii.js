// Animațiile paginii. Fără acest fișier, sau cu „mișcare redusă” în sistem, tot conținutul rămâne vizibil.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const toate = (s, el = document) => [...el.querySelectorAll(s)];
  const intre = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  document.documentElement.classList.add('misca');

  // Apariții la derulare
  const apar = toate('#lista article, .cap, .intreb dt, .intreb dd, .furt>div>*, .filme article>*, .poveste>*, .cifre p, .contact>*');
  const vede = new IntersectionObserver(intrari => {
    for (const { target, isIntersecting } of intrari) {
      if (!isIntersecting) continue;
      vede.unobserve(target);
      target.classList.add('vazut');
      const b = target.querySelector('[data-nr]');
      if (b) numara(b);
    }
  }, { threshold: .12 });
  for (const el of apar) {
    if (el.matches('#lista article, .cifre p')) el.style.setProperty('--i', [...el.parentNode.children].indexOf(el) * .12 + 's');
    el.classList.add('ap');
    vede.observe(el);
  }
  const numara = b => {
    const start = performance.now(), n = Number(b.dataset.nr);
    const pas = t => {
      const p = intre((t - start) / 1300);
      b.textContent = Math.round(n * (1 - (1 - p) ** 3)) + b.dataset.u;
      if (p < 1) requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  };

  // Bara care nu se termină niciodată
  const stari = ['No, stai așa...', 'Îl sunăm pe Ionuț.', 'Ionuț e la masă.', 'Mâine, că azi îi vineri.', 'Se caută ștampila.', 'S-a găsit. Nu-i aia.', 'O luăm de la capăt.'];
  const procente = [2, 3, 3, 4, 4, 5, 1];
  let s = 0;
  setInterval(() => {
    s = (s + 1) % stari.length;
    document.getElementById('stare').textContent = stari[s];
    document.getElementById('proc').textContent = procente[s] + '%';
    document.querySelector('.bara i').style.width = procente[s] + '%';
  }, 2800);

  // Coșul sare când se schimbă numărul
  const cos = document.getElementById('deschide');
  new MutationObserver(() => { cos.classList.remove('salt'); void cos.offsetWidth; cos.classList.add('salt'); })
    .observe(document.getElementById('numar'), { childList: true });

  // Fabricația: derularea alege pasul și avansează scena din el
  const fabrica = document.querySelector('.fabrica'), scena = fabrica.querySelector('.scena');
  const pasi = toate('article', fabrica), semne = fabrica.querySelector('.pasi');
  const panza = fabrica.querySelector('canvas'), ctx = panza.getContext('2d');
  const desen = fabrica.querySelector('svg');
  const etichete = toate('[data-la]', fabrica);
  semne.innerHTML = pasi.map(() => '<i></i>').join('');
  const ABUR = 3, FERM = 2;
  let acum = -1, ruleaza = false;

  const incape = matchMedia('(min-height: 480px)');
  const potriveste = () => { fabrica.classList.toggle('viu', incape.matches); actualizeaza(); };

  const actualizeaza = () => {
    if (!fabrica.classList.contains('viu')) {
      etichete.forEach(e => e.style.opacity = 1);
      pasi.forEach(a => a.style.setProperty('--p', 1));
      ['--cald', '--rece', '--curge'].forEach(v => pasi[ABUR].style.setProperty(v, 1));
      acum = FERM; porneste();
      return;
    }
    const r = fabrica.getBoundingClientRect(), sus = parseFloat(getComputedStyle(scena).top) || 0;
    const total = intre((sus - r.top) / (r.height - scena.offsetHeight)) * pasi.length;
    const n = Math.min(pasi.length - 1, Math.floor(total)), p = total - n;
    if (n !== acum || !pasi[n].classList.contains('acum')) {
      acum = n;
      pasi.forEach((a, i) => a.classList.toggle('acum', i === n));
      porneste();
    }
    pasi[n].style.setProperty('--p', intre(p * 1.35).toFixed(3));
    [...semne.children].forEach((e, i) => e.style.setProperty('--u', i < n ? 1 : i > n ? 0 : p.toFixed(3)));
    if (n === ABUR) {
      // Pe ecrane joase, alambicul se vede întreg în loc să fie tăiat.
      const viz = desen.parentNode;
      desen.setAttribute('preserveAspectRatio', `xMidYMid ${viz.clientWidth > viz.clientHeight * 1.1 ? 'meet' : 'slice'}`);
      const d = intre(p * 1.4);
      pasi[n].style.setProperty('--cald', intre(d / .55).toFixed(3));
      pasi[n].style.setProperty('--rece', intre((d - .55) / .45).toFixed(3));
      pasi[n].style.setProperty('--curge', d >= 1 ? 1 : 0);
      etichete.forEach(e => e.style.opacity = d >= Number(e.dataset.la) ? 1 : 0);
    }
  };

  // Bulele fermentării; desenate doar cât pasul este pe ecran
  const bule = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 2 + Math.random() ** 3 * 17, f: Math.random() * 7 }));
  let peEcran = false;
  const deseneaza = t => {
    ruleaza = peEcran && acum === FERM;
    if (!ruleaza) return;
    const w = panza.clientWidth, h = panza.clientHeight, k = Math.min(devicePixelRatio, 2);
    if (panza.width !== Math.round(w * k) || panza.height !== Math.round(h * k)) { panza.width = Math.round(w * k); panza.height = Math.round(h * k); }
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (const b of bule) {
      b.y -= (.0009 + b.r * .00016);
      if (b.y < -.05) { b.y = 1.05; b.x = Math.random(); }
      const x = b.x * w + Math.sin(t / 700 + b.f) * 7, y = b.y * h;
      ctx.beginPath(); ctx.arc(x, y, b.r, 0, 7);
      ctx.fillStyle = 'rgba(255,225,232,.13)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,240,244,.6)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.beginPath(); ctx.arc(x - b.r * .35, y - b.r * .38, b.r * .2, 0, 7);
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
    }
    requestAnimationFrame(deseneaza);
  };
  const porneste = () => { if (!ruleaza && peEcran && acum === FERM) { ruleaza = true; requestAnimationFrame(deseneaza); } };
  const vedeFabrica = new IntersectionObserver(([e]) => { peEcran = e.isIntersecting; porneste(); });
  vedeFabrica.observe(panza.parentNode.closest('.viu') || fabrica);

  let cerut = false;
  const cere = () => { if (!cerut) { cerut = true; requestAnimationFrame(() => { cerut = false; actualizeaza(); }); } };
  addEventListener('scroll', cere, { passive: true });
  addEventListener('resize', cere);
  incape.addEventListener('change', potriveste);
  potriveste();
}
