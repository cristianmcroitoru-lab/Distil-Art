// Animațiile paginii. Fără acest fișier, sau cu „mișcare redusă” în sistem, tot conținutul rămâne vizibil.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const toate = (s, el = document) => [...el.querySelectorAll(s)];
  const intre = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  document.documentElement.classList.add('misca');

  // Apariții la derulare
  const apar = toate('#lista article, .cap, .intreb dt, .intreb dd, .furt>div>*, .filme article>*, .poveste>*, .proces>*, .cifre p, .contact>*');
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
}
