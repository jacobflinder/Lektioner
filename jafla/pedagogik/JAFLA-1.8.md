# Jafla 1.8 · pilotstandard

Gäller hela Jaflapaketet för SI-systemet, Densitet och Exakta trigonometriska värden. [1.7](JAFLA-1.7.md), [1.5](JAFLA-1.5-KRAVSPECIFIKATION.md), kurskraven och K01–K26 gäller fortsatt. Lärarbeslutet tillåter ett separat lokalt kursminne i klassrumsläge. Beständigt lokalt elevminne är på enligt Jacobs senaste beslut. Ingen automatisk utrullning till övriga lektioner.

## J18-01–06 · lokala återblickar

| Krav | Utförande |
|---|---|
| J18-01 | I individuellt repetitionsläge finns ett lokalt förklaringsminne som överlever omladdning i 30 dagar. Tillfälliga uppgiftsdata rensas vid omladdning och byte till klassrum. Klassrumsläget använder ett separat lokalt kursminne. |
| J18-02 | Kursminnet lagrar endast vitlistad avsnittskod, stegmarkör och dag. Inga namn, konton, råa elevsvar eller fria frågor. Elevens öppnade förklaringar sparas med samma minimala struktur, separat från klassrumskoden. Uppgiftsdata och felsvar finns bara i arbetsminnet. |
| J18-03 | Efter eget försök kan eleven frivilligt öppna en relevant återblick. Återkoppla till rätt förklaring med figur och MathML. Två självständiga förstaförsök i följd kan minska stödet under arbetspasset. |
| J18-04 | Visa ämnen i elevminnet och i kursminnet var för sig. Det går att radera ämnen eller stänga av respektive minne. |
| J18-05 | Arbetspassets extra tillstånd finns i minnet och kan nollställas. Använd separat profil eller rensa vid elevbyte. Delad profil delar minne. |
| J18-06 | Ingen minnesserver eller överföring av elevsvar. Validera lagring, hantera nekad lagring och synkronisera radering mellan flikar. Kontrollera återstart och klassrumsväxling. |

Lagringen är lokal i webbläsaren men kan läsas av andra skript på samma origin. Webbplatsdata kan raderas av webbläsaren. Huvudmannen behöver bedöma ändamål, rättslig grund, åtkomst, lagringstid och eventuellt behov av konsekvensbedömning före bredare elevdrift. Teknisk lokal lagring utgör ingen GDPR-attest.

## J18-07 · Kursminne i klassrum (Jacobs beslut 2027-01-01)

På från början i klassrumsläge. Fy1 och Ma3c har var sitt lokalt kursminne i webbläsarprofilen, med separata nycklar från elevminnet. Endast en vitlistad kod för det avsnitt vars förklaring visats, markör 0 (öppnad förklaring) eller 1 (läraren har aktivt markerat avsnittet som genomgånget) och dag sparas. Det är en historik över öppnat stöd och lärarens uttryckliga markeringar, **inte** en bedömning av vilka elever som förstått. Ingen registrering av deltagare, frågor, svar, fel, resultat eller enskilda elever. Insyn, radering och avstängning är separata från elevminnet. Kursminnet har 365 dagars gallring vid läsning så att kursminnet kan binda ihop ett helt läsår (arbetsval för pilot). Läraren kan rensa vid kurs- eller gruppbyte. Elevens förklaringsminne sparas 30 dagar, medan uppgiftsstatus försvinner vid omladdning. Återblickar är korta, frivilliga och kopplade till det aktuella momentet. Knyt exempelvis SI:s volymenheter till densitet och tidigare triangelkonstruktioner till exakta värden. Endast de tre pilotlektionerna registrerar kursavsnitt i denna revision; inte hela kurskatalogen ännu.

## Förklaring och undervisning

Knyt Hjälp mig här till den aktuella frågan. Förklara figuren utifrån dess objekt. Visa konkreta mellanled, varför de gäller och en ny kontrollfråga. Placera originalavataren vid det nya ledet, med riktad arm eller markering. Vid reducerad rörelse visas en stilla markering. Använd varierade positiva miner vid framsteg. Matematik skrivs med MathML, enheter upprätt och matematiska bråk med bråkstreck.

Behåll egna matematiska svar, kontrollerad tolkning, dynamiska uppgifter, felanalys och ny självständig uppgift efter stöd. Svar och figurer ska följa lektionens metod. Under genomgång används Jafla gemensamt på lärarens skärm. Individuell återblick och övning hör till repetition.

## Granskning före utökning

Följ K01–K26, J15-01–24, J17-01–07 och J18-01–06. Prova ämnesriktighet, verkliga elevfrågor, felvägar, tangentbord, steg, pekmål och återställning i Chromium och WebKit vid 390, 768, 1280 och 1920 px. Redovisa faktisk bildinspektion, källbegränsningar och publicerad revision separat. Ingen AI-attest eller generell utrullning följer automatiskt av pilotprov.
