# Jafla – Fy2 vecka 40

Bildnära Jafla 1.5-stöd för två nya lektioner i kapitel 2: **Harmoniska svängningar fortsätter** och **Stationslaboration: pendlar och resonans**. Lektionerna öppnar stödet från knappen Jafla i lektionshuvudet. Stödet följer aktiv bild och återger bara en bild i taget.

## Innehåll

- Åtta hjälplägen: stegvis stöd, bildförklaring, sammanfattning, förkunskaper, enklare exempel, egen uppgift, egen prövning och utmaning.
- Kompletterande övningar med egna värden; de återger inte bokuppgifternas facit eller Socrative-svar.
- `support-map.json` mappar varje lektionsbild till dess rubrik, begreppsmodell, stödtext, övningsområde och skyddsstatus.
- `sources.json` och `launcher.js` binder stödet till exakta lektionsversioner. Om en källbild ändras stängs Jafla tills kopplingen granskats igen.
- Lokal bearbetning utan externa AI-anrop eller lagring av elevsvar. Den återanvända räknepanelen använder den begränsade Jafla 1.5-motorn.

## Granskning

Kör från repo-roten:

```sh
node jafla/vecka40/check.cjs
node jafla/vecka40/check-browser.mjs
```

Browserkontrollen använder det befintliga Jafla-biblioteket i `vecka3`, `vecka4` och `pedagogik`. Kapitel 2:s separata kontroll testar MathML, figurer, lösningar, fokusläge och mobilbredd.

Se även [GRANSKNING.md](GRANSKNING.md) och de två lektionskällkartorna.
