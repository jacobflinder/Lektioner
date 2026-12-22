/* Startfråga och återblick för vårens lektioner och Fy1 Åk1 inför Andra chansen. */
(() => {
  'use strict';
  const lessons = {
  "fy1/kapitel-2/si-systemet": {
    "previous": "Fysikens mätstorheter",
    "question": "Vilka grundstorheter behöver enheten meter, kilogram eller sekund när du beskriver en fysikalisk situation?",
    "recall": "Koppla varje uppmätt storhet till SI-enheten och skilj grundstorhet från härledd storhet."
  },
  "fy1/kapitel-2/densitet": {
    "previous": "SI-systemet",
    "question": "Om två föremål har samma volym men olika massa, vilket mått skiljer dem åt?",
    "recall": "Densitet är massa per volym, ρ=m/V. Jämför samma volym och kontrollera att enheterna för massa och volym används konsekvent."
  },
  "fy1/kapitel-2/matnoggrannhet": {
    "previous": "Densitet",
    "question": "När ett mätvärde skrivs med fler siffror, betyder det alltid att mätningen är noggrannare?",
    "recall": "Värdesiffrorna beskriver vilken precision som redovisas. Osäkerhet och instrumentets upplösning avgör vilka siffror som är motiverade."
  },
  "fy1/kapitel-2/storheter-och-enheter": {
    "previous": "Mätnoggrannhet och värdesiffror",
    "question": "Vilka givna värden, enheter och storheter ska du skriva ut innan du väljer formel?",
    "recall": "Beskriv först situationen, givna värden och det som söks. Enhetskontrollen hjälper dig se om sambandet och slutsvaret är rimliga."
  },
  "fy1/kapitel-3/hastighet": {
    "previous": "Storheter och enheter",
    "question": "En vagn färdas 1,2 m på 0,40 s. Vilken kvot ger medelhastigheten?",
    "recall": "Hastighet är sträcka dividerad med tid, v=s/t. Kontrollera att m/s blir enheten och skilj medelhastighet från momentan hastighet."
  },
  "fy1/kapitel-3/s-t-graf": {
    "previous": "Hastighet",
    "question": "Vad betyder grafens lutning när y-axeln visar läge och x-axeln tid?",
    "recall": "Lutningen är förändring i läge per tid, alltså hastighet. En horisontell del betyder stillastående; en brantare lutning betyder större fart."
  },
  "fy1/kapitel-3/acceleration": {
    "previous": "s–t-graf",
    "question": "Vad förändras när hastigheten går från 2 m/s till 8 m/s på 3 s?",
    "recall": "Acceleration är hastighetsändring per tid, a=Δv/Δt. Skriv riktning och enhet m/s² och kontrollera om hastigheten ökar eller minskar."
  },
  "fy1/kapitel-3/v-t-och-a-t-grafer": {
    "previous": "Acceleration och tyngdacceleration",
    "question": "Vad visar lutningen i en v–t-graf och vad visar arean under grafen?",
    "recall": "Lutningen i v–t-grafen är acceleration. Den tecknade arean beskriver lägesförändring; kontrollera tecken vid hastighet under noll."
  },
  "fy1/kapitel-3/hastigheten-for-en-vagn": {
    "previous": "v–t-graf och a–t-graf",
    "question": "Vilka delar av en vagns rörelse behöver du läsa av för att bestämma dess hastighet?",
    "recall": "Knyt ihop lägesmätning och tid. Bestäm först vilken tidsperiod som avses och beräkna sedan Δs/Δt med enheter."
  },
  "fy1/kapitel-3/konstant-acceleration": {
    "previous": "Hastigheten för en vagn",
    "question": "Hur syns konstant acceleration i en v–t-graf?",
    "recall": "Vid konstant acceleration ändras hastigheten lika mycket per tidsenhet, så v–t-grafen är en rät linje. Lutningen ger accelerationen."
  },
  "fy1/kapitel-4/newtons-forsta-lag": {
    "previous": "Konstant acceleration",
    "question": "Om resultantkraften är noll, måste föremålet då stå stilla?",
    "recall": "Nej. Enligt Newtons första lag är hastigheten konstant när resultantkraften är noll; vila är ett specialfall."
  },
  "fy1/kapitel-4/newtons-andra-lag": {
    "previous": "Newtons första lag",
    "question": "Två föremål får samma resultantkraft men olika massa. Vilket får störst acceleration?",
    "recall": "Newtons andra lag är ΣF=ma. Vid samma resultantkraft får mindre massa större acceleration; kontrollera att kraftpilarna summeras med riktning."
  },
  "fy1/kapitel-4/olika-krafter": {
    "previous": "Newtons andra lag",
    "question": "Vilka krafter verkar på föremålet i försöket, och vilka påverkar mätresultatet?",
    "recall": "Rita ett friläggningsdiagram, namnge varje kraft och ange riktning. Skilj den resulterande kraften från enskilda krafter."
  },
  "fy1/kapitel-4/vagn-och-vikt": {
    "previous": "Olika krafter",
    "question": "Om den dragande vikten ökar men vagnens totala massa också ändras, vad måste du hålla isär?",
    "recall": "Mät massan i hela accelererade systemet och identifiera den yttre resultantkraften. Jämför sedan accelerationen med ΣF/m."
  },
  "fy1/kapitel-4/extra-ovning-newtons-lagar": {
    "previous": "Försök med vagn och vikt",
    "question": "Vilken av Newtons lagar hjälper när du ska avgöra om hastigheten ändras?",
    "recall": "Börja med resultantkraften: noll ger konstant hastighet, medan en icke-noll resultantkraft ger acceleration enligt ΣF=ma."
  },
  "fy1/kapitel-4/tyngdkraft-och-normalkraft": {
    "previous": "Extra övning – Newtons lagar",
    "question": "Om ett föremål ligger stilla på ett horisontellt bord, vilka krafter tar ut varandra vertikalt?",
    "recall": "Tyngdkraften verkar nedåt och normalkraften uppåt. De är lika stora endast om ingen annan vertikal kraft och ingen vertikal acceleration finns."
  },
  "fy1/kapitel-4/phet-newtons-andra-lag": {
    "previous": "Tyngdkraft och normalkraft",
    "question": "Om du dubblerar kraften i simuleringen men håller massan fast, vad förutspår du om accelerationen?",
    "recall": "I ΣF=ma är accelerationen proportionell mot resultantkraften när massan är konstant. Ändra en reglagevariabel i taget och jämför med grafen."
  },
  "fy1/kapitel-4/hookes-lag-och-gravitationslagen": {
    "previous": "PhET: Newtons andra lag",
    "question": "Vilken information avgör om du ska använda Hookes lag eller gravitationslagen?",
    "recall": "Hookes lag gäller en fjäder inom det elastiska området, F=kΔl. Gravitationslagen beror på båda massorna och avståndet mellan deras centra."
  },
  "fy1/kapitel-4/friktion": {
    "previous": "Hookes lag och gravitationslagen",
    "question": "Vilken riktning har friktionskraften när ett föremål glider åt höger?",
    "recall": "Glidfriktionen verkar mot den relativa rörelsen mellan ytorna. Markera normalkraften och använd F_f=μN när modellen är relevant."
  },
  "fy1/kapitel-4/lutande-plan": {
    "previous": "Friktion",
    "question": "Vilka två komponenter av tyngdkraften är användbara på ett lutande plan?",
    "recall": "Välj axlar parallellt och vinkelrätt mot planet. Dela tyngdkraften i mg sin θ längs planet och mg cos θ in mot planet."
  },
  "fy1/kapitel-4/kraftmoment-och-tyngdpunkt": {
    "previous": "Lutande plan",
    "question": "Vilken egenskap avgör om en kraft får ett stort vridmoment kring en vald punkt?",
    "recall": "Momentets belopp är M=F·r⊥. Använd det vinkelräta avståndet till kraftens verkningslinje och välj teckenkonvention innan du summerar."
  },
  "fy1/kapitel-4/extra-ovning-kraftkapitlet": {
    "previous": "Kraftmoment och tyngdpunkt",
    "question": "Vilket kraftsamband passar situationen, och vilka krafter måste ingå i resultanten?",
    "recall": "Rita föremålet och alla krafter. Välj mellan jämvikt, Newtons andra lag, friktion, fjäderkraft eller moment utifrån situationen."
  },
  "fy1/kapitel-5/arbete-och-energi": {
    "previous": "Extra övning – kraftkapitlet",
    "question": "När en kraft flyttar ett föremål, vad avgör om kraften utför ett arbete?",
    "recall": "Arbete är kraftens komponent i rörelseriktningen gånger förflyttningen, W=Fs cos θ. Kontrollera vinkeln och enheten joule."
  },
  "fy1/kapitel-5/bokarbete-arbete-och-energi": {
    "previous": "Arbete och energi",
    "question": "Vilket samband från genomgången kan du först skriva bredvid en bokuppgift om arbete eller energi?",
    "recall": "Skriv givna storheter, sökt storhet och relevant energisamband. Visa omvandlingar och mellanled före insättning."
  },
  "fy1/kapitel-5/lage-och-rorelseenergi": {
    "previous": "Bokarbete: arbete och energi",
    "question": "Hur förändras rörelseenergin om farten fördubblas men massan är oförändrad?",
    "recall": "Rörelseenergi är E_k=mv²/2, så en dubblerad fart ger fyra gånger större rörelseenergi. Lägesenergi beror på höjd: E_p=mgh."
  },
  "fy1/kapitel-5/effekt-och-verkningsgrad": {
    "previous": "Läges- och rörelseenergi",
    "question": "Två maskiner utför samma arbete men på olika lång tid. Hur jämför du deras effekt?",
    "recall": "Effekt är arbete per tid, P=W/t. Verkningsgrad jämför nyttig energi eller effekt med tillförd och ligger mellan 0 och 1."
  },
  "fy1/kapitel-5/extra-ovning-energi": {
    "previous": "Effekt och verkningsgrad",
    "question": "Vilka energiformer finns i situationen och vad kan du anta om energiförlusterna?",
    "recall": "Skriv energin före och efter och ange om friktion eller andra förluster ingår. Kontrollera att varje energiterm har joule som enhet."
  },
  "fy1/kapitel-5/extra-vagnens-energi": {
    "previous": "Extra övning – energi",
    "question": "När vagnen rör sig nedför en höjdskillnad, vilka energiformer förändras?",
    "recall": "Minskningen i lägesenergi kan bli ökad rörelseenergi och arbete mot friktion. Skriv energibalansen med rätt tecken."
  },
  "fy1/kapitel-5/extra-vinschens-effekt": {
    "previous": "Extra övning – vagnens energi",
    "question": "Vilka uppgifter behöver du för att beräkna vinschens effekt när den lyfter en last?",
    "recall": "Beräkna först arbetet mot tyngdkraften, W=mgh. Dividera med tiden för medeleffekt och ange watt."
  },
  "ma4/kapitel-1/forskjutna-kurvor": {
    "previous": "Trigonometriska ekvationer och digitala verktyg",
    "question": "När en sinuskurva flyttas, vilken del av uttrycket påverkar amplituden, perioden respektive förskjutningen?",
    "recall": "Knyt varje parameter till grafen: amplitud ändrar höjden, perioden ändrar horisontell utsträckning och fasförskjutning flyttar kurvan."
  },
  "ma4/kapitel-1/summan-av-sinus-och-cosinus": {
    "previous": "Förskjutna kurvor",
    "question": "Hur kan a sin x+b cos x skrivas som en förskjuten sinuskurva?",
    "recall": "Sätt R=√(a²+b²) och välj φ så att R cos φ=a och R sin φ=b. Då blir a sin x+b cos x=R sin(x+φ); kontrollera koefficienterna."
  },
  "ma4/kapitel-1/tangensfunktioner": {
    "previous": "Kurvan y = a sin x + b cos x",
    "question": "Varför har tangens asymptoter där cos x=0?",
    "recall": "tan x=sin x/cos x. När cos x=0 blir kvoten odefinierad; perioden är π rad eller 180°."
  },
  "ma4/kapitel-1/radianer-och-trigonometriska-ekvationer": {
    "previous": "Tangensfunktioner",
    "question": "Hur omvandlar du en vinkel i radianer till grader och håller rätt period i en ekvation?",
    "recall": "Använd π rad=180°. Ange enheten tydligt och välj period 2π för sinus/cosinus eller π för tangens."
  },
  "ma4/kapitel-1/trigonometriska-modeller": {
    "previous": "Radianer och trigonometriska ekvationer",
    "question": "Vilka delar behövs för att en sinusmodell ska beskriva en periodisk situation?",
    "recall": "Identifiera medelvärde, amplitud, period och fasförskjutning från situationen. Kontrollera startvärde, max/min och enhet mot grafen."
  },
  "ma4/kapitel-2/deriveringsregler-repetition": {
    "previous": "Trigonometriska modeller",
    "question": "Hur kan du avgöra vilken derivataregel som ska användas innan du börjar räkna?",
    "recall": "Klassificera uttrycket: konstantfaktor, summa, produkt, kvot eller sammansatt funktion. Skriv regeln först och kontrollera att alla termer följer den."
  },
  "ma4/kapitel-2/derivatan-av-sinus-och-cosinus": {
    "previous": "Deriveringsregler I – repetition",
    "question": "Vad blir derivatan av sin x och cos x när vinkeln mäts i radianer?",
    "recall": "Använd gränsvärdena (sin h)/h→1 och (cos h−1)/h→0. Därför är (sin x)'=cos x och (cos x)'=−sin x; radianmått är nödvändigt."
  },
  "ma4/kapitel-2/kedjeregeln": {
    "previous": "Derivatan av sinus och cosinus",
    "question": "Hur deriverar du sin(3x²) utan att behandla hela uttrycket som sin x?",
    "recall": "Identifiera yttre funktionen sin u och inre u=3x². Kedjeregeln ger cos(3x²)·6x."
  },
  "ma4/kapitel-2/produktregeln": {
    "previous": "Kedjeregeln",
    "question": "När två funktioner multipliceras, varför räcker det inte att multiplicera deras derivator?",
    "recall": "Produktregeln är (fg)'=f'g+fg'. Derivera en faktor i taget och behåll den andra oförändrad i varje term."
  },
  "ma4/kapitel-2/kvotregeln": {
    "previous": "Produktregeln",
    "question": "Vilka två produkter ingår i täljaren när f/g deriveras?",
    "recall": "Kvotregeln ger (f/g)'=(f'g−fg')/g². Håll ordningen i täljaren och kvadrera hela nämnaren."
  },
  "ma4/kapitel-2/derivatan-av-exponential-och-logaritmfunktioner": {
    "previous": "Kvotregeln",
    "question": "Hur skiljer sig derivatan av eˣ från derivatan av aˣ?",
    "recall": "(eˣ)'=eˣ, medan (aˣ)'=aˣ ln a. För ln x gäller 1/x; kontrollera definitionsmängden x>0."
  },
  "ma5/kapitel-2/bevis/induktion/exempel": {
    "previous": "Matematisk induktion",
    "question": "Hur visar du med induktion att ett påstående gäller för alla n i ett angivet heltalsintervall?",
    "recall": "Kontrollera basfallet, anta påståendet för n=k och använd antagandet för att härleda fallet n=k+1."
  },
  "ma5/kapitel-3/repetition": {
    "previous": "Fler exempel med lösningar",
    "question": "Hur kan en derivata och en integral kopplas ihop i en kontroll av en lösning?",
    "recall": "Derivera en föreslagen primitiv funktion för att kontrollera integranden. Vid bestämd integral använder du F(b)−F(a)."
  },
  "ma5/kapitel-3/implicit-derivering": {
    "previous": "Repetition av derivator",
    "question": "Om x och y uppfyller ett samband, hur deriverar du termer med y med avseende på x?",
    "recall": "Använd kedjeregeln: d(y²)/dx=2y·dy/dx. Samla alla termer med y′ och lös ut derivatan."
  },
  "ma5/kapitel-3/partiell-integration": {
    "previous": "Implicit derivering",
    "question": "Vilka faktorer väljer du som u och dv vid partiell integration?",
    "recall": "Utgå från ∫u dv=uv−∫v du. Välj u så att du blir enklare och bestäm v genom att integrera dv."
  },
  "ma5/kapitel-3/substitution": {
    "previous": "Partiell integration",
    "question": "När är substitution ett lämpligt val för en integral?",
    "recall": "Leta efter en inre funktion och dess derivata som faktor. Sätt u=g(x), skriv du=g′(x)dx och byt även integrationsgränser vid bestämd integral."
  },
  "ma5/kapitel-4/primitiva-funktioner": {
    "previous": "Integrering med substitution",
    "question": "Hur kontrollerar du att en funktion är en lösning till differentialekvationen?",
    "recall": "Derivera det föreslagna sambandet och jämför med differentialekvationen. Använd startvillkoret för att bestämma konstanten."
  },
  "ma5/kapitel-4/verifiering": {
    "previous": "Differentialekvationer och primitiva funktioner",
    "question": "Vilka två kontroller behövs för att verifiera en lösning?",
    "recall": "Sätt in funktionen och dess derivator i differentialekvationen. Kontrollera separat att begynnelsevillkoren uppfylls."
  },
  "ma5/kapitel-4/homogena-forsta-ordningen": {
    "previous": "Verifiering av en lösning",
    "question": "Vad kännetecknar en homogen differentialekvation av första ordningen och hur börjar du lösa den?",
    "recall": "Skriv ekvationen på separerad form om det går, samla y-termer på ena sidan och x-termer på den andra och integrera båda leden."
  },
  "ma5/kapitel-4/inhomogena-forsta-ordningen": {
    "previous": "Homogena differentialekvationer – första ordningen",
    "question": "Hur ändras lösningsmetoden när ekvationen har en inhomogen term?",
    "recall": "Lös först den homogena ekvationen och hitta sedan en partikulärlösning som passar högerledet. Addera lösningarna och använd villkoren."
  },
  "ma5/kapitel-4/homogena-andra-ordningen": {
    "previous": "Inhomogena differentialekvationer – första ordningen",
    "question": "Hur kan den karakteristiska ekvationen ge lösningar till en homogen differentialekvation med konstanta koefficienter?",
    "recall": "Pröva y=e^{rx}; då fås en andragradsekvation för r. Använd rötternas typ för att skriva den allmänna lösningen."
  },
  "ma5/kapitel-4/inhomogena-andra-ordningen": {
    "previous": "Andra ordningens differentialekvation",
    "question": "Vilka delar ingår i en lösning till en inhomogen andragradsekvation?",
    "recall": "Skriv y=y_h+y_p. Bestäm först den homogena lösningen, hitta sedan en partikulärlösning och använd begynnelsevillkoren."
  },
  "fy2/kapitel-4/rontgen": {
    "previous": "Comptoneffekt, parbildning och annihilation",
    "question": "Vad avgör energin hos en röntgenfoton och hur kan den växelverka med materia?",
    "recall": "Fotonens energi är E=hf=hc/λ. Vid växelverkan kan energi överföras till elektroner; bevara energi och rörelsemängd när du väljer modell."
  },
  "fy2/kapitel-4/partiklars-vagegenskaper": {
    "previous": "Röntgenstrålning",
    "question": "Hur kan en partikel med rörelsemängd p beskrivas med en våglängd?",
    "recall": "de Broglies samband är λ=h/p. Skilj partikelns rörelsemängd från fotonens energi och ange SI-enheter."
  },
  "fy2/kapitel-4/atomens-elektronstruktur": {
    "previous": "Partiklars vågegenskaper och de Broglie",
    "question": "Varför ger en elektron i en atom bara vissa tillåtna energier?",
    "recall": "Bundna elektronvågor måste uppfylla randvillkor. Energinivåerna är diskreta; en övergång ger eller tar upp en foton med ΔE=hf."
  },
  "fy2/kapitel-4/kvanttal-pauliprincipen": {
    "previous": "Atomens elektronstruktur och spektrum",
    "question": "Vilken information ger de fyra kvanttalen om en elektron?",
    "recall": "n anger skal, l underskal, m_l orbitalens riktning och m_s spinn. Pauli förbjuder två elektroner i samma atom att ha identiska fyra kvanttal."
  },
  "fy2/kapitel-5/grupparbete": {
    "previous": "Kvanttal och Pauliprincipen",
    "question": "Hur kan du avgränsa en undersökningsfråga så att gruppen kan pröva den med fysikens begrepp?",
    "recall": "Formulera en fråga, välj modell och källor, skriv vad som ska mätas eller jämföras och planera hur slutsatsen ska stödjas av belägg."
  }
};

  function ensureStyles() {
    if (document.getElementById('lesson-start-bridge-style')) return;
    const script = document.querySelector('script[data-start-bridge-vt]') ||
      [...document.scripts].find(candidate => {
        try { return new URL(candidate.src, location.href).pathname.endsWith('/gemensamt/start-brygga-vt.js'); }
        catch { return false; }
      });
    if (!script?.src) return;
    const link = document.createElement('link');
    link.id = 'lesson-start-bridge-style';
    link.rel = 'stylesheet';
    link.href = new URL('start-brygga-vt.css', script.src).href;
    document.head.append(link);
  }
  function routeKey() {
    const parts = location.pathname.split('/').filter(Boolean);
    const start = parts.findIndex(part => ['mato1c', 'ma4', 'fy1', 'fy2', 'ma5'].includes(part));
    if (start < 0) return '';
    return parts.slice(start).filter(part => part !== 'index.html').join('/');
  }
  function install() {
    ensureStyles();
    const item = lessons[routeKey()];
    const slide = document.querySelector('.slide.active') || document.querySelector('.slide') || document.querySelector('#stage .slide');
    // Keep an original start question intact instead of creating a second one.
    if (!item || document.querySelector('.lesson-start-bridge') || slide?.querySelector('[data-start-question]')) return true;
    if (!slide) return false;
    const heading = slide.querySelector('h1,h2');
    if (!heading) return false;

    const card = document.createElement('aside');
    card.className = 'lesson-start-bridge';
    card.dataset.startQuestion = '';
    card.setAttribute('aria-label', 'Startfråga med återblick till föregående lektion');

    const eyebrow = document.createElement('p');
    eyebrow.className = 'lesson-start-bridge-label';
    eyebrow.textContent = 'Startfråga · tänk först';
    const prompt = document.createElement('p');
    prompt.className = 'lesson-start-bridge-question';
    const firstSlide = heading.closest('.slide') || document.querySelector('.slide.active') || document.querySelector('.slide:not([hidden])') || slide;
    const hasExistingQuestion = Array.from(firstSlide.querySelectorAll('p,.task,[data-question]'))
      .some(node => node.textContent.includes('?') && !node.closest('details,[hidden]') && getComputedStyle(node).display !== 'none');
    prompt.textContent = hasExistingQuestion
      ? 'Tänk tillbaka på ' + item.previous + '. Vilket samband där kan hjälpa dig med öppningsfrågan?'
      : item.question;

    const details = document.createElement('details');
    details.className = 'lesson-start-bridge-recall';
    const summary = document.createElement('summary');
    summary.textContent = 'Visa återblicken från ' + item.previous;
    const recall = document.createElement('p');
    recall.dataset.startRecall = '';
    recall.textContent = item.recall;
    details.append(summary, recall);
    card.append(eyebrow, prompt, details);
    heading.insertAdjacentElement('afterend', card);
    return true;
  }
  const installWhenReady = () => {
    if (install()) return;
    const observer = new MutationObserver(() => {
      if (install()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 5000);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installWhenReady, { once: true });
  else installWhenReady();
})();
