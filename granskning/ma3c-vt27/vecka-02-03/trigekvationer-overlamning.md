# Trigonometriska ekvationer VT27

SLUTGRANSKAD – se verifierat publiceringsbevis nedan.

Tisdag 19 januari 2027. Arbetsgren `draft/ma3c-trigekvationer-vt27`. Bas motsvarar main `8492e8588426484863ea65fe886d8a38429b87cf`. Grundinstruktionen, lektionsuppdrag 4, AGENTS, K01–K26, figurkraven, Jaflakraven och tidigare överlämningar har lästs. Bok och originalfilm saknas lokalt. Befintlig tidigare granskad webblektion används enligt reservregeln. Inga nya bok-, original-, elev-, projektor- eller AI-attester. Planeringens datum behålls. Enhetscirkelns tidigare tidsförslag har inte genomförts.

## Bildkarta

A avser svaga förkunskaper, B klassgenomgång, C fördjupning och D självstudier.

| Bild | Innehåll och visuellt behov | Stöd för A–D |
|---|---|---|
| 1 | Samma återblick på sinus 0,4 och tre mål | A/D återkallar höjd, B förutsäger spegling, C motiverar två punkter |
| 2 | Nytt koordinatval före spegling. Samma x/y-konventioner. Direkt bevis. Befintlig jämförelse i utfällbart stöd | A väljer koordinat, B jämför axlar, C läser bevis, D kan byta ekvationstyp |
| 3 | Befintlig metod presenteras före exemplen | A/D har ordningen kvar, B/C motiverar varje steg |
| 4 | Samma sinus 0,35. Samordnad figur och kumulativa ursprungliga räkneled | A följer ett steg, B styr, C förklarar axeln, D går tillbaka/reset |
| 5 | Samma sinus 0,55. Eget skrivet försök före steg | A får därefter stöd, B arbetar själv, C/D motiverar och jämför |
| 6 | Samma cosinus −0,6. Positiv och negativ arccos-vinkel följd av +360° bevaras | A ser x-linjen, B följer spegling, C förklarar negativ vinkel, D repeterar |
| 7 | Val mellan fyra punkter. Referensvinkel, x, y, cosinus, sinus i steg. Samtliga sex ursprungliga samband finns efteråt. Bevis | A undviker sex samtidiga samband, B följer koordinater, C härleder, D återställer |
| 8 | Samma sinus 150°, cosinus 300° och sinus 300°. Referenspunkt, målpunkt och eget teckenval | A/D kopplar till trianglar, B motiverar tecken, C förklarar exaktvärdet |
| 9 | Samma uppgift sinus 0,5 och 400°–900°, algebra och tabell. Ny tallinje, n-reglage, båda serierna, nedtonade kandidater och bevis för fullständighet | A kan läsa av intervall, B förutsäger nästa kandidat, C konstruerar fyra lösningar, D jämför tabell/cirkel |
| 10 | Befintlig frivillig rörlig cirkel. Vinkelreglage kompletterar knapparna i samma verktyg | Kontroll utan ny lösningsmetod |
| 11 | Samma mål, nivåer och läxa. Ny individuell fråga om varför inga fler lösningar finns | Alla skriver först egna svar, C/D motiverar fullständighet |

## Jafla och ansträngning

Elva lektionsspecifika begrepp besvarar samtliga efterfrågade varför-frågor, med alias och kontrollfrågor. Intervallet får tallinje och speglingar får cirkel. Nya figurer använder uppgiftens värden. Befintlig svarsmotor, övningsbank och bildkopplingar bevaras.

Sju befintliga avatarbilder används i lyssnande, förklaring, ledtråd och uppmuntran. Glada miner, öppen hand och näven upp uppmuntrar försök, frågor och uthållighet. Matematiska resultat återkopplas sakligt. Uppmuntran är inte villkorad av rätt svar. Ingen automatisk loop eller ny bildgenerering. Ändringen är avgränsad till trig-grenen i de gemensamma vecka-3-filerna.

## Metod, källkort och före/efter

Ordningen arcus → spegling → hela varv → intervallkontroll behålls. Samtliga ursprungliga MathML-uttryck och exempel finns kvar. `check-source.cjs` jämför lektions-HTML med basen efter att exakt de två dokumenterade scriptreferenserna avlägsnats. För innehållsändringen finns en separat lokal JS-fil. Fyra befintliga kunskapskort är omgranskade och versionsbundna utan AI-godkännande. Gemensam fellogg innehåller MA3C-VT27-TRIG-001/002.

Boksidor 228–230 och nivåerna 4218–4223, 4224–4227, 4228 följer uppdraget. Minst två hela nivåer inklusive deluppgifter och läxregeln är kvar. Innehållet i bokuppgifterna kan inte nyattesteras utan boken.

## Kontroller och nästa steg

Se trigekvationer-testprotokoll.md. Separat oberoende slutgranskning återstår. Granska särskilt samtliga nyöppnade tillstånd, fokus, etiketters undervisningsstorlek och Jaflas sökvägar. Läs av CI på exakt PR-revision. Ingen merge och ingen publicering är beställd i detta uppdrag.

## Överföring till GitHub

[Utkast-PR 625](https://github.com/jacobflinder/Lektioner/pull/625), arbetsgren draft/ma3c-trigekvationer-vt27. Automatisk godkännandegranskning stoppade först uppladdningen av hela den befintliga gemensamma felloggen. Jacob godkände därefter uttryckligen lektion fyras ändringar av granskning/FELLOGG.md och jafla/kunskap/{knowledge,publication-reviews}.json med övrigt innehåll bevarat. Dessa ingår nu i samma ändringspaket. Lokal källsynk passerade utan nya AI-godkännanden. Läs av CI på den senaste kompletta PR-revisionen. Ingen merge eller publicering.

De åtta äldre begreppens namn och alias bevaras. Arcusoperation slås ihop med Arcus, med samtliga äldre alias kvar. Totalt 18 unika begrepp ger både befintligt stöd och de elva nya frågeområdena. Sammanslagen lista samt intervall- och cosinusfigurer provade i Chromium och WebKit.

## Slutgranskning 2026-12-26

Koordinatövningen samordnades med frågans cosinus −0,6. Vid byte till sinus visas 0,35. Jaflas figurer följer vald uppgift och referensvinkel, inklusive rätt speglingsaxel. Se MA3C-VT27-TRIG-003 och testprotokollet. Renderade översikter granskades för samtliga bilder på mobil, dator och projektorbredd. Riktad matris passerade Chromium/WebKit vid 320, 390, 768, 1280 och 1920 px. Fysisk projektor och elevprövning har inte genomförts.

## Publiceringsbevis 2026-12-26

[PR 625](https://github.com/jacobflinder/Lektioner/pull/625) är sammanslagen. Slutlig huvudrevision för båda lektionerna är `0dc88c2b08266a36c195627fd00de28a1eee2965`. [Webblektionen](https://jacobflinder.github.io/Lektioner/mato1c/kapitel-4/trigonometriska-ekvationer/) svarade över HTTPS. HTML, vidareutvecklingsfil och Jaflas app/panel matchade granskad revision byte för byte. Navigation och Jaflas begreppslista provades i Chromium och WebKit. Koordinatvalet provades. PR-kontrollerna passerade 10 av 10. [Jafla publication sync](https://github.com/jacobflinder/Lektioner/actions/runs/51986037126) och [kontroll av publicerade Ma3c-sidor](https://github.com/jacobflinder/Lektioner/actions/runs/51986037194) passerade på huvudrevisionen. Ingen ny bok-, original-, elev-, projektor- eller AI-attest.
