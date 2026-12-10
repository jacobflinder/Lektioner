# Del 22I – gemensam slutkontroll (förberedd, ej godkänd)

Baslinje 743f4b69cd417047d51271bb7e59d14122a01b75. Ingen elevkod ändrad. Starta inte slutmatrisen förrän 22G2–G7 och 22H har klarat sina respektive grindar och samtliga relevanta delar finns på main. G1 har passerat förhandsmatrisen 48411198351 (8/8), mergats i #490, men publicerad bytekontroll 48477201280 har misslyckats i hittills avslutade jobb. Diagnos separat i qa/del22g1-live-diagnos. Inga nya original- eller ämnesgodkännanden påstås.

Tidigare gemensam verifiering inkluderade bara fyra kurskataloger. Utvidgad verifiering omfattar nu fem kurskataloger, gemensamma fokusresurser, tre specialsidor, kursstartsidor och fem planeringar. Inventariet hämtas från låst git-commit, inte äldre summeringar. Kräv exact HTTPS-filer, åtta miljöer och verklig navigation, inklusive prov på 20 % standard, 5/100 %, visa/tona ned alla, bevarade stängda details och sparad inställning över fem kursgränser. Layoutvarning är fel i slutmatrisen. Ingen sänkning av tidigare testkrav. Slutmatrisen är kompletterande: återanvänd per-lektionsbevis för samtliga bilder och dynamiska tillstånd, kontrollera visuell evidens och registrera luckor per lektion; denna breda start-/slutbildskontroll ersätter inte detaljerade före/efter- eller interaktionsmatriser.

Kvar: syntax-/funktionsverifiering av ny testkod, färdigställa 22G/H, slutmatris på faktisk publicering, visuell kontroll och uppdatera register med oberoende MathML-/fokusstatus, samt separat fysisk Spotlight 2 och klassrumsprov. Publiceringsstopp vid oförklarade avvikelser.

## Förprovning av testkoden

Separat lokal förprovning på denna gren: en verifierat fokusansluten lektion per kurs, Chromium 390 och WebKit 1280, verklig navigering, oberoende val av två fokusblock via listan, återställning och sparat tillstånd över kursgränser. Kontrollerar start- och slutbildens dokumentbredd. Lokal körning har egen loggmarkör och kan aldrig godkänna den publika slutkontrollen. Den publika kontrollen använder oförändrat endast verklig HTTPS-webb och kräver hela inventariet. Förprovningen är ännu inte körd/godkänd.
