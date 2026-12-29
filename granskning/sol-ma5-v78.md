# Sol till Luna · Talteori den 16–23 februari 2027

## Källkarta före arbetet

Jämför lärarens NaTe23 2.1, PDF 260209/10/11/13, 260216, med textversionerna 240208/09/12/14 och tidigare film- och räknekontroll i projektets granskning/ma5-11-14-talteori.md. PDF-texten bekräftar alla fyra intervall och 2138. Behåll 114 dagar enligt PDF, de aktuella datumen i planeringen och uppdraget i NOKflex på minst tre av fem nivåer. Lägg ingen bedömningsuppgift i repetitionen.

|Pass och NOKflex|Bevara bild för bild|Metodtrogen vidareutveckling|
|---|---|---|
|11 · 2101–2114|1–2 delare och multiplar via 14, 3 entydighet och ettan, 4 sex regler, 5 faktorpar och bevis, 6 först 4 och 9 i 15 732, 7 pröva 107, 8–9 arbete och mål|Synliggör varför testgränsen ingår med ett kvadrattal.|
|12 · 2115–2127|1–2 faktorer och multipler, 3 SGF/SGD för 48 och 60, 4 relativt prima, 5 MGM, 6–7 käpphästar och GeoGebra, 8–9 arbete och mål|Matcha en faktor i taget och se precis var produkterna börjar skilja sig.|
|13 · 2128–2150|1–2 differens och rest, 3 lagar med bevis, 4–5 symboler och byte av representant, 6 siffersumma, 7 jämn exponent, 8 transitivitet, 9–10 vecka och klocka samt 2138, 11–12 arbete och mål|Skilj start från förflyttning. Jämför samma rest med annan start.|
|14 · 2153–2166|1–2 ental och utvecklad form, 3–4 baserna, 5 till bas tio, 6–7 högsta användbara potens först, 8–9 arbete, gemensamt exempel och mål|Bygg siffrorna i 769 i ordning. Behåll nollans plats och kontrollera baklänges.|

## Genomförande och kontroll mot arbetsordern

Arbetsgren från 98af6bb. Källkartan ovan utgår från originalens läsbara text, nedslag i transkriptionerna och den äldre detaljerade filmkontrollen. Astras bildvisa order kompletterar kartan. Sol har inte spelat om filmerna eller haft inloggad tillgång till NOKflex.

|Lektion|Nya steg och kontrollräkning|Jaflas aktiva bilder och mål|
|---|---|---|
|11|Jämför 3 och 5 med kvadratroten ur 15. Testa också 49 som har sitt enda primtal precis på gränsen. Fördjupa med 121. Återkoppla entydighet även när 12:s faktorer byter ordning. Produkten av 4, 9, 19 och 23 är 15 732. Inget av 2, 3, 5 och 7 delar 107.|1–8, 22 mål. Börja med villkoret i uppgiften och skilj delbarhet från division.|
|12|Tre steg ger en produkt per matchning med delprodukterna 2, 4 och 12. För MGM räknas omatchade 2, 2 och 5 dessutom. 240 delat med 48 respektive 60 ger 5 och 4. En gemensam tid på 720 s ger 8, 9 och 12 varv. Pröva även varför summan 230 inte räcker.|1–6 och 8, 22 mål. På bild 7 vilar Jafla under simuleringen.|
|13|Efter 112 dagar är startdagen kvar. Två steg ger onsdag. Efter 996 timmar visar klockan 1 igen. Fyra timmar senare visar den 5. Behåll elevernas egna steg runt urtavlan. I bevisen pekar guiden på hundratalens bidrag, jämnheten och minustecknet före den andra parentesen.|1–11, 32 mål. Fördjupa genom att ändra exponentens paritet eller cykelns start.|
|14|Tabell, siffra och kvarvarande värde visas samtidigt. För bas åtta återstår 257, 1, 1 och 0. För sexton återstår 1, 1 och 0. Kontrollera 512 + 256 + 1 respektive 768 + 1. Pröva sedan 768 själv. Rättat MA5-14-6-NOLLA. När mellanliggande nolla stryks blir värdet 64 + 32 + 1 = 97.|1–8, 22 mål. Återkoppla entalets plats och börja med största användbara potensen.|
|23 februari|Fyra specifika frågor före öppning. Samma datum, ämnen och lektionslänkar. Veckokoll och extra tid orörda.|Ingen ny lektion.|

Alla fyra slutbilder behåller egna kontroller. Inga nya visningssteg på dem. De sju modellerna är frivilliga före fullständig lösning, med stabila steg och återställning. Inget tidsstyrt förlopp införs. I faktorparen används även understrykning, i veckocykeln en ram.

## Belägg till Luna

- Strukturkontrollen `python3 .github/qa/lesson-standard.py` godkänd. Jämförelse med identisk kapitelkopia i Sol45 före förändringen gav samma bild-id, länkar, bevismärkning, sammanfattningsrubriker och alternativ. Alla 261 tidigare MathML-uttryck har kvar sin text och ordning, 24 tillagda. Chromium jämförde synliga MathML-uttryck, tabeller, figurer, länkar, knappar och svarsrubriker för alla 39 bilder före och efter, med stängda och öppnade svar samt alla befintliga alternativ. Ingen skillnad för dessa objekt utanför tilläggen. På 23 februari öppnades de fyra punkterna en i taget. Kontroll av exklusiv öppning efter webbläsarens toggle-händelse och alla länkmål godkänd.
- `node ma5/kapitel-2/qa/talteori.cjs` godkänd för alla fyra lektioner. Chromium, 390×844, 768×900, 1280×800 och 1920×1080, ordinarie och klassrum. Även ursprungliga knappar för primtal och baser, varvtider 0, 40, 60, 720 och 1 440 sekunder samt klockans alla tolv steg och återställning.
- `node ma5/kapitel-2/qa/talsteg.cjs` godkänd i Chromium och WebKit. Samma storlekar och lägen, alla steg, tidigare rader, faktormarkeringar, positionssiffror, veckodagar, omstart, bildbyte och tangentbord. Alla 98 mål unika inom sin bild och synliga med tillhörande svar öppna. Första WebKit-provet på filadress stoppades av åtkomst mellan ramarna. Samma lokala material på gemensamt ursprung fungerade i båda motorerna. En delad HTTP-server avbröt också ett omprov. Testet använder därför egna lokala filer på ett gemensamt testursprung som standard och kan köras med BASE satt till serverns adress.
- Visuellt granskat kontaktkartor från de sju modellerna vid öppning, andra steget och slutet i samtliga bredder, bland annat mobil i båda lägen. Nollans rättelse läst i renderad lösning vid 1280. Jaflas varning när en lokal fil inte är synkad hade först otillräcklig kontrast. Ny vit bakgrund kontrollerad i samma vy. Se gemensamt protokoll för själva pekningen, fokus, animationer, synk och slutgranskning. Lokal testning belägger inte publicering eller elevresultat.
