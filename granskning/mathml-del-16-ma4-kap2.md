# Del 16 – Ma4 kapitel 2, arbetsgren

Baslinje `cce8e598486cf79d691f583d665a224aa67a2eda`. Samtliga 12 lektioner, 130 bilder, inventerade från kapitelindex och HTML/JS-källor. Samma befintliga Ma4-navigeringsmotor och practice.js i alla lektioner; sju egna dynamiska modeller samt sekantfiguren. Ingen ny original-PDF-sökning enligt den avgränsade lärarbeställningen. Innehåll, elevfrågor, beräkningsordning och modellmotorer är oförändrade i källan; exakta infogningar dokumenterade i två JSON-journaler. Kapitel-lokal MathML-komplettering av inventerade uttryck, enheter och modellvärden. SVG-etiketterna behåller ursprungsgeometrin; overlay följer dolda och ändrade källnoder. Gemensam fokusadapter med kapitel-2-opt-in, inklusive nya figurdelar när de visas.

## Publiceringsgrind
STOPP tills samtliga råtextträffar har granskats, ordinarie kapitelregressioner och Chromium/WebKit före/efter-fokusmatris är gröna, samtliga visuella bevis granskats och publicering verifierats. Native select-plattformstext och fysisk Spotlight 2 redovisas separat. Detta är inte slutgodkännande.

## Första regressionen
48037978120: Deriveringsregler I godkänd i alla fyra storlekar. Sinus/cosinus-bevisets gamla kontroll räknade exakt sju math-element; den nya inline-formeln gav åtta. Kontroll bevarad för de sju ursprungliga uttrycken och kompletterad med krav på den nya inline-formeln. Ord som min och liter konverteras endast i matematiska uttryck/enhetskontext, inte fristående svensk löptext. Ny regression krävs.
