# Figurmotor 1 – teknisk utvecklingspilot
Utvecklingsspår Jafla 2.0; inte anslutet till AI, elevlektion eller elevtrafik.
 
## Kontrakt
`figure(request,step)` accepterar JSON-objekt med exakta fält; version=1. step 0–2 styr uppgift, första samband/beräkning och slutresultat. Inga användarsträngar, uttrycksparser, länkar, egen kod eller egen SVG. Renderaren producerar fast SVG och MathML och avgränsat resultat från samma validerade numeriska indata. Modellen får inte bestämma resultat eller HTML. Före elevbruk måste servern binda indata till faktiskt verifierad uppgift och godkänt kort. Klientrendering är inte serverattest.
 
| kind | Fält | Avgränsning |
|---|---|---|
| forces | mass, forces: [{x,y},{x,y}] | två icke-noll axelparallella krafter, motriktade eller vinkelräta, N; massa 0,1–1000 kg i tiondelar |
| graph | coefficients: [c,b,a], domain: [l,h] | polynom högst grad 2; heltalskoefficienter och gränser |
| integral | coefficients, domain, interval: [l,h] | samma polynom, endast område på/ovanför x-axeln; exakt rationellt resultat |
| right-triangle | legs: [a,b] | positiva heltalslängder i samma enhet; Pythagoras |
 
Newtonreferens #555/#556: pilspetsens geometriska konstruktion, separata färger för krafter/resultant/acceleration, successiv visning, två kolumner med 14 px mellanrum, en kolumn på mobil. Originalpilotens lektionskod lämnas orörd. Ingen trigonometri i Newtonfallet.
 
## Testa
`node jafla/figurer/test-engine.mjs`
 
Starta lokal statisk server från reporoten (`python3 -m http.server 8123 --bind 127.0.0.1`), öppna `http://127.0.0.1:8123/jafla/figurer/demo.html`. Reglaget räknar om den enda aktuella figuren och alla visade matematiksteg i samma tillstånd. Klick på nästa steg uppdaterar figuren och lägger till ett matematikblock utan att radera tidigare led eller upprepa figuren. Reset och ändrad parameter får bygga om uppgiften. Ingen elevtext, nätfråga eller bildtolkning.
 
## Kvarstående
Visuell slutinspektion, samriktade och godtyckligt riktade krafter, vektorer i allmänhet, dynamiska axel-/etikettkollisioner, exakta figuretiketter med MathML, bredare granskning av integralinsättningar och förenklingar, accelerationens separata riktningstecken i fler fall, stabila källfigur-ID och återanvändning av faktiska lektionsfigurer, formell oberoende SymPy-kontroll, metod- och källgodkännande, serverbindning, kursintegration och säkerhetsgranskning. Figurerna får inte beskrivas som färdiga för undervisning. Övriga figurtyper avvisas uttryckligen.
