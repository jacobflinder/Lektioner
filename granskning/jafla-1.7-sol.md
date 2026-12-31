# Astra till Sol · Jafla 1.7

Utgångspunkt 44978e985f9915a75f4976ff41e1b9a5b7807d62. Läs [lektionsstandarden](lektionsstandard-1.7.md), [paketet](../jafla/pedagogik/JAFLA-1.7.md) och [protokollet](jafla-1.7-protokoll.md). Fortsätt från arbetsversionens revision. Spara resultaten i en egen utvecklingsgren med alla tre piloter. Behåll nuvarande publika lektioner tills Jacob tagit ställning.

## Inventering och prioritering

| Utgångspunkt | Bevara som regressionstest | Utveckla |
|---|---|---|
| [Fy1 gemensamt stöd](../fy1/kapitel-2/kursstart-jafla.js) | Lokala ingångar, animerad pekarm, positiva miner, steg, sökning, enhetsval och MathML | Samma inmatning, diagnostiska mellanled och progression som Ma3c. Åtgärda J17-FY1-01 och 02. |
| [SI-systemet](../fy1/kapitel-2/si-systemet/index.html) | Egna räknesvar på bild 1, 2, 3, 4, 7 och 8. Ljusets sträcka, kub, bokarbete, Socrative och slutmål | Lägg till träning i värdesiffror med bevarade nollor. Ge modellval och motiveringar där ett tal inte räcker. |
| [Densitet](../fy1/kapitel-2/densitet/index.html) | Egna räknesvar på bild 4, 5, 6 och 8. Literfrågan, graf, mätaktivitet och mål | Träna även hastighetsbyte och prefix. Undersök val av storhet, samband, omskrivning, beräkning och enhet var för sig. |
| [Ma3c Exakta värden](../mato1c/kapitel-4/exakta-trigonometriska-varden/index.html) | J15 i den laddade panelen jafla-v2-veckostart-utkast.html, egna svar på bild 2, 3, 5–9, exakt form, mellanled, svårighetsgrad, tabell, vinklar, begrepp och vidareutveckling.js | För över Fy1:s lokala stöd och pekning. Förfina felmönster för förväxlade vinklar. Bevara stöd för exakta rotuttryck. |

## Genomförande

1. Kontrollera basrevision och samtidiga ändringar. Utgå från befintlig byggkälla för J15 och frågeguiden. Spåra genererade filer till källan. Dokumentera varje gammal funktion, ny placering och test-ID innan den gamla vägen ersätts. Kartlägg alla 33 bilder mot källor och elevfrågor. Håll återstående ämnesmoduler kompatibla.
2. Skriv först prov som reproducerar luckorna. Bygg därefter en gemensam version för inmatning, förhandsvisning, bedömning, diagnostik, progression, panel och pekning. Håll ämnesinnehållet separat. Börja med en fullständig elevväg per pilot. Bevisa att gamla funktioner finns kvar innan utbyggnad.
3. Slutför alla tre lektionerna. Kontrollera varje central idé med en elev som behöver en förkunskap, en som gör ett typiskt fel och en som behöver fördjupning. Bevara den ordinarie genomgångens exempel, ordning, metoder, notation och aktiviteter. Utöka övningsstödet inom befintligt stoff.
4. Leverera PR, revision, tre förhandsvisningar, före/efter, reproducerbara testkommandon, skärmbilder, källkartor, synkresultat och ifyllda Sol-kolumner. Redovisa luckor öppet. Lämna kvar Lunas kolumner för oberoende prov. Meddela Jacob när det är dags att byta till Luna och ange PR och revision. Ingen generell utrullning eller ny AI-attest.
