# Rättelser i Jafla vecka 4

### JAF-V4-001 – Figurkopian tappar mörk bakgrund
- Upptäckt 2026-12-17. Prioritet P2. Källa: vecka 4-tillägget till `fy1/kapitel-9/medicinska-metoder/`, bild 9, bas `592c6edd5fe49d9514fe96787304dff863ef68f9`. Verifierat i renderad mobilvy: den synliga SVG-figuren hade ljusa etiketter på en mörk föräldrayta, men kopian i Jafla fick vit bakgrund och svårlästa etiketter.
- Rättelse: kopiera den första opaka bakgrunden i figurens föräldrar till en bakgrundsrektangel. Behåll synliga färger och ge lokal förstoring. `jafla/vecka4/check-state.mjs` kontrollerar bakgrund, byte till PET, förstoring och återgång. Originalfiguren ändras inte. Status: Åtgärdad lokalt; publicerad kontroll återstår.

### JAF-V4-002 – Figurernas höjder och trädet behöver fullständig märkning
- Upptäckt 2026-12-17. Prioritet P2. Källa: nya `jafla/vecka4/data.js`, sinussatsens höjd, cirkel/stråle och slantträd. Tidigt stöd använde fel höjdorientering för sinussatsens beteckningar; räta höjdfotsvinklar saknades och yttersta trädetiketter riskerade beskärning. Underlag: de versionsbundna vecka 4-lektionerna i `sources.json`.
- Rättelse: höjd från rätt hörn med vinkelrät projektion, rättvinkelmarkering, givna värden i MathML vid sidornas objekt, cirkelns hela radie och stråle synliga, tätare men fullt inrymt träd. `check-geometry.mjs` mäter faktiska cirkelskärningar, vinklar, höjdkvot och etikettgränser på fyra bredder; 32 kontroller. Status: Åtgärdad och lokalt kontrollerad; publicerad kontroll återstår.

### JAF-V4-003 – Gemensamt fokus doldes i den inbäddade hjälpen
- Upptäckt 2026-12-17. Prioritet P2. Källa: vecka 4-panelen använder `gemensamt/fokuslage.js` från basen ovan. Den gemensamma motorn döljer avsiktligt sin egen kontroll i en inbäddad Jafla-frame; utan värdkoppling saknades därför en användbar kontroll i nya panelen.
- Rättelse: lokal synlig kontroll som använder den befintliga motorns riktiga kontroller och tangentbordslista; samma visningsläge skickas till övningsramarna. Ingen ändring av den gemensamma fokusmotorn eller vecka 2/3. `check-state.mjs` provar 20 %, blockval och överföring till övning. Status: Åtgärdad lokalt; publicerad kontroll återstår.

### JAF-V4-004 – Symboldefinitioner och funktionsnotation i Ma5-stödet
- Upptäckt 2026-12-17. Prioritet P2. Källa: nya vecka 4-modeller för permutation, kombination och repetition utan ordning. De generella formelpanelerna behövde uttryckliga n/k-definitioner och heltalsvillkor. Permutationsfunktionen använde dessutom semikolon där lektionskällan skriver komma.
- Rättelse: definiera antal tillgängliga/typer och antal val/roller före formeln, skilj repetitionens domän från urval utan återläggning och använd lektionskällans P(n,k). Tvåvinkelsvar behåller semikolon som svarsskiljare. Status: Åtgärdad lokalt; publicerad kontroll återstår.
