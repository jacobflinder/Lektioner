'use strict';
/* Independent practice for all Fy2 chapter 2 lessons. No book or quiz answers. */
const V4 = [
  {
    id: 'harmonic-continued', course: 'Fy2', title: 'Harmoniska svängningar fortsätter',
    path: 'fy2/kapitel-2/harmoniska-svangningar-fortsattning/',
    summary: 'För en ideal fjäderoscillator beror perioden på massa och fjäderkonstant. En matematisk pendel har T = 2π√(ℓ/g) vid små vinklar.',
    topics: ['Period för fjädermassa', 'Största fart i fjäder', 'Period för matematisk pendel', 'Period från mätserie']
  },
  {
    id: 'pendulum-resonance', course: 'Fy2', title: 'Pendlar och resonans',
    path: 'fy2/kapitel-2/pendlar-och-resonans/',
    summary: 'Förklara resonans, beräkna perioden för en gunga och jämför en matematisk pendel med en fysisk pendel.',
    topics: ['Matematisk pendel och gunga', 'Resonans', 'Fysisk pendel', 'Frekvens från period']
  },
  { id: 'hookes-law', course: 'Fy2', title: 'Hookes lag', path: 'fy2/kapitel-2/hookes-lag/', summary: 'För en ideal fjäder är kraften proportionell mot förlängningen. Lutningen i kraft–förlängningsgrafen är fjäderkonstanten.', topics: ['Fjäderkraft', 'Förlängning', 'Elastisk energi'] },
  { id: 'harmonic-intro', course: 'Fy2', title: 'Harmoniska svängningar – introduktion', path: 'fy2/kapitel-2/harmoniska-svangningar-introduktion/', summary: 'En harmonisk svängning har en återförande kraft mot jämviktsläget. Period, frekvens och fjädermodell beskriver rörelsen.', topics: ['Period från mätning', 'Frekvens från period', 'Period för fjädermassa'] },
  { id: 'string-standing-wave', course: 'Fy2', title: 'Vågrörelser och stående våg i sträng', path: 'fy2/kapitel-2/vagrorelser-och-staende-vag-i-strang/', summary: 'En stående våg på en fixerad sträng får noder vid ändarna. Endast våglängder som passar mellan ändarna ger resonans.', topics: ['Våghastighet', 'Våglängd på sträng', 'Frekvens på sträng'] },
  { id: 'pipe-standing-wave', course: 'Fy2', title: 'Ljudvågor och stående våg i pipa', path: 'fy2/kapitel-2/ljudvagor-och-staende-vag-i-pipa/', summary: 'Pipans öppna och stängda ändar bestämmer var det finns förskjutningsbuk och nod. Det avgör tillåtna våglängder och toner.', topics: ['Öppen pipa', 'Pipa med en stängd ände', 'Övertoner i pipa'] },
  { id: 'refraction-huygens', course: 'Fy2', title: 'Ljud, brytningslagen och Huygens princip', path: 'fy2/kapitel-2/brytningslagen-och-huygens-princip/', summary: 'När en våg byter medium kan hastighet och våglängd ändras medan frekvensen består. Huygens princip förklarar brytning och spridning.', topics: ['Brytningshastighet', 'Våglängd i nytt medium', 'Huygens princip och diffraktion'] },
  { id: 'wave-interference', course: 'Fy2', title: 'Vågor och interferens', path: 'fy2/kapitel-2/vagor-och-interferens/', summary: 'Vägskillnaden mellan samfasiga vågkällor avgör om vågorna förstärker eller försvagar varandra.', topics: ['Vägskillnad', 'Interferens och superposition', 'Våglängd vid första nod', 'Ljudfrekvens från våglängd'] },
  { id: 'wave-review', course: 'Fy2', title: 'Vågor och återkoppling på veckokollen', path: 'fy2/kapitel-2/vagor-aterblick/', summary: 'Öva på vågsambandet, brytning, vägskillnad och tydlig redovisning av beräkningar.', topics: ['Våghastighet', 'Första noden', 'Frekvens från våglängd'] }
];

