# Jafla 1.7 · hela paketet

> För aktuellt arbete gäller [lektionsstandard 1.8](../../granskning/lektionsstandard-1.8.md) och [den gemensamma arbetsmallen](../../granskning/lektionsmall-1.8.md). Använd detaljkraven nedan inom den ramen.

Arbetsversion 31 december 2026. [Grundkraven](kravspecifikation.md), [J15-01–24](JAFLA-1.5-KRAVSPECIFIKATION.md), lokal frågeguide, befintliga ämnesfunktioner och [K01–26](../../granskning/gemensam-checklista.md) följer med. Kraven nedan gäller tillsammans med dem. [Protokollet](../../granskning/jafla-1.7-protokoll.md) definierar hur varje funktion prövas.

## J17-01 · En Jafla med flera ingångar

En panel och en aktiv uppgift per lektionsvy. Varje hjälpknapp skickar lektion, bild, objekt, aktuell fråga och synligt steg. ”Hjälp mig här” besvarar den lokala frågan. ”Förklara figuren” börjar i figurens konkreta detaljer. Huvudknappen ger överblick över bilden. Återställ pekning vid byte, bevara elevens utkast vid tillfällig hjälp och återför fokus vid stängning.

## J17-02 · Förklaring, sökning och begrepp

Skriv autentiska elevfrågor och omskrivningar per central idé. Ge ett direkt svar följt av varför, exempel, figur, härledning eller bevis och en kontrollfråga efter behov. Låt eleven visa ett steg i taget, gå tillbaka och spela om. Vid fortsatt svårighet byt representation och backa till en förkunskap. Visa nästa hjälpnivå först när den behövs. Behåll sammanfattning, förkunskaper, enklare och ännu enklare exempel, uppgift, självtest och utmaning.

Sök lokalt i granskade begrepp, symboler, vardagsord och frågor. Ge relevanta förslag, hela listan, förklaring i sammanhang och länk till rätt bild eller detalj. Vid flera möjliga betydelser låt eleven välja. Vid svag träff be om precisering eller säg att stöd saknas. Öppna skyddade lösningar först på elevens uttryckliga val.

## J17-03 · Visuell handledning

Använd den godkända originalavataren och befintlig animerad arm. Flytta avataren intill det som just tillkom, även text, enhet, svar och mellanled. Peka mot den betydelsebärande delen. Vid figurfråga följ rätt punkt, sida eller axel. Räkna om läget efter rullning, ändrad storlek och matematikens layout. Dölj aldrig innehåll eller kontroller. På små skärmar reserveras plats intill målet. Markera även med form eller text. Använd kort gest, stilla slutläge, flera positiva miner vid framsteg och lugnt stöd vid fel. Reducerad rörelse ger stilla pekning. Ingen automatisk film.

## J17-04 · Inmatning och notation

Gemensamt lokalt skript för tangentbord, symbolknappar, redigering vid markör, markerad text och direkt MathML-förhandsvisning utan facit. Stöd decimalkomma, decimalpunkt, grupperade tusental med vanliga och fasta mellanrum, bråk, parenteser, rötter, potenser, tiopotenser, tecken, kursens symboler, enheter och vid behov flera lösningar. Kontrollera gruppering före normalisering. Oklar syntax får en konkret skrivhjälp utan räknat felförsök. Förhandsvisning och kontroll ska tolka samma struktur.

Använd MathML i genomgång, figurens matematiska etiketter, uppgift, svar, ledtråd och återkoppling. Kursiva storhetssymboler, upprätta enheter med fast avstånd efter talet, svensk decimalvisning, korrekt index och exponent. Skriv sammansatt enhet som g/cm³ på samma rad. Använd mfrac för matematiska kvoter. Bevara värdesiffror när de prövas.

## J17-05 · Kontroll av svar och mellanled

Definiera vad uppgiften frågar efter innan kontroll. Skilj korrekt, rätt värde i annan form, fel avrundning, saknad eller fel enhet, ofullständig lösningsmängd, ogiltigt definitionsvärde, känt felsvar, okänt felsvar och otolkbart. Godta ekvivalenta uttryck när villkoren tillåter det. Testa korrekt svar före felmönster. Om flera fel kan ge samma tal, ställ en särskiljande fråga.

Låt eleven skriva ett mellanled och kontrollera övergången inom momentets tillåtna uttryck och villkor. Visa den första övergång som behöver granskas. Vid osäkerhet övergå till en avgränsad fråga. Påstå aldrig att en fri lösning är verifierad när bara slutsvaret har kontrollerats. Bevara elevens ursprungssvar. Erbjud hjälp, förkunskap, nytt försök och full lösning på begäran.

## J17-06 · Dynamisk träning

Koppla varje relevant räkneidé till ”Träna med eget svar”. För rena begrepp välj en meningsfull förutsägelse eller motivering. Generera reproducerbara varianter med kontrollerade värden, rimliga enheter, synkron figur, härlett facit, vanliga felsvar och utpekade mellanled. ”Ny uppgift” ska ändra den faktiska uppgiften. Håll färdigheten stabil vid omträning. Variera sammanhang, sökt storhet och resonemang när målet medger det.

Första felet ger en fråga eller ledtråd. Upprepat fel leder till ett relevant mellanled i taget och vid behov konkret förkunskap. Efter hjälp erbjuds ny likvärdig uppgift utan stöd. Rätt med hjälp skiljs från självständigt rätt. Två självständiga förstaförsök i följd kan ge en svårare variant. Eleven får själv välja stöd eller utmaning. Bedöm aldrig förmåga utifrån ett enskilt svar.

## J17-07 · Gemensam teknik och säkerhet

En versionsstyrd källa för gemensamma funktioner och lokala ämnesmoduler för innehåll, mål, frågor, generatorer, figurer och felmönster. Genererade kopior ska kunna återskapas och jämföras automatiskt. Ingen extern kodladdning för Jafla, generativ AI, betal-API, elevinloggning, beständig elevhistorik eller överföring av elevsvar. Använd begränsad uttryckstolkning utan exekvering av elevkod. Bevara befintliga skydd, fokusläge, tangentbordsstyrning och kunskapssynk. Jafla 2.0 är en separat utveckling.
