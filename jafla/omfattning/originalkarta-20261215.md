# Originalstyrd delkarta 2026-12-15
Direkt kontrollerade original i lärarens tidigare uppladdningar (inte exporterade till elevwebben). Här dokumenteras härledda funktionskrav, inte originalbilder, bokexempel eller skyddade bedömningsuppgifter. Inget råmaterial görs åtkomligt för modellen. Webb-/Git-revision för inventeringen: 4a79d716f62a8b8d366e5917207e6dccb3f1b087. Originalfilerna kunde läsas i projektets filvy men inte materialiseras som råbytesfiler. Deras SHA256 kunde därför inte beräknas; källversionen måste bindas separat före attest. Ej fullständig lektionskarta.

## Ma3c – integralberäkning med primitiv funktion
- Faktiskt öppnat och visuellt läst: **240109 Integralberäkning med primitiv funktion NaTe22.pdf**, s. 1–9 (s. 7–9 tomma); hela **240109 Integralberäkning med primitiv funktion Ma3c 2308.txt**, 167 rader.
- PDF s. 2: fundamentalsatsen först, följt av tidigare areatyp, primitiv funktion och insättning.
- PDF s. 3–4: två kurvor, gemensamt intervall, övre minus undre, parenteser, förenkling, termvis primitiv funktion, klammer, F(b)−F(a), båda insättningar. S. 3 nämner att nedre y-värdet kan ligga under x-axeln. Ingen kopierad bokuppgift.
- Transkriptets förklaring om större minus mindre och två likvärdiga integraluttryck, C tar ut sig. En enstaka omkastning av F(a)/F(b) i transkriptet motbevisas av PDF och följande muntliga förklaring.
- Befintlig källgranskning `mato1c/kapitel-3/integralberakning-med-primitiv-funktion/KALLGRANSKNING.md` läst. Originalmetod bevaras; filmfil och aktuell bok ännu inte direkt öppnade här. Boknummer lämnas oförändrade.
- Utveckling: återanvänd polynomrenderer för validerad area mellan två kurvor, tydligt avgränsad till grad högst två och heltalsgränser. Komplett metodkedja i MathML, ingen split över korsning. Oberoende SymPy-bindning, dialog, faktisk rendering och varierade originalbaserade tester återstår. Registrerade delkrav MA3C-INT-*. Ingen attest.

## Fy1 – aktivitet och halveringstid
- Faktiskt läst: **230911 Aktivitet Na22(1).pdf**, s. 1–2 (s. 1 text, s. 2 bild), samt hela **230911 Aktivitet Fy1 2208.txt**, 403 rader; full film inte återläst i denna del.
- Genomgången skiljer stokastiska enskilda sönderfall från förväntad andel. Tärningsdemo och simulering före grafen. Separata N(t)- och A(t)-grafer med respektive initialvärde, samma halveringstid, halv/fjärdedel/åttondel, A i Bq.
- Matematiskt samband i ordning: generell exponentialfunktion/förändringsfaktor, N=N₀(1/2)^(t/T½), naturlig bas, λ=ln 2/T½, N=N₀ exp(−λt), A=λN, A=A₀ exp(−λt). Källkontrollfilen `fy1/kapitel-9/aktivitet-och-halveringstid/KALLKONTROLL.md` läst, inklusive senare uttryckligt korrigerat Ci-värde (inte återinföra källfel) och separat boktillägg. Ingen Socrative-fråga/facit överförs.
- Utvecklingskrav FY1-DECAY-* registrerade. Allmän exponentialgraf och gemensam fysisk modell, avläsning, enhetskontroll och test mot original återstår.

## Källstatus
Originalfiler hittades i tidigare uppladdningar. Detta är belägg för de specifika delkraven, inte bevis för att alla original i alla kurser redan finns tillgängliga. Befintliga källkartor är användbara historiska belägg men ersätter inte direkt originalgranskning. Inventering av alla 218 adresser utifrån faktiska original, bok och webb fortsätter; ingen automatisk fullständig attest. Ingen begäran om nya original från Jacob innan befintligt bibliotek och tidigare uppladdningar inventerats.

### Teknisk fortsättning: aktivitet
Gemensam exponentiell evaluator och separata N(t)- och A(t)-grafer är implementerade i figurmotorutkastet. Formelordningen följer den återlästa genomgången, med uttrycklig enhetsomräkning till s⁻¹ som tekniskt/didaktiskt tillägg för Bq. Årskonvention anges som indata (365 eller 365,25 dygn), inte ett nytt beslut om lärarens norm. Numerisk kurva beskriver förväntat antal moderkärnor, inte ett exakt antal i en enskild slumpmässig realisering. Validering, dialog och fullständig källgranskning krävs fortfarande. Ma3c-exponentialgrafens generella tekniska stöd har inte jämförts mot Ma3c:s original i denna etapp.
