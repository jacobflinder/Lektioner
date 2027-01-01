# Jafla 1.8 · fastställd standard för hela paketet

Gäller samtliga fem kurser enligt [lektionsstandarden](../../granskning/lektionsstandard-1.8.md). **Jafla** omfattar [grundkraven](kravspecifikation.md), [J15-01–24](JAFLA-1.5-KRAVSPECIFIKATION.md), [J17-01–07](JAFLA-1.7.md) och J18-01–07 nedan. 1.8 styr vid äldre motstridiga minnesbeslut. Återanvänd gemensam teknik. Skriv och verifiera innehållet för varje lektion.

## Vad ska följa med till nästa lektion?

1. **En Jafla.** En panel, en aktiv uppgift. Ange bild, fråga, objekt och synligt steg. Översikten gäller bilden. ”Hjälp mig här” besvarar den exakta frågan. ”Förklara figuren” börjar i markerat objekt med aktuella värden. Vid bildbyte försvinner gammal pekning. Vid tillfällig hjälp bevaras utkast och fokus återgår vid stängning.
2. **Förklara varför.** Ge en kort ingång, visa det avgörande mellanledet och knyt tillbaka till frågan. Låt eleven styra takten. Efter ”Jag fattar inte” erbjuds nästa stödnivå med ny representation eller en förkunskap. Håll tidigare led synliga. Behåll sammanfattning, exempel, självtest och utmaning utan att visa alla val direkt.
3. **Begrepp och frågor.** Skriv elevfrågor med vardagsord, symboler och omskrivningar. Länka begreppslistan till rätt detalj. Vid flera möjliga träffar får eleven välja. Vid oklar träff be om precisering. Visa aldrig skyddad lösning i förväg.
4. **Visa och peka.** Använd originalavataren med den befintliga animerade armen precis intill det som tillkom, även text, enhet eller svar. Följ figurens aktuella steg. Kontrollera efter rullning, radbrytning och storleksbyte. Reservera plats, täck aldrig innehållet. Variera positiva miner, ge lugnt stöd vid fel och stilla markering vid reducerad rörelse.
5. **Matematikinmatning.** Behåll skript, tangentbord och förhandsvisning. Använd semantisk MathML även i ledtrådar, lösningar och återkoppling. Matematiska bråk får mfrac, storhetssymboler kursiv stil och enheter upprätt stil med mellanrum efter talet. Skriv sammansatta enheter som g/cm³. Prova decimalkomma, parenteser, rötter, potenser, tecken och likvärdiga uttryck. Visa enhetsval bara när uppgiften kräver det.
6. **Dynamisk träning.** Variera värden och svårighet inom samma metod. Kontrollera villkor, talvärde, exakt form, avrundning och enhet separat. Vid känt felsvar ge en möjlig förklaring utan att tillskriva eleven en tanke. Vid okänt fel undersök ett mellanled i taget. Otydlig inmatning kräver förtydligande. Låt eleven återgå till sitt svar och därefter pröva ett nytt fall själv.

**Provfall för återkoppling.** Eleven svarar 100 på frågan om tio upphöjt till tre. Visa två faktorer och fråga ”Hur många tior har du multiplicerat hittills? Hur många ska det vara?” Låt eleven lägga till tredje faktorn. Kontrollera att inga enheter visas, även efter en volymuppgift. På en fråga om massa ska motsvarande stöd börja med massan per volymenhet och multiplicera med volymen. Division av massa med volym ger densitet.

## Referenser för Sol

Använd [Fy1:s lokala stöd](../../fy1/kapitel-2/kursstart-jafla.js), [uppgifter](../../fy1/kapitel-2/jafla17-fy-tasks.js), [exakta värden](jafla17-exact-local.js) och [minnesmodulen](jafla18-memory.js) för att se hur delarna samverkar. Kontrollera lektionsidentitet, kursnyckel, avsnittskoder, målobjekt och frågekopplingar. Kopiera aldrig pilotens identiteter eller elevsvar. Följ [publiceringsflödet](../kunskap/PUBLICERING.md) för kunskapskort. Piloternas [testkörningar](../../.github/workflows/jafla17-pilots.yml) visar testmetoden. Varje ny sida måste själv omfattas av testerna.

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

På från början i klassrumsläge. Varje kurs har ett eget lokalt kursminne i webbläsarprofilen, med separata nycklar från elevminnet. Endast en vitlistad kod för det avsnitt vars förklaring visats, markör 0 (öppnad förklaring) eller 1 (läraren har aktivt markerat avsnittet som genomgånget) och dag sparas. Det är en historik över öppnat stöd och lärarens uttryckliga markeringar, **inte** en bedömning av vilka elever som förstått. Ingen registrering av deltagare, frågor, svar, fel, resultat eller enskilda elever. Insyn, radering och avstängning är separata från elevminnet. Kursminnet har 365 dagars gallring vid läsning så att kursminnet kan binda ihop ett helt läsår. Läraren kan rensa vid kurs- eller gruppbyte. Elevens förklaringsminne sparas 30 dagar, medan uppgiftsstatus försvinner vid omladdning. Återblickar är korta, frivilliga och kopplade till det aktuella momentet. Knyt exempelvis SI:s volymenheter till densitet och tidigare triangelkonstruktioner till exakta värden. Visa bara relevanta kopplingar till faktiskt öppnade eller markerade moment. En ny öppning får inte sänka en lärarmarkering. Separera grupper med olika profiler eller rensa vid gruppbyte.

## Förklaring och undervisning

Knyt Hjälp mig här till den aktuella frågan. Förklara figuren utifrån dess objekt. Visa konkreta mellanled, varför de gäller och en ny kontrollfråga. Placera originalavataren vid det nya ledet, med riktad arm eller markering. Vid reducerad rörelse visas en stilla markering. Använd varierade positiva miner vid framsteg. Matematik skrivs med MathML, enheter upprätt och matematiska bråk med bråkstreck.

Behåll egna matematiska svar, kontrollerad tolkning, dynamiska uppgifter, felanalys och ny självständig uppgift efter stöd. Svar och figurer ska följa lektionens metod. Under genomgång används Jafla gemensamt på lärarens skärm. Individuell återblick och övning hör till repetition.

## Granskning per lektion

Följ K01–K26, J15-01–24, J17-01–07 och J18-01–07. Prova ämnesriktighet, verkliga elevfrågor, felvägar, tangentbord, steg, pekmål och återställning i Chromium och WebKit vid 390, 768, 1280 och 1920 px. Redovisa faktisk bildinspektion, källbegränsningar och publicerad revision separat. Ingen AI-attest eller generell utrullning följer automatiskt av pilotprov.
