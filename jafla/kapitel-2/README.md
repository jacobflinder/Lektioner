# Jafla – Fy2 kapitel 2

Bildnära Jafla-stöd för samtliga nio lektionssidor i kapitel 2: Hookes lag, harmoniska svängningar, pendlar och resonans, stående vågor i sträng och pipa, brytningslagen, Huygens princip, interferens och återkoppling.

## Innehåll

- Jafla följer den aktiva lektionsbilden och visar hjälp för just den bilden.
- Stödet innehåller sammanfattning, förkunskaper, förklaring, stegvis stöd, egna övningar, självtest och utmaning.
- Egna räkneuppgifter har särskilda värden och facit. De återger inte bokens facit eller svar från Kunskapsmatrisens quiz.
- Boksidorna är skyddade från uppgiftsfacit; där går det att öppna sammanfattning och förkunskaper.
- `sources.json` binder varje lektion till den verifierade versionen av sidan och eventuell modellfil. `launcher.js` visar Jafla först när hashkontrollen stämmer.
- Jafla är aktiv via GitHub Pages, lokal webbserver och direkt filöppning. Direkt öppning som `file://` kan inte verifiera lektionsversionens källhash, men det bildnära stödet fungerar även där.
- Ingen saknad Jafla-logotyp eller avatarbild används i paketets gränssnitt.

## Granskning

`support-map.json` innehåller rubrik, stödmodell, övningsområde och skyddsstatus för varje bild. Lektionsrubrikerna jämfördes mot mappningen så att Jafla följer hela bildföljden.
