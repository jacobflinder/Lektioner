# Luna · Fy1 vecka 2–8 · pågående slutgranskning

**STOPP för publicering tills hela webbläsarmatrisen och den manuella bildgranskningen är verifierade.** Detta är ett arbetsprotokoll. Inga 64-punktsattester eller publicerade revisioner påstås.

Utgångspunkt är PR #662 och Astras, Sols och standardens länkade protokoll. Kursens didaktiska grund 2.5 och tidigare dokumenterad originalkontroll har använts. Originalfilmer och bok har inte kontrollerats på nytt. SI-systemet och Densitet har lämnats pedagogiskt oförändrade.

## Oberoende sakgranskning

- [Kärnreaktioner](../fy1/kapitel-9/karnreaktioner/) — A och Z i reaktionen Al + He → P + n. Deuterium: 2,015941 − 2,01355342 = 0,00238758 u; cirka 2,22 MeV. Rättat enhetsledet på bild 9.
- [Aktivitet och halveringstid](../fy1/kapitel-9/aktivitet-och-halveringstid/) — 2 400 kärnor efter 18 min med 6 min halveringstid ger väntevärdet 300. Aktivitet 80 → 20 kBq på två halveringstider om 4 h ger 8 h.
- [Strålning möter materia](../fy1/kapitel-9/stralning-moter-materia/) — 50 Bq anger källans sönderfall per sekund, inte detektorns pulstal. Skärmningen och GM-modellen behandlas separat från källan.
- [Stråldoser](../fy1/kapitel-9/straldoser/) — Kontrollerat D = E/m och exempel 2 J över 2 kg = 1 Gy. Skilj absorberad dos från viktad dos och doshastighet.
- [Fusion och fission](../fy1/kapitel-9/fusion-och-fission/) — Två neutrala deuteriumatomer jämförs med helium-3 och neutron. 4,028204 − 4,024694 = 0,003510 u, cirka 3,27 MeV.
- [Medicinska metoder](../fy1/kapitel-9/medicinska-metoder/) — PET-paret anger en möjlig linje; flera händelser behövs för rekonstruktion. Röntgen, CT, MR och gammakamera skiljs åt.
- [SI-systemet](../fy1/kapitel-2/si-systemet/) — Kontrollerat att 10⁻³ = 0,001 och att 0,10 ms vid 300 Mm/s motsvarar 30 km. Referenslektionen lämnad oförändrad.
- [Densitet](../fy1/kapitel-2/densitet/) — Kontrollerat 1 dm³ = 1 000 cm³ och m = ρV. 81 g / 30 cm³ = 2,7 g/cm³. Referenslektionen lämnad oförändrad.
- [Mätnoggrannhet](../fy1/kapitel-2/matnoggrannhet/) — Kontrollerat intervallet 15,5 ≤ m < 16,5 kg enligt angiven avrundningsregel. Fotbollsmodellens volymgränser cirka 5 428 och 5 669 cm³ ger densitetsgränser cirka 0,074 och 0,082 g/cm³.
- [Storheter och enheter](../fy1/kapitel-2/storheter-och-enheter/) — Kontrollerat 1,2 m / 0,40 s = 3 m/s. Omvänd kvot får enheten s/m. Mätverktyg och upprepning ingår.
- [Hastighet](../fy1/kapitel-3/hastighet/) — Kontrollerat 3 m + 4 m = 7 m väg och 5 m förflyttningens belopp. Omvandling mellan km/h och m/s använder faktorn 3,6.
- [s–t-graf](../fy1/kapitel-3/s-t-graf/) — Kontrollerat 1,0 m förändring under 2 s ger 0,5 m/s. En vågrät linje anger konstant läge, även utanför noll.
- [Acceleration](../fy1/kapitel-3/acceleration/) — Kontrollerat 12 → 4 m/s på 2 s ger −4 m/s². Ett negativt accelerationstecken innebär inte alltid negativ hastighet.
- [v–t- och a–t-grafer](../fy1/kapitel-3/v-t-och-a-t-grafer/) — Kontrollerat 3 m/s under 10 s ger 30 m förflyttning. Areor under tidsaxeln räknas med tecken.
- [Konstant acceleration](../fy1/kapitel-3/konstant-acceleration/) — Kontrollerat s = v₀t + at²/2 och härledningen av v² = v₀² + 2as. Vid uppåt som plus används a = −g.
- [Newtons första lag](../fy1/kapitel-4/newtons-forsta-lag/) — Kontrollerat att noll resultant ger konstant hastighet i ett inertialsystem. Kraftpilarna avser samma kropp.
- [Newtons andra lag](../fy1/kapitel-4/newtons-andra-lag/) — Kontrollerat 350 − 244 = 106 N och 106 N / 130 kg ≈ 0,82 m/s². Systemval föregår kraftsumman.
- [Newtons tredje lag](../fy1/kapitel-4/newtons-tredje-lag/) — Kontrollerat att kraftparet verkar på två olika kroppar. Bokens tyngdkraft och normalkraft verkar däremot på samma kropp.

Vecka 5 innehåller tre frivilliga repetitionsspår, utan ny webblektion för Andra chansen. Full navigering och öppning av ledtråd, kontroll och följdfråga ingår i webbläsarprovet.

## Rättelse och belägg

I Mätnoggrannhet bild 3 och 9 var mindre-än-tecknet i MathML inte XML-kodat. De två tecknen är nu kodade som `&lt;`. Ett nytt källprov kontrollerar att samtliga 1 583 genererade MathML-uttryck är välformade. Källkortens blobbindningar, publiceringsgranskningens källdigest och live-manifestet har uppdaterats.

