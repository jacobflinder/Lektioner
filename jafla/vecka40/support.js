'use strict';
/* Bildnära hjälp för vecka 40. Endast lokala, lärarskrivna texter och uppgifter. */
const J15Models = {
  spring: {
    summary: 'För en ideal fjädermassa bestäms perioden av massan och fjäderkonstanten.',
    explain: 'En större massa ger större tröghet. En styvare fjäder ger större återförande kraft. Därför ökar perioden med massan och minskar med fjäderkonstanten.',
    prior: 'Kunna använda Newtons andra lag, återförande fjäderkraft och sambanden mellan period, frekvens och vinkelhastighet.',
    topic: 0, formula: '<math display="block"><mrow><mi>T</mi><mo>=</mo><mn>2</mn><mi>π</mi><msqrt><mfrac><mi>m</mi><mi>k</mi></mfrac></msqrt></mrow></math>',
    focus: 'Läs av massan och fjäderkonstanten i figuren. Håll reda på SI-enheter och använd den ideala modellen.',
    challenge: 'Förutsäg vad som händer med perioden om massan fyrdubblas men fjädern är densamma.',
    answer: 'Perioden fördubblas eftersom T är proportionell mot √m.',
    stages: ['Jämför vad som är oförändrat.', 'Skriv periodformeln och undersök hur massan förekommer.', 'Perioden skalar med kvadratroten ur massan.']
  },
  springSpeed: {
    summary: 'I en ideal harmonisk svängning är farten störst när massan passerar jämviktsläget.',
    explain: 'Vid vändläget är hastigheten noll. När massan passerar jämviktsläget är den potentiella energin minst och rörelseenergin störst.',
    prior: 'Kunna använda periodformeln och koppla vinkelhastigheten till fjäderkonstant och massa.',
    topic: 1, formula: '<math display="block"><mrow><msub><mi>v</mi><mi mathvariant="normal">max</mi></msub><mo>=</mo><mi>A</mi><msqrt><mfrac><mi>k</mi><mi>m</mi></mfrac></msqrt></mrow></math>',
    focus: 'Kontrollera att amplituden är omvandlad till meter innan du beräknar största farten.',
    challenge: 'Hur förändras största farten om amplituden dubbleras men massa och fjäder är desamma?',
    answer: 'Den största farten dubbleras, eftersom v_max är proportionell mot amplituden.',
    stages: ['Markera amplituden i figuren.', 'Skriv om ω med m och k.', 'Använd v_max=Aω.']
  },
  measure: {
    summary: 'Mät tiden för flera hela svängningar och dividera med antalet.',
    explain: 'Mätningen blir mindre känslig för reaktionstid när samma läge följs under flera perioder. Start och slut ska ha samma rörelseriktning.',
    prior: 'Kunna läsa av antal hela perioder, tid och frekvens.',
    topic: 0, formula: '<math display="block"><mrow><mi>T</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>t</mi></mrow><mi>N</mi></mfrac><mo>,</mo><mspace width=".3em"/><mi>f</mi><mo>=</mo><mfrac><mn>1</mn><mi>T</mi></mfrac></mrow></math>',
    focus: 'Figuren anger antalet svängningar och den totala mättiden. Visa beräkningen med enhet.',
    challenge: 'Hur kan ni uppskatta osäkerheten i en mätning med stoppur?',
    answer: 'Upprepa mätningen flera gånger och jämför spridningen. Att mäta fler hela perioder minskar den relativa betydelsen av start- och stopprestationen.',
    stages: ['Hitta total tid och antal hela perioder.', 'Dividera tiden med antalet.', 'Skriv perioden i sekunder och beräkna frekvens vid behov.']
  },
  pendulum: {
    summary: 'Den matematiska pendelns period beror på längd och tyngdacceleration vid små vinklar.',
    explain: 'Tyngdkraftens tangentiella komponent drar massan mot jämviktsläget. För liten vinkel är sin θ ungefär θ, vilket ger en återförande acceleration proportionell mot utslaget.',
    prior: 'Kunna dela upp krafter i radiell och tangentiell riktning samt använda Newtons andra lag.',
    topic: 2, formula: '<math display="block"><mrow><mi>T</mi><mo>=</mo><mn>2</mn><mi>π</mi><msqrt><mfrac><mi>ℓ</mi><mi>g</mi></mfrac></msqrt></mrow></math>',
    focus: 'Kontrollera modellvillkoren: punktmassa, masslös och ostretchbar tråd, liten vinkel och liten dämpning.',
    challenge: 'Om längden blir fyra gånger större, vad händer med perioden? Förklara med formeln.',
    answer: 'Perioden fördubblas. Den är proportionell mot √ℓ.',
    stages: ['Identifiera längd, vinkel och tyngdacceleration.', 'Skriv sambandet mellan bågutslag och vinkel.', 'Jämför kraftresultanten med harmonisk acceleration.']
  },
  energy: {
    summary: 'Lägesenergi och rörelseenergi växlar under en svängning.',
    explain: 'I vändlägena är farten noll. I jämviktsläget är farten störst. Utan dämpning är den mekaniska energin konstant.',
    prior: 'Kunna skilja mellan vändläge, jämviktsläge, amplitud och hastighet.',
    topic: 1, formula: '<math display="block"><mrow><mi>E</mi><mo>=</mo><msub><mi>E</mi><mi mathvariant="normal">p</mi></msub><mo>+</mo><msub><mi>E</mi><mi mathvariant="normal">k</mi></msub></mrow></math>',
    focus: 'Beskriv läget och rörelsen innan du anger vilken energiform som är störst.',
    challenge: 'Var finns energin i vändläget respektive i jämviktsläget?',
    answer: 'I vändläget finns energin som potentiell energi. I jämviktsläget är rörelseenergin störst.',
    stages: ['Markera vändlägena och jämviktsläget.', 'Tänk på var hastigheten är noll respektive störst.', 'Knyt hastigheten till rörelseenergin.']
  },
  resonance: {
    summary: 'Resonans ger effektiv energiöverföring när drivfrekvensen ligger nära systemets egenfrekvens.',
    explain: 'Energipulserna från drivningen hjälper rörelsen när de kommer vid gynnsam fas. Dämpning tar bort energi och begränsar amplituden.',
    prior: 'Kunna skilja mellan fri svängning, yttre påverkan, period och frekvens.',
    topic: 1, formula: '<math display="block"><mrow><msub><mi>f</mi><mi mathvariant="normal">driv</mi></msub><mo>≈</mo><msub><mi>f</mi><mn>0</mn></msub></mrow></math>',
    focus: 'Jämför drivfrekvensen med egenfrekvensen. Resonans betyder inte att dämpningen försvinner.',
    challenge: 'Varför kan en liten upprepad påverkan till slut ge en stor svängning?',
    answer: 'Om påverkan kommer i gynnsam fas tillför varje liten kraft energi till rörelsen. Dämpning begränsar samtidigt hur stor amplituden blir.',
    stages: ['Identifiera vad som driver systemet.', 'Jämför drivfrekvensen med egenfrekvensen.', 'Resonans ger stor energiöverföring; dämpning begränsar svängningen.']
  },
  physical: {
    summary: 'En fysisk pendel är en utsträckt kropp som svänger runt en axel.',
    explain: 'Kroppens massa är fördelad över flera avstånd från axeln. Tröghetsmomentet och tyngdpunktens läge påverkar därför perioden.',
    prior: 'Kunna skilja en punktmassa i tråd från en kropp med utsträckt massfördelning.',
    topic: null, formula: '', focus: 'Peka ut axeln och tyngdpunkten i figuren. Beskriv vad som ändras när axeln flyttas.',
    challenge: 'Varför räcker det inte att mäta stavens hela längd för att använda formeln för matematisk pendel?',
    answer: 'Staven svänger som en kropp med utsträckt massfördelning. Alla delar bidrar med olika avstånd till axeln, så stavens form och pivot påverkar perioden.',
    stages: ['Hitta upphängningsaxeln.', 'Hitta kroppens tyngdpunkt.', 'Jämför med en punktmassa på en masslös tråd.']
  }
};

