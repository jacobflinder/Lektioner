'use strict';
/* Small independent practice set for the two new Fy2 lessons. No book or quiz answers. */
const V4 = [
  {
    id: 'harmonic-continued', course: 'Fy2', title: 'Harmoniska svängningar fortsätter',
    path: 'fy2/kapitel-2/harmoniska-svangningar-fortsattning/',
    summary: 'För en ideal fjäderoscillator beror perioden på massa och fjäderkonstant. En matematisk pendel har T = 2π√(ℓ/g) vid små vinklar.',
    topics: ['Period för fjädermassa', 'Största fart i fjäder', 'Period för matematisk pendel', 'Period från mätserie']
  },
  {
    id: 'pendulum-resonance', course: 'Fy2', title: 'Stationslaboration: pendlar och resonans',
    path: 'fy2/kapitel-2/pendlar-och-resonans/',
    summary: 'Mät period från flera hela svängningar. Jämför matematisk och fysisk pendel. Resonans ger effektiv energiöverföring när drivfrekvensen ligger nära egenfrekvensen.',
    topics: ['Period från mätserie', 'Känna igen resonans', 'Fysisk pendel', 'Frekvens från period']
  }
];

function task(lessonId, topic, serial = 0) {
  const index = Math.max(0, Number(serial) || 0);
  const q = { id: lessonId + '-' + topic + '-' + index, unit: '', exact: false, tolerance: 0.005, expected: '', errors: [], steps: [], hint: '', prompt: '', figure: '', checkpoint: null };
  const math = value => '<math display="block"><mrow><mtext>' + value + '</mtext></mrow></math>';
  const line = (title, text, expression = '') => ({ title, text, math: expression ? math(expression) : '' });
  const rounded = value => value.toFixed(2);

  if (lessonId === 'harmonic-continued' && topic === 0) {
    const m = 0.20 + 0.02 * (index % 12);
    const k = 10 + index % 12;
    q.prompt = 'En massa på ' + m.toFixed(2).replace('.', ',') + ' kg sitter i en ideal fjäder med k = ' + k + ' N/m. Beräkna perioden i sekunder.';
    q.unit = 's'; q.expected = rounded(2 * Math.PI * Math.sqrt(m / k));
    q.hint = 'Sätt in massan i kilogram och fjäderkonstanten i newton per meter.';
    q.steps = [line('Välj modell', 'För en ideal fjädermassa används periodformeln.', 'T=2π√(m/k)'), line('Sätt in', 'Använd värdena med SI-enheter.', 'T=2π√(' + m.toFixed(2) + '/' + k + ')'), line('Räkna', 'Runda först i slutsvaret.', 'T≈' + q.expected + ' s')];
    return q;
  }
  if (lessonId === 'harmonic-continued' && topic === 1) {
    const m = 0.22 + 0.02 * (index % 12);
    const k = 11 + index % 12;
    const A = 0.025 + 0.0025 * (index % 12);
    q.prompt = 'En ideal fjädermassa har m = ' + m.toFixed(2).replace('.', ',') + ' kg, k = ' + k + ' N/m och amplituden ' + (A * 100).toFixed(1).replace('.', ',') + ' cm. Beräkna största farten i m/s.';
    q.unit = 'm/s'; q.expected = rounded(A * Math.sqrt(k / m));
    q.hint = 'Omvandla amplituden till meter och använd v_max = A√(k/m).';
    q.steps = [line('Omvandla amplituden', 'Skriv amplituden i meter.'), line('Använd periodmodellen', 'Vinkelhastigheten är √(k/m).', 'ω=√(k/m)'), line('Beräkna farten', 'Multiplicera amplituden med vinkelhastigheten.', 'v_max=Aω≈' + q.expected + ' m/s')];
    return q;
  }
  if (lessonId === 'harmonic-continued' && topic === 2) {
    const ell = 0.35 + 0.08 * (index % 12);
    q.prompt = 'En matematisk pendel har längden ' + ell.toFixed(2).replace('.', ',') + ' m och svänger med liten vinkel. Beräkna perioden nära jordytan, där g = 9,82 m/s².';
    q.unit = 's'; q.expected = rounded(2 * Math.PI * Math.sqrt(ell / 9.82));
    q.hint = 'Kontrollera att pendeln kan modelleras som en punktmassa och att vinkeln är liten.';
    q.steps = [line('Välj modellen', 'Vid liten vinkel används den matematiska pendelns period.', 'T=2π√(ℓ/g)'), line('Sätt in längd och tyngdacceleration', 'Båda storheterna anges i SI-enheter.', 'T=2π√(' + ell.toFixed(2) + '/9,82)'), line('Beräkna', 'Runda slutvärdet till två decimaler.', 'T≈' + q.expected + ' s')];
    return q;
  }
  if (lessonId === 'harmonic-continued' && topic === 3) {
    const n = 8 + index % 12;
    const dt = Number((n * (1.55 + 0.03 * (index % 12))).toFixed(1));
    q.prompt = 'En elev mäter ' + n + ' hela svängningar på ' + dt.toFixed(1).replace('.', ',') + ' s. Beräkna periodtiden i sekunder.';
    q.unit = 's'; q.expected = rounded(dt / n);
    q.hint = 'Dela den uppmätta tiden med antalet hela svängningar.';
    q.steps = [line('Skriv mätmodellen', 'Perioden är tiden per hel svängning.', 'T=Δt/N'), line('Sätt in', 'Dela hela mättiden med antalet svängningar.', 'T=' + dt.toFixed(1).replace('.', ',') + '/' + n), line('Beräkna', 'Skriv enheten och avrunda.', 'T≈' + q.expected + ' s')];
    return q;
  }
  if (lessonId === 'pendulum-resonance' && topic === 0) {
    const n = 8 + index % 12;
    const dt = Number((n * (1.65 + 0.025 * (index % 12))).toFixed(1));
    q.prompt = 'En pendel gör ' + n + ' hela svängningar på ' + dt.toFixed(1).replace('.', ',') + ' s. Bestäm perioden.';
    q.unit = 's'; q.expected = rounded(dt / n);
    q.hint = 'Räkna tiden för en svängning, inte för hela serien.';
    q.steps = [line('Skriv sambandet', 'Dividera total tid med antalet hela svängningar.', 'T=Δt/N'), line('Sätt in', 'Använd samma start- och slutläge i mätningen.', 'T=' + dt.toFixed(1).replace('.', ',') + '/' + n), line('Räkna', 'Avrunda först i slutsvaret.', 'T≈' + q.expected + ' s')];
    return q;
  }
  if (lessonId === 'pendulum-resonance' && topic === 1) {
    q.prompt = 'Vilket påstående beskriver resonans bäst?';
    q.options = [
      'Dämpningen försvinner helt när en kropp börjar svänga.',
      'En drivning nära systemets egenfrekvens kan tillföra energi effektivt.',
      'Resonans betyder att kroppens massa och fjäderkonstant är lika stora.',
      'Frekvensen hos en fysisk pendel är alltid noll.'
    ];
    q.correct = 1; q.steps = [line('Jämför frekvenserna', 'Resonans handlar om samspelet mellan systemets egenfrekvens och den yttre drivningen.'), line('Tänk på energi', 'Dämpning finns kvar. Vid gynnsam fas kan den yttre påverkan ändå ge stor energiöverföring.')];
    q.hint = 'Tänk på när varje liten påverkan hjälper rörelsen i stället för att bromsa den.';
    return q;
  }
  if (lessonId === 'pendulum-resonance' && topic === 2) {
    q.prompt = 'Varför mäter man oftast perioden för en stav som svänger runt en axel i stället för att använda punktmassans pendelformel direkt?';
    q.options = [
      'Staven saknar tyngdacceleration.',
      'Massan är utspridd och kroppens form påverkar trögheten.',
      'En stav kan inte ha en period.',
      'Alla stela kroppar har samma period oavsett upphängning.'
    ];
    q.correct = 1; q.steps = [line('Identifiera modellen', 'En stav är en fysisk pendel, inte en punktmassa i en masslös tråd.'), line('Följ massfördelningen', 'Avståndet mellan kroppens delar och axeln påverkar svängningen.')];
    q.hint = 'Jämför den fysiska pendeln med punktmassmodellen.';
    return q;
  }
  if (lessonId === 'pendulum-resonance' && topic === 3) {
    const T = 1.35 + 0.09 * (index % 12);
    q.prompt = 'En svängning har perioden ' + T.toFixed(2).replace('.', ',') + ' s. Beräkna frekvensen i hertz.';
    q.unit = 'Hz'; q.expected = rounded(1 / T);
    q.hint = 'Frekvens och period är varandras inverser.';
    q.steps = [line('Skriv sambandet', 'Frekvensen anger svängningar per sekund.', 'f=1/T'), line('Sätt in perioden', 'Använd sekunder för T.', 'f=1/' + T.toFixed(2).replace('.', ',')), line('Beräkna', 'Runda till två decimaler.', 'f≈' + q.expected + ' Hz')];
    return q;
  }
  throw new Error('Unsupported Jafla topic: ' + lessonId + '/' + topic);
}