På 9.4 bild 9 steg 6 har enheten J/eV och mellanresultatet i eV lagts till före MeV. Kontrollräkning ger 3,56·10⁻¹³ J / (1,60218·10⁻¹⁹ J/eV) ≈ 2,22·10⁶ eV = 2,22 MeV. Nio källkort granskades mot den ändrade filen. Källhash, publiceringsgranskning och live-manifest synkroniserades. Ingen ändring av piloternas innehåll.

Lokalt godkända prov omfattar 186 bilder i källjämförelsen, 26 frågekort, 18 lokala frågor, 936 riktade varianter, minnesprov, 205 live-källbindningar samt katalog- och sampubliceringskontroll. Se .github/qa/fy1-v2-v8-source.cjs, .github/qa/fy1-v2-v8-jafla.cjs och jafla/kunskap/PUBLICERING.md. Dessa prov ger delbelägg, inte en fullständig pedagogisk eller visuell attest.

WebKit-prob 53326266031 jämförde programmatisk goto, dokumentomladdning och fragmentnavigering. Goto-kedjan fastnade medan full dokumentnavigering och fragmentnavigering lyckades i det riktade provet. Huvudprovet har ändrats till att öppna veckor genom synliga sammanfattningar efter Back och behåller separat djup länk-kontroll. Hela åttamatrisen måste verifieras på slutrevisionen. Ingen fysikmodell har ändrats för att dölja felet.

## Kontrollmatris

D = delbelägg enligt avsnitten ovan, ännu ingen fullständig attest. E = återstår att kontrollera fullt. B = blockerad av fullständig webbläsar- eller publiceringskontroll. Varje kolumn avser en egen lektion. Gemensamma kodprov ger endast delbelägg för respektive lektion. K20 och J15-23 kräver faktisk inspektion av alla bilder och lägen i åtta konfigurationer.

| Kontroll | Kärnreaktioner | Aktivitet och halveringstid | Strålning möter materia | Stråldoser | Fusion och fission | Medicinska metoder | SI-systemet | Densitet | Mätnoggrannhet | Storheter och enheter | Hastighet | s–t-graf | Acceleration | v–t- och a–t-grafer | Konstant acceleration | Newtons första lag | Newtons andra lag | Newtons tredje lag |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| K01 Aktuella källor och källkarta | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K02 Metodtrohet och stoff | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K03 Oberoende ämneskontroll | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K04 Definitioner, satser, bevis och härledningar | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K05 Lektionsbåge och mål | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K06 Elevaktivitet och kognitiv belastning | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E |
| K07 Återkoppling och facitdöljning | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K08 Fullständiga lösningskedjor | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K09 Matematiktypografi och notation | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K10 Bokarbete, läxa och veckorytm | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K11 Originalets aktiviteter och praktisk undervisning | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K12 Visuellt behov även där figur saknas | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E |
| K13 Figurernas ämnesgeometri | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E |
| K14 Samband mellan figur och matematik | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E |
| K15 Successiv uppbyggnad | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E |
| K16 Dynamisk och direkt respons | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K17 Lärarstyrd animation | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E |
| K18 Pedagogiskt fokusläge | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E |
| K19 Visuell läsbarhet i undervisningsstorlek | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E | E |
| K20 Visningslägen och faktisk bildinspektion | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B |
| K21 Teknisk funktion och tillgänglighet | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K22 Före/efter och innehållsbevarande | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K23 Jafla och sampublicering | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K24 Fellogg, rättelse och STOPP | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| K25 Regression och publicering | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B |
| K26 Slutrapport och status | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B |
| J15-01 Källkarta per bild | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-02 Metodtrohet | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-03 Elevspråk och varför | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-04 Stödvägar | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-05 Egna matematiska svar | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-06 Inmatning och läsbarhet | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-07 Exakthet, form, enhet och villkor | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-08 Osäker tolkning | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-09 Vanliga missuppfattningar | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-10 Riktad återkoppling | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-11 Oväntade svar och mellanled | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-12 Hjälp vid rätt led | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-13 Paus och återgång | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-14 Kumulativ lösning | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-15 Facitdöljning | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-16 Visuellt behov | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-17 Geometri och axlar | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-18 Interaktionens syfte | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-19 Variation och svårighet | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-20 Ny självständig uppgift | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-21 Gemensam kod och byggning | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-22 Lokal körning och integritet | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J15-23 Webbläsare och visuell kontroll | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B |
| J15-24 Regression och versionsbundet underlag | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B | B |
| J17-01 En Jafla med flera ingångar | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J17-02 Förklaring, sökning och begrepp | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J17-03 Visuell handledning | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J17-04 Inmatning och notation | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J17-05 Kontroll av svar och mellanled | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J17-06 Dynamisk träning | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J17-07 Gemensam teknik och säkerhet | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J18-01 Elevminne 30 dagar och lägesbyte | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J18-02 Tillåtna uppgifter och separata nycklar | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J18-03 Frivillig relevant återblick efter försök | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J18-04 Insyn, radering och avstängning | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J18-05 Återställning och delad profil | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J18-06 Nekad lagring, flikar och ingen överföring | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |
| J18-07 Kursminne 365 dagar, markering och röd tråd | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D | D |

## Publiceringsbeslut

Ingen merge eller publicering har genomförts. Slutrevisionens testresultat, bildinspektion, rättelser och verifiering av befintliga publika adresser ska dokumenteras innan godkännande. Jacobs egen bedömning sker efter eventuell publicering.
