// Catalogul magazinului, în ordinea sticlelor din fotografie. Prețurile sunt în lei,
// publicate pe Iarmaroc (decembrie 2026); de confirmat cu distileria.
// „pret: null” înseamnă că produsul se vede, dar nu se poate adăuga în coș.
const PRODUSE = [
  { id: 'tuica', nume: 'Țuică', culoare: '#1479a8', pret: 125, tarie: 40, volum: 500,
    text: 'Prune culese de mână după prima brumă, maturare în stejar românesc, final ușor sărat.',
    gluma: 'Pe asta nu ne-au cerut-o. Încă.' },
  { id: 'cirese', nume: 'Distilat de cireșe', culoare: '#c8152d', pret: 180, tarie: 42, volum: 500,
    text: 'Cireșe târzii, lăsate în pom până încep să se stafidească. Maturare în stejar românesc.',
    gluma: 'Fostă pălincă. Se simte bine, mulțumește de întrebare.' },
  { id: 'prune', nume: 'Distilat de prune', culoare: '#8a6414', pret: 138, tarie: 42, volum: 500,
    text: 'Prune din zona Scorțoasa. Vanilie, prună coaptă și stafide, cu final ușor sărat.',
    gluma: 'Același gust, mai puține hârtii de la Cluj.' },
  { id: 'mere', nume: 'Distilat de mere', culoare: '#1d7a3a', pret: null, tarie: 42, volum: 500,
    text: 'Apare în fotografiile distileriei. Prețul și stocul sunt de confirmat.',
    gluma: 'Vine și el. Nu-l grăbim, să nu se simtă ardelenii prost.' },
];
