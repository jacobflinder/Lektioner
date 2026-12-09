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
