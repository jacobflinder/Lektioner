# Jafla 2.0 – samlad status och ansvar, 2026-12-15

## Verifierade delrevisioner
| Del | Revision | Teststatus före samordning |
|---|---|---|
| Figurmotor, trigonometriska grafer, breddkrav (#564) | 0678412edc8ae69174a4fb7a1bb3b045e777044b | 10/10 figurjobb, kunskap, synk och lektionsstandard gröna |
| Lokal lärartjänst, elevpreview, dialog (#567) | 1c66aafd83c1444fdff5da5c9f1dc9ac49ebd88a | fyra gröna sviter; endast syntetiska/avgränsade funktioner |
| Kursregister (#568) | d015a639fa5b75937a47484ac808e13ee3986607 | fyra gröna sviter inklusive fem kursutdrag |
| Fullbibliotek och lokal versionskontroll (#569) | 272c436be93c6efc58b5e4bb29f388d8faa83aa8 | två gröna sviter, 1132 kort, 218 adresser, 0 nya attester |

## Samlad testversion
Bas är #569:s aktuella lektionsrättelser och bibliotek; exakt senaste motor, omfattningsregister och server/preview hämtade från respektive gren, med deras Git-historik som föräldrar. Root AGENTS bevarar både framtida kursregister och lärarens bredd-/pilotbeslut. Pedagogik bevarar handledare-icke-examinator och full bredd. Fellogg bevarar huvudversionens och kunskapsarbetets historia plus 18 tekniska poster från servergrenen. Ingen ändring av ordinarie elevlektioner, ingen publicering och ingen elevtrafik. Ny gemensam CI krävs. En grön delgren räknas inte som gemensam verifiering. Inga påhittade lärargodkännanden. Alla 218 adresser × 9 funktionsområden kräver inventering; de 1962 kombinationerna är inte 1962 konstaterade brister utan inventeringsposter.

## Återstående arbete – ansvar
| Område | Ansvar | Återstår |
|---|---|---|
| Kursvis källkartläggning av grafer/figurer/beräkningar/tolkning | utvecklingsarbetet | inventera faktiska representationer och metoder, prioritera generella motorer, testmatris, redovisa källa som saknas |
| Generell graf- och figurhantering, domäner, enheter, algebra, SymPy, Qwen-verktygsrouting | utvecklingsarbetet | bygg, testa, anslut till samma dialog och elevvy, verifiera representativa och svåra fall |
| Bildtolkning | utvecklingsarbetet | verklig graf/figur/handstilsavläsning, bekräftelse, kontroll, säker hantering |
| Kunskapsunderhåll och ny kurs | utvecklingsarbetet | versionssynk, kursregistrering, automatiska ändringsrapporter, lokal uppdatering, testfall |
| Original och bok | Jacob endast när underlag saknas | tillhandahåll faktisk saknad original-PDF/film/bok, metodbeslut vid verklig konflikt. Inte läsa om allt åt utvecklaren |
| Mac | Jacob med lokal Codex | först när samlad revision är stabil: hämta exakt revision, kör lokal testguide, verklig Qwen/oMLX/SymPy, resurser och samtidighet 1/5/10/20/30; ingen elevtrafik |
| Pedagogisk/ämnesmässig attest | Jacob | granska förberedda konkreta exempel, jämförelser och öppna metodfrågor; uttrycklig versionsbunden attest, inte varje kodtest |
| Dataskydd, minderåriga, drift och infrastruktur | Jacob + huvudman/IT | godkänd lösning, säkerhets- och dataskyddsbedömning; ingen direkt elevanslutning till privat Mac |
| Framtida Fy2 och Ma nivå 1/2 | Jacob: undervisningsbeslut och källor; utvecklingsarbetet: teknik | vid faktisk ny undervisningskälla sampublicera kort, krav och test; inte förutsätta att materialet redan finns |

Jacob behöver inte göra lokala installationsåtgärder i detta utvecklingsskede. Han behöver inte specificera varje saknad graf/figur. Nästa återstående tekniska etapp: källinventering, en generell säker uttrycksmodell och graf/figur-API med faktisk verktygsrouting och oberoende kontroll. Förbered konkreta lärarfrågor, inte obegränsad manuell granskning. Se [full funktionsomfattning](omfattning/KRAV.md). Samordning av tidigare grenar innebär inte slutgranskning, full funktionalitet eller godkänd elevdrift.

## Första källinventering
`source-inventory.mjs` går igenom samtliga registrerade undervisningsadresser, deras primära och kompletterande kortkällor och närliggande publika JS-källor. Rapporten innehåller källblobbar, strukturella signaler och kandidatområden per lektion/kurs, inte rå källtext eller ämnesattester. Den ska användas för den manuella kravkartan; frånvaro av träff är aldrig ett undantag. Nya källor tas upp via katalogen. Faktisk CI-körning och källkartläggning återstår. Original-PDF/film och externa simuleringar har inte inventerats av skriptet.

## Originalstyrd fortsatt utveckling
Samlad revision 4a79d716f62a8b8d366e5917207e6dccb3f1b087: alla sju CI-sviter gröna (49530443817, 49530443807, 49530443852, 49530443884, 49530443877, 49530443894, 49530443906). Källa: verklig original-PDF och transkript återlästa för Ma3c-integralberäkning och Fy1-aktivitet. Se [delkarta](omfattning/originalkarta-20261215.md). Sju konkreta delkrav registrerade utan lärarattest. Ny area-mellan-kurvor-funktion i samma polynomrenderer; exakt differens och fullständig metodkedja, generella varierade tillåtna kvadratiska indata. Ny testomgång krävs; verklig modell och fullständig källgranskning kvarstår. Ingen begäran om nya original från Jacob innan befintligt bibliotek och tidigare uppladdningar inventerats. Originalmaterialets råbyte-hash gick inte att beräkna via tillgänglig filåtkomst.

## Exponentialgrafer och aktivitet
Revision 75746c37413da4b29b873d17dd972a14df02646f: alla sju gemensamma CI-sviter gröna inklusive senaste tvåkurvsintegralen. Nytt: generell avgränsad exponentialgraf (tre kurvor, C·a^x och C·e^(kx)) samt sammanhängande N(t)/A(t) enligt tidigare direkt läst original 230911. Explicit tidsenhet och omräkning till s⁻¹ för Bq, årskonvention måste anges. Ingen kopierad bedömning. Tekniskt stöd, inte verifierad hel kurs, Ma3c-original för exponentialfunktioner inte direkt tillgängligt i denna etapp. Numerisk QA och browser-QA tillagda; slutresultat ännu inte verifierat. Originalfilm, bok, SymPy-koppling för nya typer, verklig dialog, bred källkartläggning och attest återstår. Jacob behöver inte vidta någon lokal åtgärd nu.

Reglagen för exponentialgrafen låter eleven ändra a och k oberoende; halveringsgrafen visar faktisk tid, startantal och val av halveringstid/tidsenhet, t=0 ingår. År kräver uttryckligt val av dygn per år. Källstödet för de nya tekniska kontrollerna följer Fy1-originalets modell, inte ett godkännande av alla Ma3c-metoder. Browserregression för parameterväxling, t=0, enheter och återgång till andra figurer.

## Generella motorer – lärarbeslut 15 december
Bygg vidare på samma motorer: Qwen väljer tillåtna verktyg utifrån elevfrågan, kunskapskorten styr undervisningsmetod och progression, SymPy kontrollerar faktiskt presenterade beräkningar där möjligt, deterministisk renderer styr graf/figur/precision. Ingen ny mall per tänkbar uppgift. Första begränsade uttrycksträdet och heltalsindexerade decimalreglaget tillagt i samma grafmotor. Hjälpfunktionerna har direktkontrollerats (17 kontroller); incheckad integration måste verifieras i CI. Föregående head 43a41da0: 6/7 sviter gröna, figur 9/10, WebKit 390 sidöverbredd på halveringstidssteg (49536011996, jobb 152512359561, rad 102). Generell MathML-behållare och delade långa beräkningsled åtgärdar misstänkt orsak utan borttag av räkneled; omtest och faktisk visuell kontroll krävs. Ingen ny elevtrafik eller attest. Qwen-routing inte klar. Jacob behöver inte vidta lokal åtgärd nu.

## Åtkomst och informationssäkerhet – 15 december
Ny bindande krav- och nulägeskarta i [ACCESS-SECURITY.md](../.github/jafla-server/ACCESS-SECURITY.md). Befintlig lokal lärarpilot har ingen riktig elevåtkomst. Ny fristående avstängd sessionkomponent, ägarbindning och testfil i befintlig CI. Ingen HTTP-, kö-, modell- eller adminintegration ännu. Cross-course är krav, befintlig strikt källgrind ändras inte här. Ingen ny extern tjänst, elevdata eller kommunal attest. På föregående revision a6da7324fc77c3e881a05e4963820e8e2f969a39 var figur-QA grön men elevpreview underkänd; detta arbete ändrar inte den pedagogiska grenen eller elevgränssnittet. Praktisk Mac-isolering, cache/gallring, MFA, godkänd mellanserver, juridik och verkliga säkerhetstester kvarstår.

## Beslut: lokal teståtkomst via Pocket WiFi
Jacob har bekräftat detta som första demonstrationsarkitektur, AirPlay fungerar enligt honom. Ny begränsad HTTPS-ingång till verklig syntetisk lärarpilot, separat behörighet, en privat klient-IP, inga admin-/bild-/oMLX-vägar. Ny faktisk HTTPS-testtransport mot mock i CI. Mac-certifikat, verkligt iPad/PC-nät och modell ännu inte testade. Samtidigt korrigerad offlinepreview-bundling efter uttrycksmotorimport. Ingen ny elevdrift eller källattest. [LAN-DEMO](../.github/jafla-server/LAN-DEMO.md).

## Strukturerad fri dialog – 15 december
Ny v4-kontrakt till befintlig lokala lärarservern (opt-in JAFLA_STRUCTURED_CHAT=1): modellförslag till 0–6 textsteg, 0–3 följdfrågor och validerad figurdata. Samma renderer skapar SVG/MathML; visar tydligt att figuren är modellens tolkning och inte SymPy-verifierad. Klick förklarar ett valt serverbundet textsteg via engångstoken och nytt källurval. Tillfällig chatthistorik i webbläsaren (max tre visade turer), rensas vid kontextbyte. Inga nya elevsessioner eller nya pedagogiska attester. Faktiskt tomt approvals-register blockerar fri kursdialog; endast syntetiska mockfall kan verifiera kedjan här. Full generell beräkningskontroll, matematisk lösningsnotation för fri text, interaktiva reglage i chatten, längre säker dialog, klick på motorernas MathML-led, figurtäckning, verklig Qwen och ämnes-/originalgranskning kvarstår. Nätverksdemo sekundär. Tidigare LAN-QA stoppades av TLS-verifiering mot förfalskad Host; testet behåller certifikatskontroll mot avsedd IP. Preview WebKit 1280 stoppades vid paketinstallation, inte innehållstest; begränsade omförsök införda.

Förtydligande: direktklick för textsteg skickar en serverbunden följdfråga; förklaringen läggs till under det valda steget och tidigare lösning behålls. Servern behåller originalstegen inom den kortlivade, begränsade dialogen. Nytt regressionstest av andra steget efter första fördjupningen; faktiskt webbläsarklick och längre dialog återstår.

## Generell kontroll av fria mellanled – nästa motorsteg
På bas e1ca4998 passerade teacher pilot gate 49570543635. Ny valfri equations-lista i varje strukturerat chattsteg (högst 12 likheter per svar); exakt rational-/polynom-DSL i isolerad subprocess med SymPy, ingen eval. MathML byggs från den faktiskt kontrollerade syntaxen utan att förenkla bort visade mellanled. Vid fel/otillåten domän/oklar kontroll hålls det strukturerade svaret tillbaka. Kontrollområdet visas separat; inte verifiering av ursprungsfråga, metod, enheter eller fri text. Gäller än så länge endast identiska likheter, inte ekvationslösning, derivata, integraler, olikheter eller fullständiga fysikmodeller. Befintliga kontroller och källgrindar kvar. Fulla CI- och verkliga Qwen/browser/Mac-tester krävs.