const J15Slides = {
  'harmonic-continued': [
    {title:'Harmoniska svängningar fortsätter',model:'spring',practiceTopic:0,focus:'Förutsäg vad som händer med perioden när massan ändras och håll fjäderkonstanten oförändrad.',protected:false},
    {title:'Fjäderoscillatorn: period och fart',model:'springSpeed',practiceTopic:1,focus:'Läs av m, k och amplitud i figuren. Skilj vändläge från jämviktsläge.',protected:false},
    {title:'Från svängningar till periodmätning',model:'measure',practiceTopic:3,focus:'Starta och stoppa vid samma läge och rörelseriktning. Dividera tiden med antalet hela svängningar.',protected:false},
    {title:'Matematisk pendel: dra nedåt längs bågen',model:'pendulum',practiceTopic:2,focus:'Tyngdkraften har en komponent längs banan som pekar tillbaka mot jämviktsläget.',protected:false},
    {title:'Varför gäller pendelns periodformel?',model:'pendulum',practiceTopic:2,focus:'Följ approximationen sin θ ≈ θ och jämför accelerationen med harmonisk rörelse.',protected:false},
    {title:'Räkna med matematisk pendel',model:'pendulum',practiceTopic:2,focus:'Längden mäts från upphängningspunkten till massans centrum. Kontrollera småvinkelvillkoret.',protected:false},
    {title:'Prova hur längden ändrar perioden',model:'pendulum',practiceTopic:2,focus:'Ändra längden och förutsäg periodens förändring innan du använder reglaget.',protected:false},
    {title:'Energi och verkliga pendlar',model:'energy',practiceTopic:1,focus:'Jämför vändläget, jämviktsläget och kroppens tyngdpunkt.',protected:false},
    {title:'Arbeta vidare i boken',model:'pendulum',practiceTopic:2,focus:'Lös uppgift 154–163 i boken. Behåll facit stängt och använd stöd för modellval och förkunskaper.',protected:true},
    {title:'Vad tar du med dig?',model:'pendulum',practiceTopic:2,focus:'Förklara fjädermassans period, den matematiska pendelns villkor och energins växling.',protected:true}
  ],
  'pendulum-resonance': [
    {title:'Stationslaboration: pendlar och resonans',model:'pendulum',practiceTopic:2,focus:'Förutsäg periodens förändring när pendellängden fyrdubblas.',protected:false},
    {title:'Så arbetar ni vid stationerna',model:'measure',practiceTopic:0,focus:'Ändra en faktor i taget och skriv ned vad som hålls konstant.',protected:false},
    {title:'Station 1 · Pendellängd och period',model:'measure',practiceTopic:0,focus:'Mät längden till kulans centrum och dividera tiden med antalet hela svängningar.',protected:false},
    {title:'Station 2 · När är en pendel fysisk?',model:'physical',practiceTopic:null,focus:'En stav eller arm är en utsträckt kropp. Använd mätdata när punktmassmodellen inte passar.',protected:false},
    {title:'Station 3 · Stämgafflar svarar på varandra',model:'resonance',practiceTopic:1,focus:'Observera gaffeln som börjar svänga utan att ha slagits an.',protected:false},
    {title:'När växer en svängning?',model:'resonance',practiceTopic:1,focus:'Jämför egenfrekvens och drivfrekvens. Förklara varför dämpning begränsar amplituden.',protected:false},
    {title:'Prova drivfrekvensen',model:'resonance',practiceTopic:1,focus:'Undersök hur den kvalitativa responsen ändras när drivfrekvensen närmar sig egenfrekvensen.',protected:false},
    {title:'Mätperiod och avgör vad modellen säger',model:'measure',practiceTopic:0,focus:'Dividera den totala tiden med antalet svängningar och jämför med mätosäkerheten.',protected:false},
    {title:'Broklippet: beskriv innan ni förklarar',model:'resonance',practiceTopic:1,focus:'Beskriv den observerade rörelsen innan ni väljer en modell som förklarar den.',protected:false},
    {title:'Arbeta vidare i boken',model:'physical',practiceTopic:null,focus:'Lös uppgift 164–169 i boken. Jafla visar förkunskaper och sammanfattning men inga bokfacit.',protected:true},
    {title:'Vad tar du med dig?',model:'resonance',practiceTopic:1,focus:'Förklara periodmätningen, skillnaden mellan pendelmodellerna och villkoren för resonans.',protected:true}
  ]
};
