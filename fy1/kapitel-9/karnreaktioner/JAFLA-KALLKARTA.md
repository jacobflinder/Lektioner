# Jafla – 9.4 Kärnreaktioner (utkast 2026-12-14)

Underlag: publicerade karnreaktioner.js (6c1ed9f8d8ad3550a8fa08645f878ba8007faa89), lektionsstandard.js (ce5b6f1b98a286c6aa787b32fba70e9f89fc2342), KALLKONTROLL.md med tidigare originalgranskning. Originalfilm och PDF är inte återöppnade i detta arbete. Ingen ny originalattest. Originalets elevbilder lämnas orörda. 

| Bild | Stödets innehåll |
|---|---|
| 1 | Varför förändras en atomkärna? – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 2 | Varför är vissa kärnor instabila? – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 3 | Alfasönderfall: kärnan blir mindre – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 4 | Beta: en neutron eller proton byter identitet – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 5 | Gamma och elektroninfångning – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 6 | Fler sätt att förändra en kärna – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 7 | Lös reaktionsformler med två kontroller – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 8 | Vad menas med massdefekt? – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 9 | Räkna hela vägen: deuterium – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 10 | När tabellen anger atommassa – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 11 | Bindningsenergi, fission och fusion – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 12 | Från uran-238 till bly-206 – bildspecifik förklaring, alternativ förklaring, motivering, förkunskaper, exempel och nya övningsval |
| 13 | Bokarbete: uppgifter 930–939 – hela lektionen inför bokarbete 930–939 och nya övningar |
| 14 | Avslut: visa vad du kan – endast generell repetition/förkunskaper, inga svar på avstämning |

Bevarat: A/Z-bokföring i rätt ordning, full SI-metod, neutral atommassa, kedjan masstal först och laddning sist, bokreferenser, befintliga aktiviteter. Nya exempel är konstruerade eller andra nuklider än originalexemplen; inga kopior av bokuppgift 937 och inga kontrollfacit. Inga elevdata, fritext eller nätanrop. Sandboxad panel bygger på Newtons host och avatar. 

Kvar före publicering: kontrollera varje variant och feedback, tydliggör skillnaden mellan enklare exempel och utmaning där uppgifterna fortfarande är lika, komplettera figurstadier och lokal begreppshjälp, bind källversionen till innehållet (inte bara titel), verifiera sampubliceringspost/kunskapskort, kör browser- och säkerhetstester samt granska bilder visuellt. Denna PR är medvetet ett utkast; befintlig publiceringsgrind får inte passeras med oattesterad granskningspost.

## Rättning efter första testkörningen
- Sammanfattningar på bild 3, 4, 8, 10 och 11 kompletterade med begriplig prosa utan ändrad matematik.
- Ordinarie övning och självtest använder mellannivån; utmaning använder nivå 3. Nivåernas verkliga skillnad måste fortfarande granskas.
- Källfingeravtryck 14cb3b42 hämtat från första Chromium-testet; hjälp döljs när lektionsdata skiljer sig. Kontroll i båda motorerna krävs.
- Felaktig arbetsflödessökväg korrigerad. Gammal källjämförelse tillåter exakt två nya Jafla-taggar men jämför hela återstående originalet och kör tidigare interaktionskontroller.
- Publiceringsgrinden saknar fortfarande granskad sampubliceringspost. Ingen attest läggs till förrän ämnes-, variant- och bildgranskning är klar.

## Visuell kontroll och ämnesrättning
Renderade bilder från 49315244591 (Chromium 390 och 1280) inspekterade. Identifierat upprepade figurer i lösningen och överdriven decimalprecision i distraktorer. En och samma figur flyttas till det kumulativa lösningsparet, utan duplicering; upprepade stegsiffror tas bort; distraktorer avrundas. Utmaningar för nuklid, alfa, beta, emission, massdefekt, SI, beta-plus, bindningsenergi och sönderfallskedja omarbetade till omvända frågor, felanalys eller jämförelse. Alla 156 poster och deras svar/avslutande steg har inventerats; nya uppgifter behöver ny kontroll. Stabilitet, gamma och reaktionsbalans behöver ytterligare nivådifferentiering. Sampubliceringsattest och full visuell omkontroll återstår.

## Ny ämnes- och bildkontroll
49329579499: 8/8 browserjobb godkända för föregående head. Fullständiga skärmbilder för 14 bilder i Chromium 390 och 1280 hämtade; bild 9 granskad i full storlek. Rättat enhetsmellanrum och uttryckliga parenteser kring ljushastigheten i kvadrerad faktor. Kärnmassa i utmaningens svar behåller åtta decimaler från beräkningsledet. Oberoende 20 numeriska kontrollpunkter för SI-kedja, kärnmassa och betaenergier. Gamma/elektroninfångning och reaktionsbalans får dessutom nya omvända frågor. Nya ändringar kräver omtest. Inget godkännande eller merge ännu.

## Fortsatt granskning 14 december
- Källfilen karnreaktioner.js återläst (blob 6c1ed9f8d8ad3550a8fa08645f878ba8007faa89): full SI-kedja på bild 9, kortare omvandling först därefter, neutral atommassa på bild 10. Befintliga metoder och ordinarie lektionsbilder oförändrade.
- Rättat förutsägbar svarsalternativordning och identiskt exempel/självtest. Svar blandas lokalt; uppgiftsval jämför prompt och figur för att undvika omedelbar repetition. Ingen elevdata lagras.
- Bild 7–11: enklaste stödvägen börjar nu med ett delsteg (masstal, differensordning, u till kg, elektronbokföring, division per nukleon) i stället för att upprepa den ordinarie frågan. Mellannivå och utmaning bevaras. Ny regression för byte mellan exempel, uppgift och självtest samt respons på alla tre svarsknappar.
- Ändringarna är sparade i 39d74b98d2950d26fbf7df22016e449cffdbcfd8 och testet i 9577eb4e9f4d9060fb0693d8c692bcfb861327a6. Ny browserkörning, slutlig visuell kontroll och sampubliceringspost krävs fortfarande. Ingen lärarattest.

## Sampubliceringsgranskning och mobilrättning
- Alla 14 renderade utmanings-/slutbilder granskade i WebKit 390 och Chromium 1280, run 49333311201. Bild 9 och 10 hade för långa uttryck i mobilvyn; full SI-insättning och beta-plus-massdefekt radbrutna i 19 förekomster, utan att ta bort enhet eller räkneled (1cad965c432895e1f24630afddf2bec3d1028b34). Lokal Chromium-fixture med exakt två aktuella MathML-uttryck visar tabellbredder 189 och 164 px inom 305 px. Ny browserkontroll för den faktiska panelen krävs.
- Ordinarie index.html jämfört byte för byte med base efter borttagning av de två additiva länkarna. 156 poster, 20 oberoende numeriska kontroller godkända. KALLKONTROLL.md återläst; originalfilm/PDF inte nygranskade.
- Källfingeravtryck och kortlista registrerade i publication-reviews.json. Godkänner inte AI-kort. Ingen elevlansering av språkmodell.
