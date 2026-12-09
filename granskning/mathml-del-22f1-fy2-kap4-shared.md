# Del 22F1 – Fy2 kapitel 4, gemensam lektionsmotor

Låst baslinje `ff8403f69e060985ce4235e3a6b0e974ee5d889a`. Åtta lektioner, 91 bilder. Ingen ny originalgranskning enligt lärarbeslut. Endast fokusreferenser och opt-in för naturliga pedagogiska block, CSS-klassbaserade lösningar och stabil grafikbehållare. Lektionsmotor, fysikmodell och originalinnehåll oförändrade. Äldre MathML-journal för del 1 gäller; den historiska före/efter-jämförelsen återstår. Arbetsgren, ej publicerad eller godkänd.

- fy2/kapitel-4/temperaturstralning/index.html: 11 bilder; modell temperaturstralning
- fy2/kapitel-4/fotoelektrisk-effekt/index.html: 11 bilder; modell fotoelektrisk-effekt
- fy2/kapitel-4/compton-parbildning-annihilation/index.html: 12 bilder; modell compton-parbildning-annihilation
- fy2/kapitel-4/rontgen/index.html: 11 bilder; modell rontgen
- fy2/kapitel-4/partiklars-vagegenskaper/index.html: 11 bilder; modell partiklars-vagegenskaper
- fy2/kapitel-4/atomens-elektronstruktur/index.html: 11 bilder; modell atomens-elektronstruktur
- fy2/kapitel-4/kvanttal-pauliprincipen/index.html: 12 bilder; modell kvanttal-pauliprincipen
- fy2/kapitel-4/brytningslagen/index.html: 12 bilder; modell brytningslagen

## Omtest efter 48255984684
Fem lektioner PASS i alla miljöer; röntgen har en felaktig msup-aritet i vilomassaenergin (hela parentesen grupperas i mrow, identiska symboler). Safari 390 visade overflow i röntgen och Balmer-exemplets beräkningskedjor. Lokal responsiv typografi på två sidor; inga led eller värden borttagna. Kvanttalstabellen hade 1 px avvikelse i WebKit efter fokus av; fokusadaptern rensar sina egna attribut och inline-variabler vid avstängning. Testet bygger en korrigerad fokusfri baslinje från exakt dokumenterade reparationer för att isolera fokusets effekt; ursprunglig källkod bevarad i Git. Omtest krävs, inklusive kontroll av att mobilformler faktiskt ryms och att historisk MathML-jämförelse slutförs. Ej publicerad.

## Historisk källjämförelse, del 1 → 22F1
Exakta historiska baslinjer: temperaturstrålning `139df2b7e2982b7fcc1583d173bac5db0cb5b394`; brytningslagen, fotoelektrisk effekt och partiklars vågegenskaper `1186672bbdb8df0a661485af6e85ea544114ac0e`; Compton, röntgen, atomstruktur och kvanttal `d0b3e479c05a70a5d57442b0524be3df9682c4ce`. Alla 91 bilder jämförda bildvis på källnivå: identiskt antal, länkmål, bok-/Socrative-hänvisningar och geometriska SVG-delar. Läste de avvikande uttrycken före/efter med rekursiv MathML-läsning av bråk, potenser, index och vektorpilar, samt originalmarkup för Compton-olikheten (f₂ < f₁ ⇒ λ₂ > λ₁). Temperaturens 2,90 respektive 2,898, Stefan–Boltzmanns konstant och båda kvotstegen bevarade; brytningens riktning och hela kedjan; fotoeffektens energi, bromsspänning och lutning; de Broglies kedja; Compton/annihilation/parbildning; röntgens 33 kV, 0,0376 nm och 0,511 MeV; Balmer 1,89 eV, 656 nm; kvanttalens intervall och ±½ bevarade. Tidigare rent typografiska avvikelser: atomnivåernas kolon i stället för multiplikationsliknande skiljepunkt, kvanttalens listkommatecken i stället för snedstreck/och; röntgenetikettens skiljetecken/layout. Ny aritetsreparation grupperar hela c-parentesen före kvadrering. Modellernas beräkningsrader och alla åtta min/max/default-värden jämförda mot historisk baslinje; identiska. Historisk renderad jämförelse och slutlig visuell kontroll kvarstår, inte ett nytt original-PDF-godkännande.

## Omtest och tabell
48269487390 Chromium 4/4 PASS; WebKit passerar nu tidigare röntgen- och Balmerproblem, men en cirka 1 px skillnad i den kollapsade kvanttalstabellens höjd återstår. Avgränsad layoutreparation endast i kvanttal: separata nederkanter, border-spacing 0, samma innehåll och cellpadding. Exakt källledger och strikt renderad geometrijämförelse behålls. Äldre koncepttest identifierar specifikt lektionsstilmallen i stället för att anta att den är den enda. Ny QA och inspektion krävs. Ej publicerad.

## Slutstatus för denna fokus-/typografirättning
[#482](https://github.com/jacobflinder/Lektioner/pull/482) merge `46f86542066bf8d86ac9c78d1a92e4746a716d9c`. [Matris 48270519086](https://github.com/jacobflinder/Lektioner/actions/runs/48270519086) 8/8, 91 bilder per miljö = 728 bildkonfigurationer. [Live 48272246690](https://github.com/jacobflinder/Lektioner/actions/runs/48272246690) 8/8 inklusive byteidentiska 13 elev-/beroendefiler. Artefakt 16267995924: visuellt granskade montage av alla åtta lektioner, alla bilder och öppnade svar vid WebKit 390. Fullstorlek röntgen 9, Balmer 7, kvanttal 5, även nedtonat. Inga rånotationer i resultatfilen. Historisk innehållsjämförelse på källnivå och algoritmer/reglage bevarade; inte full historisk renderjämförelse. Fysisk Spotlight 2 ej testad. Avgränsad rättning publicerad/liveverifierad.
