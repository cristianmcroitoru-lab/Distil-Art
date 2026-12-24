// Animațiile paginii. Fără acest fișier, sau cu „mișcare redusă” în sistem, tot conținutul rămâne vizibil.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('misca');

  // Bara care nu se termină niciodată
  const stari = ['No, stai așa...', 'Îl sunăm pe Ionuț.', 'Ionuț e la masă.', 'Mâine, că azi îi vineri.', 'Se caută ștampila.', 'S-a găsit. Nu-i aia.', 'O luăm de la capăt.'];
  const procente = [2, 3, 3, 4, 4, 5, 1];
  let s = 0;
  const bara = document.querySelector('.aprobare');
  let seVede = false;
  new IntersectionObserver(([e]) => { seVede = e.isIntersecting; }).observe(bara);
  setInterval(() => {
    if (!seVede) return;
    s = (s + 1) % stari.length;
    document.getElementById('stare').textContent = stari[s];
    document.getElementById('proc').textContent = procente[s] + '%';
    bara.querySelector('i').style.transform = `scaleX(${procente[s] / 100})`;
  }, 2800);

  // Coșul sare când se schimbă numărul
  const cos = document.getElementById('deschide');
  new MutationObserver(() => { cos.classList.remove('salt'); void cos.offsetWidth; cos.classList.add('salt'); })
    .observe(document.getElementById('numar'), { childList: true });
}
