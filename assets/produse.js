// Catalogul magazinului. Prețurile sunt în lei, cu cifre publicate pe Iarmaroc
// (decembrie 2026); de confirmat cu distileria înainte de lansare.
const PRODUSE = [
  {
    id: 'palinca-cirese', nume: 'Palincă din cireșe', pret: 180, tarie: 42, volum: 500,
    fruct: 'cireasa', fundal: '#c2183b', lichid: '#e9a765',
    text: 'Cireșe târzii, lăsate în pom până încep să se stafidească. Gustul rămâne fin, de cireșe coapte și negre.',
    detalii: ['Fără sâmburi, fermentare naturală', 'Maturată în butoaie de stejar românesc'],
  },
  {
    id: 'palinca-prune', nume: 'Palincă din prune', pret: 138, tarie: 42, volum: 500,
    fruct: 'pruna', fundal: '#55307a', lichid: '#dd9a52',
    text: 'În gust se simt vanilia, pruna coaptă și stafidele.',
    detalii: ['Prune din zona Scorțoasa', 'Final ușor sărat'],
  },
  {
    id: 'tuica', nume: 'Țuică', pret: 125, tarie: 40, volum: 500,
    fruct: 'pruna', fundal: '#a9b7e6', lichid: '#efc98a',
    text: 'Prune culese manual după prima brumă. Final ușor sărat.',
    detalii: ['Culese de mână', 'Maturată în butoaie de stejar românesc'],
  },
];
