# Del 5 – Fy1 kapitel 4: MathML

Lärarbeslut 2026-12-07: gör del 5 medan del 3:s livekontroll körs; gå därefter tillbaka till del 1–4. Baslinje befintliga källgranskade lektioner på main 9ba373f33c0ed2c51ccd14670c87148957def026; ingen ny originalgranskning. Inventering 13/13 JS-filer från #404. Ren typografireparation.

| Lektion | Status |
|---|---|
| Tyngdkraft och normalkraft | Semantiska index, ekvationer, acceleration och bråk i facit och arbetsvy. Kodändrad, QA ej körd. |
| Friktion | Index, bråk, vinkelreglage och dynamisk återkoppling. Kodändrad, QA ej körd. |
| Olika krafter | Resultantens komponenter, rot, arctan-bråk, reglage/feedback. Kodändrad, QA ej körd. |
| Newtons första lag | Pythagoras, givna värden, tyngdkraft, komposanter och sammanfattning. Kodändrad. |
| Newtons andra lag | Native MathML i resultatmodellens resultant och accelerationskedja; givna värden och arbetsvy. Kodändrad. |
| Newtons tredje lag | Massreglage, accelerationsfeedback och sensorvärden. Kodändrad. |
| Vagn och vikt | Systemets massindex, fulla accelerationskedjan, mätvärden, tabell, dynamisk lutning. Kodändrad. |
| PhET | Kraftlagen, accelerationsbråk, tabell och friktionsmodellens meddelanden. Kodändrad. |
| Extra övning kraftkapitlet | Resultant, systemmassa, acceleration och snörkraft, dynamiska värden. Kodändrad. |
| Hookes lag och gravitationslagen | Formler, exponenter, bråk, dynamiska fjädervärden, avstånd och gravitationskvot. Korrigerad grafetikett Δl (cm) i stället för t (s) efter del 4:s gemensamma grafändring. Kodändrad. |
| Lutande plan | Komposanter, trigonometriska bråk, friktionstal, fulla lösningskedjor och modellfeedback. Kodändrad. |
| Extra övning Newtons lagar | Kraftlagen, tyngdkraft, rörelsesamband, area och dynamisk återkoppling. Kodändrad. |
| Kraftmoment och tyngdpunkt | Momentarm, momentberäkning, jämvikt, fulla bråkled och dynamiska modellvärden. Kodändrad. |

Befintliga matematiska värden, lösningssteg och metoder bevarade. Utökad QA i lesson-visa-fysik.cjs för renderade semantiska noder, tänketid och layout i fyra visningsbredder, skärmdumpar med öppnade steg. 13/13 lektioner kodbearbetade i första rättningspasset. Återstående SVG, inline, reglage, tabeller, lärarstöd, visuell kontroll och faktisk publicering återstår; inga lektioner slutgodkända.

## Första riktade QA-körningen

PR #449, commit `2cd1d7ba8af20e8b00019de041c1542546c1d1c0`, Actions [47797577350](https://github.com/jacobflinder/Lektioner/actions/runs/47797577350): 12 av 13 individuella lektionsjobb samt gemensam figur-QA godkända. Lutande plan underkändes på horisontell klippning i sista uträkningen på mobil. Samma uttryck, tecken, värden och svar har därför delats i tre MathML-rader. Omtest, bildkontroll och återstående typografiinventering krävs innan publicering.
