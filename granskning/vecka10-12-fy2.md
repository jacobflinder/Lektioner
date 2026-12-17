# Fy2 v10–12 – ändringsgranskning före påsklovet

Baslinje: 8973c5e635e7badb75f3d5516382b163fd412dfe. Tidigare källkartor i respektive lektionsmapp dokumenterar jämförelser med original-PDF, film/tavla och bok. Dessa återanvänds; filmer/bok har inte återöppnats för ny fullständig originalgranskning här. Exakt ändringsjournal: vecka10-12-fy2-edits.json.

| Lektion | Källbevarande och förändring |
|---|---|
| Temperaturstrålning | Svartkroppsdemo, Planck, emittans, Stefan–Boltzmann och Wien, modell och Socrative bevarade. Härled E=hc/λ och Wien-kvot; motivering av emittans, inte påstått bevis av naturlag. Bok 428–437. |
| Fotoelektrisk effekt | PhET, natrium, materialtröskel, energikedja, U(f)-graf, fotonens p och Socrative bevarade. Motivering/härledning av tröskel, energi, lutning och fotonens p med angivna utgångspunkter. Bok 449–456. |
| Compton, parbildning, annihilation | Originalets figurer och ordning, vinkelmodell, kärnrekyl, stjärnljusböjning och gemensamma instuderingsfrågor bevarade. Härled energibalans, lägsta vilomassaenergi och tvåfotonfallet vid vila. Bok 457–465. |

Startfrågor kompletterade med tidigare samband; ursprungliga mål flyttade till startbilden och återges ordagrant i slutkontrollen. Alla tidigare kontrollfrågor kvar. Hela bokintervall bevarade; individuella uppgiftsnummer per mål saknar ny verifiering. Veckokoll 5-repetition och Andra chansen oförändrade. Inga nya bedömningsuppgifter eller Socrative-koder.

Status: utkast, inte publicerat eller slutgodkänt. Ny kontroll i Chromium/WebKit vid 390, 768, 1280, 1920 px, inklusive källbevarande, fokus och återblick. Befintliga modell- och regressionsflöden krävs också. Visuell och ämnesmässig slutgranskning återstår.

## 2026-12-17 – tröskelvillkor och val av förklaring
Lärarbeslut: välj det bevis eller den härledning som bäst stödjer förståelsen. I fysik skiljs naturlagar och modellantaganden från samband som faktiskt härleds. Ingen dubblering bara för att märka både bevis och härledning. Genomlästa nya härledningsblock i alla tre lektioner: Planck + vågsambandet, Wien-kvot, energibalans, tröskel, stoppgraf och fotonens rörelsemängd, Comptons energiöverföring, vilomassaenergi och annihilation. Källkartorna för samtliga tre återlästa; de fullständiga filmerna och aktuella bokuppgiftstexterna är fortfarande inte återöppnade i denna chatt.
- FY2-004-201: Fotoelektriska effektens modell på bild 7 visade vid 621 nm den avrundade jämförelsen 2,00 eV < 2,0 eV. Modellen räknar 1240/621 ≈ 1,9968 eV. Vid 619 nm doldes den lilla positiva rörelseenergin av avrundning till 0,00. Lokal ändring i _shared/models.js: tre decimaler endast när fotonenergin ligger inom 0,01 eV från tröskeln; explicit gränsfall vid 620 nm. Övriga modellgrenar, värden, reglage och geometri bevaras. SVG:s befintliga elektronmarkering har ett dataattribut för test. Faktiska modellkoden körd med simulerad DOM för samtliga 451 heltalsvärden 300–750 nm: figursvar, energijämförelse och gränsfall passerade. Nytt webbläsarprov för 619/620/621 nm kompletterar de gamla 500/750 nm-kontrollerna. Riktig webbläsare, visuell kontroll och publiceringskontroll återstår.

- Kompletterad återkoppling på energibalansbilden: under tröskeln finns ingen frigjord elektron vars rörelseenergi kan beräknas. Samma MathML och modellvillkor bevarade.
- De äldre fullständiga fokusregressionerna Del 22F1/F2 återaktiveras före merge; de återspelar den exakta lektions- och modelljournalen, med tidigare jämförelsekrav oförändrade. Nya oberoende prov i påskpaketet omfattar Wiens spektrummaximum (faktisk kurva och markör), fotoeffektens energier och emission, Comptonmodellens vektorsumma, vinkel och energi. Webbläsarresultat återstår.
