# 22F7 – dynamiska motorer i Fy2 kapitel 3

Inventering mot bb69705cfa02ce4efe3c8a4f1f26e84b15f6771f. Ingen ändring av elevkod i denna inventering; inte godkänd eller publiceringsklar.

| Lektion | Bilder | Motor / stabila modell- och återkopplingsytor |
|---|---:|---|
| strom-ger-magnetfalt | 19 | content.js + logic.js + practice.js; plot[data-wire-plot], model-svg, model-result, current/distance-comparison/conclusion; reveal-btn, model-show, current-factor, distance-factor, i-slider, r-slider |
| spolar-och-solenoider | 15 | Samma yttre motor; view-holder/caption, core-svg/explanation/comparison, solenoid-visual/result, flat-visual/result; view-reveal, core-insert/remove/direction, sol-show, flat-show och deras reglage/reset |
| laddade-partiklar | 19 | Bundlad gemensam base.js; particle-dynamic/note, mag-conductor/conductor-feedback, double-visual/feedback, coil-feedback-before/after; particle-v/force, conductor-show, riktning, quiz; animation och tid/fart/fält |
| jordens-magnetfalt | 13 | Bundlad base.js; earth-components/result, earth-compass/result, earth-proton-feedback; earth-components-reveal, earth-compass-show, earth-B/i/coil |
| raknestuga-kraft-jordfalt | 4 | Bundlad base.js; earth-readout, earth-angle, quiz |
| induktion | 24 | Bundlad base.js; ind-rod-dynamic/rod-result, ind-flux-angle/flux-angle-result, ind-loop/loop-result, ind-flux-graph/flux-time-result, ind-tangent-graph/result, lenz-compare/feedback, pass-scene/feedback/plots, voltage-feedback-1–3 och transfer-feedback; explicita modellknappar, animation, reglage, kontroll och reset |
| demonstrationer-elektromagnetism | 6 | Bundlad base.js; demo-force/compass/voltage och deras textytor, demo-induction/ring/pipe-text; befintliga valknappar |

Totalt 100 bilder enligt korrigerad inventering (wire 18 huvudbilder + 1 frivillig). Kontrollera faktisk bildräkning efter init i browser. Yttre motor: jump, prev-btn/next-btn/reveal-btn/reset-btn, class-btn/repeat-btn, setting-btn/download-btn. Bundlad motor: jump, prev/next/step/reset, class/repetition, settings/download. Bevara export: den yttre motorns clone/copy och varje bundlad kopias clone måste rensas från fokusartefakter före serialisering; synka gemensam base.js om exakt samma kod används. Stabilt fokus per omritad modellbehållare, aktivera enbart uttryckligen visad modell/återkoppling, inte dold details eller hela bilden. Använd befintlig 22F6-adapter som grund först efter godkänd 22F6. Exakt källjämförelse, båda lägen, alla steg, relevanta modellutfall, offlineexport, fysisk visuell granskning i båda motorerna och fyra bredder, livebytekontroll. Ingen ny metod eller originalavvikelse. Full historisk renderjämförelse och fysisk Spotlight 2 separat.
