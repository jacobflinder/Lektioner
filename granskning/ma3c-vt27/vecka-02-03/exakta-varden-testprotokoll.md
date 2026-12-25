# Exakta värden – slutgranskning VT27

Bas 4d7188dd. Tillgänglig tidigare granskad webblektion används enligt reservregeln. Originalfilm och aktuell bok saknas lokalt. S. 221 och nivåerna 4113–4115, 4116–4118 och 4119 kommer från lärarens uppdrag. Ingen ny bokattest.

| Kontroll | Resultat |
|---|---|
| K01–K04 | Progression från kvadrat och liksidig triangel till tabell och frivilligt minnesstöd. |
| K05–K08 | Två konstruktioner, höjdbevis och byte av referensvinkel. Markeringar följer sidrollerna. |
| K09–K12 | Tangens via sinus/cosinus och omvänt bråk. Projektioner visar ändlägen och division med noll. |
| K13–K16 | Varje tabellvärde kan visas och motiveras geometriskt. Rotförlängning förklaras med multiplikation med ett. |
| K17–K20 | Exakt exempel med elevens mellanled, hela boknivåer, återställning och tangentbordsstyrning. Skärmbilder av öppnade lägen granskade i mobil och dator. |
| K21–K24 | Äldre MathML, uppgifter och facit jämförda med basen. Jafla har gemensamma begrepp och elva lokala förklaringar. Inga nya AI-godkännanden. |
| K25–K26 | Lokal kontroll genomförd. Läs av slutlig PR-CI och verifiera Pages efter merge. Överlämning och reproduktion finns här och i överlämningsfilen. |

Chromium/WebKit, 320/390/768/1280/1920 px, 10 riktade körningar. Öppna vyer, 15 värdeförklaringar, vinkelbyte och Jaflas frågor provade vid 320/1280 px i båda motorerna. Ett svarsförsök provat i Jafla. Ingen fysisk projektor- eller elevkontroll.

Kör från repo-roten med en HTTP-server på 127.0.0.1:8123 och Playwright 1.56.1 installerat.

```sh
python3 .github/qa/ma3c-vt27-exakta-source.py
ENGINE=chromium WIDTH=390 node .github/qa/ma3c-vt27-exakta.cjs
node .github/qa/ma3c-vt27-exakta-open.cjs
node jafla/pedagogik/sync-jafla15.mjs --check
node .github/qa/jafla15-week.cjs --static
```
