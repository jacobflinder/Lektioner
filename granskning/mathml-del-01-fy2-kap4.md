# Del 1 – Fy2 kapitel 4: MathML
Status 2026-12-06: påbörjad, arbetsgren qa/mathml-all-courses-22. Ingen publicering. Statisk inventering enligt faktiskt länkade lektioner. Varje feltyp nedan är en startpunkt, inte en uttömmande lista. Öppna alla bilder, svar och reglage i browser-QA. Kontrollera alla tillhörande JS-filer och källkartor.

| Lektion (slug) | Tidigare identifierade fel/kontrollpunkter | Status |
|---|---|---|
| elektromagnetiska-vagor | Enheter, beräkningar delvis utanför MathML, modellvärden | Inventerad |
| interferens-spalt-gitter | Vägskillnad, interferensvillkor, dynamiska värden och index | Inventerad |
| diffraktion | Ordningsnummer och dynamiskt beräknade minimilägen | Inventerad |
| cd-laboration | Vägskillnad, våglängd, destruktiv interferens | Inventerad |
| brytningslagen | Brytningslag, n=c/v, dynamisk modell | Inventerad |
| raknestuga-v7-v8 | Ingen tydlig första träff; kontrollera elevtext och material | Inventerad |
| veckokoll-vagegenskaper | Ingen tydlig första träff; bevara bedömningssekretess | Inventerad |
| andra-chansen-em-vagor | Ingen tydlig första träff; bevara bedömningssekretess | Inventerad |
| temperaturstralning | Planck, Stefan–Boltzmann, Wien, index, enheter och modellvärden | Första rättningsutkast, tester ej körda |
| fotoelektrisk-effekt | Energiekvationer, tröskelfrekvens, utträdesarbete | Inventerad |
| compton-parbildning-annihilation | Fotonenergi, rörelsemängd, massa–energi | Inventerad |
| veckokoll-fotoeffekt | Formler, index, energi; bevara bedömningssekretess | Inventerad |
| rontgen | Energisamband, minsta våglängd, spänning | Inventerad |
| partiklars-vagegenskaper | de Broglie, rörelsemängd | Inventerad |
| atomens-elektronstruktur | Kvanttal, energinivåer och enheter | Inventerad |
| kvanttal-pauliprincipen | Kvanttal, underskal, elektronnotation | Inventerad |

## Första rättningsutkastet: temperaturstrålning
Filer: fy2/kapitel-4/temperaturstralning/index.html, _shared/models.js (enbart temperaturmodellen och dess beskrivning), qa/concept-browser.cjs (enbart temperaturgrenen).
Källkarta för typografireparationen mot befintlig webblektion (inte ett nytt lektionsinnehåll):
- Bild 1 startfråga, 2 mål: bevarade; målets fotonformel får MathML.
- Bild 3 PhET-demo: bevarad länk, frågan om våglängden vid max får index.
- Bild 4 Plancks kvanta: bevarad text, 0 K samt tre separata ekvationer blir native MathML.
- Bild 5 observation: bevarad aktivitet; T sätts som variabel.
- Bild 6 Stefan–Boltzmann: bevarade definitioner, konstant 5,67·10^-8, enheter och båda kvotstegen; riktiga bråk och exponenter.
- Bild 7 Wien: bevarad konstant 2,90·10^-3, båda formlerna och frågor/svar; riktiga index, exponenter och bråk.
- Bild 8 modell: samma Planckprofil, reglage 3000–7000 K, konstant 2,898·10^-3, beräkningsalgoritm och facit efter klick; modellerad graf får tre MathML-etiketter, reglage och svar MathML. Observera att den fasta förlagans 2,90 och modellens 2,898 är oförändrade.
- Bild 9 jämförelse, 10 bokarbete/Socrative, 11 slutkontroll: bevarade; K, symboler och fotonenergi sätts i MathML. Ingen ändring av uppgiftsnummer eller Socrative-kod.

Nytt regressionsutkast: befintlig QA behåller antal bilder, navigation, tänketid, dimensioner, screenshots, övriga fysiktester. För temperaturmodellen kontrolleras 3000, 4500, 6000 och 7000 K (966, 644, 483 och 414 nm), faktiska MathML-noder, grafetiketter, reglage samt råa textnoder. Bekräfta att browser-testet fungerar; det är inte körverifierat än. Kontrollera native MathML med foreignObject visuellt i Chromium och WebKit på alla storlekar. Kontrollera oförändrat innehåll mot original/källkarta innan publicering. Original-PDF/film för temperaturstrålning har inte hämtats i denna typografiomgång; detta hindrar slutgodkännande enligt AGENTS.md.

Nästa steg: öppna PR och kontrollera Actions för exakta commit. Utred eventuella testfel utan att sänka kraven. Hämta original och jämför. Fortsätt med resterande lektioner i tabellen och dokumentera per lektion före/efter, test, källstatus och publiceringsstatus. Gör inte del 1 klar innan alla 16 sidor har verifierats.