const chapterOrder = ['hookes-law','harmonic-intro','harmonic-continued','pendulum-resonance','string-standing-wave','pipe-standing-wave','refraction-huygens','wave-interference','wave-review'];
V4.sort((a,b)=>chapterOrder.indexOf(a.id)-chapterOrder.indexOf(b.id));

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
  const round = value => Number(value.toFixed(2));
  const decimal = value => value.toFixed(2).replace('.', ',');
  if (lessonId === 'hookes-law') {
    const k = 80 + (index % 8) * 20, x = 0.015 + (index % 8) * 0.005;
    if (topic === 0) {
      q.prompt = 'En fjäder har k = ' + k + ' N/m och förlängs ' + decimal(x) + ' m. Beräkna fjäderkraftens belopp.';
      q.unit = 'N'; q.expected = round(k*x).toFixed(2); q.hint = 'Använd kraftens belopp F = kx och kontrollera att förlängningen står i meter.';
      q.steps = [line('Välj samband','För en ideal fjäder är kraftens belopp proportionellt mot förlängningen.','F=kx'),line('Sätt in värdena','Använd k i N/m och x i m.','F='+k+'·'+decimal(x)),line('Beräkna','Skriv kraften i newton.','F≈'+q.expected+' N')]; return q;
    }
    if (topic === 1) {
      const F = 2 + (index % 8);
      q.prompt = 'En fjäder med k = ' + k + ' N/m påverkas med kraften ' + F + ' N. Hur stor blir förlängningen i centimeter?';
      q.unit = 'cm'; q.expected = round(100*F/k).toFixed(2); q.hint = 'Lös ut x ur F = kx. Svaret efterfrågas i centimeter.';
      q.steps = [line('Lös ut förlängningen','Dividera båda sidor med k.','x=F/k'),line('Sätt in','Räkna först i meter.','x='+F+'/'+k+' m'),line('Omvandla','En meter är 100 centimeter.','x≈'+q.expected+' cm')]; return q;
    }
    if (topic === 2) {
      q.prompt = 'En fjäder med k = ' + k + ' N/m töjs ' + decimal(x) + ' m. Beräkna den lagrade elastiska energin.';
      q.unit = 'J'; q.expected = round(0.5*k*x*x).toFixed(2); q.hint = 'Använd arean under kraft–förlängningsgrafen eller E = kx²/2.';
      q.steps = [line('Knyt energi till grafen','Kraften ökar linjärt från noll, så arean är en triangel.','E=Fx/2'),line('Använd Hookes lag','Sätt F = kx.','E=kx²/2'),line('Beräkna','Sätt in SI-enheter.','E≈'+q.expected+' J')]; return q;
    }
  }
  if (lessonId === 'harmonic-intro') {
    if (topic === 0) {
      const n = 6 + index % 9, dt = Number((n*(1.2+0.05*(index%7))).toFixed(1));
      q.prompt = 'En fjädermassa gör '+n+' hela svängningar på '+decimal(dt)+' s. Beräkna perioden.'; q.unit='s'; q.expected=round(dt/n).toFixed(2); q.hint='Perioden är tiden dividerad med antalet hela svängningar.';
      q.steps=[line('Skriv mätmodellen','Tiden gäller flera perioder.','T=Δt/N'),line('Sätt in','Dela total tid med antalet svängningar.','T='+decimal(dt)+'/'+n),line('Beräkna','Skriv perioden i sekunder.','T≈'+q.expected+' s')]; return q;
    }
    if (topic === 1) {
      const T=0.8+0.1*(index%10); q.prompt='En harmonisk svängning har perioden '+decimal(T)+' s. Beräkna frekvensen.'; q.unit='Hz'; q.expected=round(1/T).toFixed(2); q.hint='Frekvens och period är varandras inverser.';
      q.steps=[line('Skriv sambandet','Frekvens är antal svängningar per sekund.','f=1/T'),line('Sätt in perioden','T anges i sekunder.','f=1/'+decimal(T)),line('Beräkna','Skriv frekvensen i hertz.','f≈'+q.expected+' Hz')]; return q;
    }
    if (topic === 2) { const m=0.15+0.025*(index%8),k=12+2*(index%8); q.prompt='En ideal fjädermassa har m = '+decimal(m)+' kg och k = '+k+' N/m. Beräkna perioden.'; q.unit='s'; q.expected=round(2*Math.PI*Math.sqrt(m/k)).toFixed(2); q.hint='Använd periodmodellen för en ideal fjädermassa.'; q.steps=[line('Välj modellen','Perioden beror på massa och fjäderkonstant.','T=2π√(m/k)'),line('Sätt in','Använd SI-enheter.','T=2π√('+decimal(m)+'/'+k+')'),line('Beräkna','Avrunda till två decimaler.','T≈'+q.expected+' s')]; return q; }
  }
  if (lessonId === 'string-standing-wave') {
    if(topic===0){const f=120+20*(index%8),lambda=0.40+0.05*(index%8);q.prompt='En våg har frekvensen '+f+' Hz och våglängden '+decimal(lambda)+' m. Beräkna våghastigheten.';q.unit='m/s';q.expected=round(f*lambda).toFixed(2);q.hint='Koppla våghastighet, frekvens och våglängd.';q.steps=[line('Välj vågsambandet','Vågen hinner en våglängd under en period.','v=fλ'),line('Sätt in','Använd hertz och meter.','v='+f+'·'+decimal(lambda)),line('Beräkna','Skriv våghastigheten i m/s.','v≈'+q.expected+' m/s')];return q}
    const L=0.60+0.10*(index%6),n=1+(index%4),v=80+10*(index%6);
    if(topic===1){q.prompt='En fixerad sträng är '+decimal(L)+' m lång. Vilken våglängd har den stående vågens '+n+':e svängningsläge?';q.unit='m';q.expected=round(2*L/n).toFixed(2);q.hint='Strängen har n halva våglängder mellan ändarna.';q.steps=[line('Räkna halva våglängder','Längden innehåller n halva våglängder.','L=nλ/2'),line('Lös ut λ','Multiplicera med två och dividera med n.','λ=2L/n'),line('Sätt in','Använd längden i meter.','λ≈'+q.expected+' m')];return q}
    const f=n*v/(2*L);q.prompt='En fixerad sträng har längden '+decimal(L)+' m och våghastigheten '+v+' m/s. Beräkna grundtonens frekvens.';q.unit='Hz';q.expected=round(v/(2*L)).toFixed(2);q.hint='För grundtonen ryms en halv våglängd på strängen.';q.steps=[line('Hitta grundtonens våglängd','En halv våglängd ryms mellan de fixerade ändarna.','λ₁=2L'),line('Använd vågsambandet','Frekvensen är v/λ.','f=v/λ₁'),line('Beräkna','Sätt in värdena.','f≈'+q.expected+' Hz')];return q;
  }
  if (lessonId === 'pipe-standing-wave') {
    const L=0.30+0.05*(index%8),v=340;
    if(topic===0){q.prompt='En pipa är öppen i båda ändar och har längden '+decimal(L)+' m. Ljudhastigheten är '+v+' m/s. Beräkna grundtonens frekvens.';q.unit='Hz';q.expected=round(v/(2*L)).toFixed(2);q.hint='Öppen pipa har förskjutningsbuk vid båda ändarna; grundtonen rymmer en halv våglängd.';q.steps=[line('Bestäm våglängden','En halv våglängd ryms i pipan.','λ₁=2L'),line('Sätt in i vågsambandet','Ljudets hastighet är v=fλ.','f=v/(2L)'),line('Beräkna','Använd meter och m/s.','f≈'+q.expected+' Hz')];return q}
    if(topic===1){q.prompt='En pipa är stängd i ena änden och öppen i den andra. Längden är '+decimal(L)+' m och ljudhastigheten '+v+' m/s. Beräkna grundtonens frekvens.';q.unit='Hz';q.expected=round(v/(4*L)).toFixed(2);q.hint='Grundtonen har en förskjutningsnod vid den stängda änden och en buk vid den öppna.';q.steps=[line('Bestäm våglängden','En fjärdedels våglängd ryms i pipan.','λ₁=4L'),line('Använd vågsambandet','Ljudets hastighet är v=fλ.','f=v/(4L)'),line('Beräkna','Använd meter och m/s.','f≈'+q.expected+' Hz')];return q}
    const f1=round(v/(2*L));q.prompt='En pipa är öppen i båda ändar och grundtonen är '+f1+' Hz. Vilken frekvens har den andra harmoniska tonen?';q.unit='Hz';q.expected=String(2*f1);q.hint='I en pipa som är öppen i båda ändar är övertonerna heltalsmultiplar av grundtonen.';q.steps=[line('Identifiera övertonen','Den andra harmoniska tonen är två gånger grundtonen.','f₂=2f₁'),line('Sätt in grundtonen','Multiplicera med två.','f₂=2·'+f1),line('Skriv svaret','Ange frekvensen i hertz.','f₂='+q.expected+' Hz')];return q;
  }
  if (lessonId === 'refraction-huygens') {
    if (topic === 0) {
      const v1 = 0.18 + 0.02 * (index % 12), alpha1 = 40, alpha2 = 25;
      q.prompt = 'En vattenvåg har v₁ = ' + decimal(v1) + ' m/s. Den bryts från vinkeln ' + alpha1 + '° till ' + alpha2 + '° från normalen. Bestäm v₂ i m/s.';
      q.unit = 'm/s'; q.expected = round(v1 * Math.sin(alpha2 * Math.PI / 180) / Math.sin(alpha1 * Math.PI / 180)).toFixed(2);
      q.hint = 'Vinklarna mäts från normalen. Använd sin α₁/sin α₂ = v₁/v₂.';
      q.steps = [line('Välj brytningslagen', 'Jämför vinklarna från normalen.', 'sin α₁/sin α₂=v₁/v₂'), line('Lös ut v₂', 'Hastigheten i medium 2 multipliceras med sin α₂/sin α₁.', 'v₂=v₁ sin α₂/sin α₁'), line('Sätt in', 'Använd m/s och grader.', 'v₂≈' + q.expected + ' m/s')];
      return q;
    }
    if (topic === 1) {
      const v2 = 0.40 + 0.03 * (index % 12), f = 1.5 + 0.2 * (index % 12);
      q.prompt = 'I medium 2 går vågen med hastigheten ' + decimal(v2) + ' m/s. Frekvensen är ' + decimal(f) + ' Hz. Bestäm våglängden i meter.';
      q.unit = 'm'; q.expected = round(v2 / f).toFixed(2); q.hint = 'Frekvensen ändras inte vid gränsen. I medium 2 använder du λ₂ = v₂/f.';
      q.steps = [line('Välj vågsambandet', 'Våghastighet, frekvens och våglängd hör ihop.', 'v=fλ'), line('Lös ut våglängden', 'Dividera hastigheten med frekvensen.', 'λ=v/f'), line('Sätt in', 'Använd m/s och Hz.', 'λ₂≈' + q.expected + ' m')];
      return q;
    }
    q.prompt = 'En våg passerar genom en öppning som är ungefär en våglängd bred. Vilken beskrivning passar bäst?';
    q.options = ['Vågen sprids tydligt bakom öppningen.', 'Vågen stannar helt vid öppningen.', 'Frekvensen blir noll i öppningen.', 'Partiklarna lämnar mediet och följer vågfronten.'];
    q.correct = 0; q.hint = 'Tänk på hur stor öppningen är jämfört med våglängden.';
    q.steps = [line('Jämför längdskalorna', 'Öppningen är inte mycket större än våglängden.'), line('Använd Huygens modell', 'Punkter på vågfronten bidrar till nästa front.'), line('Beskriv fenomenet', 'Vågfronten sprids in bakom öppningens kanter.')];
    return q;
  }
  if (lessonId === 'wave-interference') {
    if (topic === 0) {
      const sA = 5.4 + 0.25 * (index % 12), sB = 3.8 + 0.10 * (index % 12);
      q.prompt = 'Två vägar till samma punkt är sA = ' + decimal(sA) + ' m och sB = ' + decimal(sB) + ' m. Beräkna vägskillnaden.';
      q.unit = 'm'; q.expected = round(Math.abs(sA - sB)).toFixed(2); q.hint = 'Ta det positiva beloppet av skillnaden mellan sträckorna.';
      q.steps = [line('Skriv definitionen', 'Vägskillnaden är skillnaden mellan vägarna till samma punkt.', 'Δs=|sA−sB|'), line('Sätt in', 'Använd båda väglängderna i meter.', 'Δs=|' + decimal(sA) + '−' + decimal(sB) + '|'), line('Beräkna', 'Vägskillnaden anges som ett positivt avstånd.', 'Δs=' + q.expected + ' m')];
      return q;
    }
    if (topic === 1) {
      switch (index % 3) {
        case 0:
          q.prompt = 'Vilken vägskillnad ger ett maximum för två vågkällor som svänger i fas?';
          q.options = ['Δs = kλ, där k är ett heltal.', 'Δs = (k + 1/2)λ.', 'Δs = λ/4 för alla maximum.', 'Vägskillnaden påverkar inte fasen.'];
          q.correct = 0;
          q.hint = 'En extra hel våglängd motsvarar ett helt varv i svängningen.';
          q.steps = [line('Koppla väg till fas', 'En våglängd motsvarar ett helt varv.'), line('Bestäm villkoret', 'Samma fas uppstår vid helt antal våglängder.'), line('Känn igen maximum', 'Topp möter topp och dal möter dal.')];
          break;
        case 1:
          q.prompt = 'Två vågor ger just nu sammanlagt noll utslag i en punkt. Hur avgör du om den är en bestående nod?';
          q.options = ['Kontrollera att bidragen tar ut varandra under hela perioden.', 'Kontrollera att vågorna har samma frekvens; det räcker.', 'Nollutslag i ett ögonblick räcker alltid.', 'Kontrollera endast den ena vågens amplitud.'];
          q.correct = 0;
          q.hint = 'Även en svängande punkt passerar jämviktsläget.';
          q.steps = [line('Jämför i tiden', 'Nollutslag vid en viss tidpunkt kan vara en nollpassage.'), line('Bestäm fasrelationen', 'En bestående nod kräver motsatt fas.'), line('Jämför amplituder', 'Bidragen måste vara lika stora vid punkten så att summan alltid är noll.')];
          break;
        default:
          q.prompt = 'Vid en punkt är den första vågens utslag +3 mm och den andra vågens utslag −2 mm. Vilket är det sammanlagda utslaget just nu?';
          q.options = ['+1 mm', '−1 mm', '+5 mm', '0 mm'];
          q.correct = 0;
          q.hint = 'Addera utslagen med tecken.';
          q.steps = [line('Superposition', 'Utslagen vid samma punkt och tid adderas.'), line('Sätt in', 'Det sammanlagda utslaget är +3 mm plus −2 mm.'), line('Beräkna', 'Summan är +1 mm.')];
      }
      return q;
    }
    if (topic === 2) {
      const delta = 0.35 + 0.12 * (index % 12);
      q.prompt = 'En punkt ligger i första noden. Vägskillnaden är ' + decimal(delta) + ' m. Bestäm våglängden.';
      q.unit = 'm'; q.expected = round(2 * delta).toFixed(2); q.hint = 'Vid första noden är vägskillnaden en halv våglängd.';
      q.steps = [line('Skriv nodvillkoret', 'För första noden är k = 0.', 'Δs=λ/2'), line('Lös ut våglängden', 'Multiplicera vägskillnaden med två.', 'λ=2Δs'), line('Sätt in', 'Använd meter.', 'λ=' + q.expected + ' m')];
      return q;
    }
    const lambda = 0.70 + 0.04 * (index % 12), speed = 340;
    q.prompt = 'Ljudets våglängd är ' + decimal(lambda) + ' m och ljudhastigheten är ' + speed + ' m/s. Bestäm frekvensen.';
    q.unit = 'Hz'; q.expected = round(speed / lambda).toFixed(2); q.hint = 'Lös ut f ur v = fλ.';
    q.steps = [line('Välj vågsambandet', 'Ljudhastighet, frekvens och våglängd hänger ihop.', 'v=fλ'), line('Lös ut frekvensen', 'Dividera hastigheten med våglängden.', 'f=v/λ'), line('Sätt in', 'Använd m/s och meter.', 'f≈' + q.expected + ' Hz')];
    return q;
  }
  if (lessonId === 'wave-review') {
    if (topic === 0) {
      const f = 1.4 + 0.2 * (index % 12), lambda = 0.45 + 0.03 * (index % 12);
      q.prompt = 'En våg har frekvensen ' + decimal(f) + ' Hz och våglängden ' + decimal(lambda) + ' m. Bestäm våghastigheten.';
      q.unit = 'm/s'; q.expected = round(f * lambda).toFixed(2); q.hint = 'Använd v = fλ och kontrollera enheten.';
      q.steps = [line('Välj samband', 'Hastigheten är frekvens gånger våglängd.', 'v=fλ'), line('Sätt in', 'Använd Hz och meter.', 'v=' + decimal(f) + '·' + decimal(lambda)), line('Beräkna', 'Skriv svaret i m/s.', 'v≈' + q.expected + ' m/s')];
      return q;
    }
    if (topic === 1) {
      const delta = 0.45 + 0.10 * (index % 12);
      q.prompt = 'Vägskillnaden vid en första nod är ' + decimal(delta) + ' m. Beräkna våglängden.';
      q.unit = 'm'; q.expected = round(2 * delta).toFixed(2); q.hint = 'Första noden betyder att vägskillnaden är λ/2.';
      q.steps = [line('Skriv nodvillkoret', 'Första noden är en halv våglängds vägskillnad.', 'Δs=λ/2'), line('Lös ut λ', 'Multiplicera med två.', 'λ=2Δs'), line('Sätt in värdet', 'Avrunda till två decimaler.', 'λ=' + q.expected + ' m')];
      return q;
    }
    const lambda = 0.82 + 0.04 * (index % 12), speed = 340;
    q.prompt = 'Ljud rör sig med ' + speed + ' m/s och har våglängden ' + decimal(lambda) + ' m. Bestäm frekvensen.';
    q.unit = 'Hz'; q.expected = round(speed / lambda).toFixed(2); q.hint = 'Frekvensen är ljudhastigheten dividerad med våglängden.';
    q.steps = [line('Välj vågsambandet', 'Sambandet kopplar hastighet, frekvens och våglängd.', 'v=fλ'), line('Lös ut frekvensen', 'Dividera med våglängden.', 'f=v/λ'), line('Beräkna', 'Skriv svaret i hertz.', 'f≈' + q.expected + ' Hz')];
    return q;
  }
  throw new Error('Unsupported Jafla topic: ' + lessonId + '/' + topic);
}
