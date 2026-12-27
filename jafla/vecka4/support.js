'use strict';
const rawModels={"fission": ["Atomkärna, neutron och skillnaden mellan kärna och elektronhölje.", "En neutron kan tas upp av en tung kärna. Kärnan kan då klyvas och frigöra neutroner som kan fortsätta processen.", "Varför är jonisation inte samma sak som fission?", "Jonisation ändrar elektronhöljet. Fission delar själva atomkärnan."], "chain": ["Följ en händelse till dess möjliga fortsättningar.", "En kedjereaktion fortsätter bara om frigjorda neutroner ger nya klyvningar. Neutroner kan också absorberas på andra sätt eller lämna systemet.", "Varför räcker det inte att räkna alla frigjorda neutroner som nya klyvningar?", "Inte varje neutron träffar en lämplig kärna och orsakar fission. En enkel tillväxtmodell måste därför skiljas från en verklig reaktor."], "reactor": ["Neutroner kan bromsas, absorberas eller lämna området.", "Moderatorn bromsar neutroner, styrstavar absorberar dem och kylmediet transporterar energi. Dessa tre funktioner ska inte blandas ihop.", "Varför behövs kylning efter stopp?", "Radioaktiva sönderfall avger eftervärme även när kedjereaktionen stoppats."], "fusion": ["Positiva laddningar repellerar och massa är inte samma sak som energi.", "Lätta kärnor måste komma mycket nära för att bindas genom den starka växelverkan. I fusion till mer bundna kärnor kan en minskning av vilomassan motsvara frigjord energi.", "Varför är hög temperatur inte samma sak som att repulsionen upphör?", "Temperaturen beskriver partiklarnas rörelse. Kärnornas positiva laddning och därmed repulsion finns kvar."], "mass": ["Massor före och efter måste avse samma antal partiklar och samma massenheter.", "Börja med den balanserade reaktionen. Subtrahera den sammanlagda massan efter från den före. En positiv massdefekt ger frigjord energi genom mass–energirelationen.", "Varför kan atomsmassor ibland användas fast reaktionen gäller kärnor?", "Om antalet elektroner är lika på båda sidor förkortas deras massbidrag bort. Annars måste elektronernas bidrag hanteras uttryckligt."], "imaging": ["Källa, växelverkan och detektor är tre olika delar.", "Beskriv signalens hela väg. Röntgen och CT använder strålning utifrån; PET och gammakamera registrerar strålning från kroppen; MR bygger på signaler i magnetfält.", "Hur kan två metoder avbilda samma kroppsdel men mäta olika saker?", "De kan använda olika signaler och olika växelverkan. Bildens kontrast beror på vad just den metoden mäter."], "xray": ["Röntgenfotoner kan dämpas olika mycket i olika material.", "En röntgenbild är en projektion: detektorn mäter den strålning som passerar längs olika vägar genom kroppen. Tätare eller mer absorberande områden ger annan signal.", "Varför kan strukturer på olika djup överlagras?", "En projektion summerar information längs en strålgång och ger därför inte automatiskt separata djup."], "ct": ["En projektion skiljer inte automatiskt alla djup åt.", "CT kombinerar många röntgenprojektioner från olika riktningar. Rekonstruktionen använder skillnaderna mellan projektionerna för att beräkna snitt.", "Varför hjälper fler riktningar?", "En struktur överlagras på olika sätt när riktningen ändras. Flera projektioner begränsar var strukturen kan finnas."], "mr": ["Magnetfält och radiofrekventa signaler skiljer sig från röntgen.", "MR använder starkt magnetfält och radiofrekventa pulser. Signaler från atomkärnor i olika miljöer ger information som kan byggas till en bild.", "Varför kallas inte radiosignalen joniserande röntgen?", "Radiofrekventa fotoner har mycket lägre energi än röntgenfotoner. MR använder en annan signalprincip."], "pet": ["Positron och elektron är olika partiklar; en foton är inte en elektron.", "En positron kan annihilera med en elektron. I den idealiserade PET-modellen bildas två gammafotoner i nära motsatta riktningar. Sammanträffande registrering begränsar var händelsen kan ha skett.", "Är antalet utsända fotoner alltid lika med antalet registrerade signaler?", "Nej. Fotoner kan växelverka, lämna mätområdet eller inte registreras av detektorn."], "gamma": ["Strålningens riktning och signalens ursprung behöver skiljas åt.", "Ett spårämne i kroppen avger gamma. Kollimatorn framför detektorn begränsar vilka riktningar som släpps igenom så att signalerna kan lokaliseras.", "Vad är priset för riktningsurvalet?", "Många fotoner stoppas. Riktningsinformation fås på bekostnad av antalet registreringar."], "treatment": ["Absorberad energi kan påverka materia.", "Jämför var olika strålslag lämnar energi längs sin väg. Fysikmodellen visar principer för energideposition och avgränsar inte en individuell behandling.", "Varför räcker total utsänd energi inte för att beskriva lokal dos?", "Man behöver veta hur mycket energi som faktiskt absorberas i en viss massa."], "dose": ["Energi mäts i joule och massa i kilogram.", "Absorberad dos är absorberad energi per massa. Ekvivalent dos väger dessutom strålslaget med lektionsbeteckningen för strålningsviktfaktorn. Skilj enheterna gray och sievert åt.", "Samma energi absorberas i halva massan. Vad händer med absorberad dos?", "Den fördubblas eftersom energin delas med en hälften så stor massa."], "generator": ["Magnetiskt flöde beskriver fält genom en yta.", "Spänning induceras när flödet genom spolen ändras. En jämn rotation i homogent magnetfält kan ge sinusformad spänning. Vinkeln i flödet mäts mot ytans normal.", "Kan stort konstant flöde ge inducerad spänning i en stilla spole?", "Nej. Det är förändringen av flödet som ger induktion."], "phase": ["Grafens höjd och grafens lutning beskriver olika saker.", "Flödet är som störst när dess ändringstakt är noll. Spänningen följer i stället flödets negativa ändringstakt. Följ samma tidpunkt i båda graferna.", "När kan spänningen vara stor fast flödet just är noll?", "När flödet passerar noll är dess ändringstakt som störst i sinusgeneratorn."], "period": ["En period är en hel upprepning; hertz betyder per sekund.", "Frekvens räknar perioder per sekund. Periodtid är tiden för en period. De är därför varandras inverser; amplituden är en separat egenskap.", "Om frekvensen fördubblas, vad händer med periodtiden?", "Den halveras. Två gånger så många perioder ska rymmas under samma tid."], "rms": ["En resistors effekt beror på spänningen i kvadrat.", "Effektivvärdet är den likspänning som ger samma medelvärda effekt i samma resistor. För sinusform fås effektivvärdet genom att dela toppvärdet med roten ur två. Medelspänning noll innebär därför inte medeleffekt noll.", "Varför får negativ spänning ändå ge positiv uppvärmning?", "Effekten innehåller spänningen i kvadrat och blir positiv för båda tecknen."], "spectrum": ["Våglängd och frekvens är olika storheter.", "I vakuum rör sig elektromagnetiska vågor med samma ljushastighet. Skillnader i frekvens och våglängd delar in spektrumet i olika områden.", "Vad betyder kortare våglängd vid samma hastighet?", "Fler vågperioder passerar per sekund, alltså högre frekvens."], "wave": ["En svängning upprepas i tid och en våg har också utbredning i rum.", "En vågfront samlar punkter i samma fas. Överlagring, interferens och diffraktion kan beskrivas med vågor; energibyte kan samtidigt kräva fotonbeskrivning.", "Varför är en vågfront inte en enda partikels bana?", "Den är en samling samtidiga punkter med samma fas, inte en linje som visar en viss partikels rörelse."], "wavelength": ["Prefixen nano och tera samt division med enheten meter.", "Hastigheten är sträckan per period gånger antal perioder per sekund. Vid byte av material består frekvensen, medan hastighet och våglängd kan ändras.", "Om våglängden halveras i samma medium, vad händer med frekvensen?", "Den fördubblas när hastigheten är oförändrad."], "intensity": ["Effekt är energi per tid och area mäts i kvadratmeter.", "Intensitet är effekt per area. För en ideal punktkälla utan absorption sprids effekten över sfärer vars area växer med avståndets kvadrat.", "Varför ger dubbelt avstånd bara en fjärdedel av intensiteten?", "Sfärens area blir fyra gånger större. Samma effekt fördelas då över fyra gånger så stor yta."], "polar": ["En tvärvåg svänger vinkelrätt mot sin utbredning.", "Polarisation beskriver svängningsriktningen. Ett idealiskt filter väljer en sådan riktning. Två korsade ideala filter släpper därför inte igenom ljuset från det första filtret.", "Ändrar ett polarisationsfilter frekvensen i denna modell?", "Nej. Det väljer svängningsriktning och ändrar den genomsläppta intensiteten, inte ljusets frekvens."], "height": ["Sinus är motstående katet dividerad med hypotenusan i en rätvinklig triangel.", "Rita en höjd så att en rätvinklig deltriangel uppstår. Identifiera hypotenusan och vinkeln. Lös därefter ut höjden ur sinusdefinitionen.", "Kan en höjd hamna utanför den ursprungliga triangeln?", "Ja, i en trubbig triangel kan höjdfoten ligga på en sidlinjes förlängning. Man måste då läsa vinkeln i rätt deltriangel."], "sine": ["Sidans lilla bokstav hör till motstående vinkels stora bokstav.", "Sinussatsen jämför en sida med sinus för dess motstående vinkel. Skriv de två paren först, lös sedan ut den sökta storheten. Använd grader och kontrollera vinkelsumman.", "Kan man vända båda kvoterna i sinussatsen?", "Ja, om båda vänds konsekvent och sidorna hör till sina motstående vinklar."], "ssa": ["Höjd, sinus och att tre positiva vinklar måste summera till en halv cirkel.", "Vid spetsig A jämförs a med höjden och b. Två möjliga lägen kan finnas. Vid trubbig A måste a vara längre än b. En cirkelträff bakom A ger ingen triangel på rätt stråle.", "Varför räcker inte att cirkeln skär hela linjen två gånger?", "Hörnet måste ligga på den givna strålen och ge en triangel med positiva vinklar. En träff bakom A är inte ett nytt giltigt fall."], "angles": ["Arcus ger en huvudvinkel och supplementvinklar har samma sinus.", "Lös ut sinusvärdet och beräkna den första vinkeln. Pröva därefter supplementvinkeln. För varje kandidat ska den tredje vinkeln bli positiv.", "Kan supplementvinkeln alltid behållas?", "Nej. Om den tillsammans med den givna vinkeln når eller överstiger en halv cirkel finns ingen återstående positiv vinkel."], "cosine": ["Kvadrering, positiv rot och en vinkel mellan två sidor.", "Sidan mot den mellanliggande vinkeln får sin kvadrat från cosinussatsen. Beräkna hela högerledet före roten och välj positiv längd.", "Vad händer med korrektionstermen när vinkeln är trubbig?", "Cosinus är negativ, så termen som subtraheras blir negativ och bidrar i praktiken positivt till sidans kvadrat."], "inverse": ["Triangelolikheten och arcus i gradläge.", "Lös ut cosinus för vinkeln från cosinussatsen. Sätt in sidorna i rätt ordning, beräkna kvoten och använd arccos. En giltig triangel ger ett cosinusvärde mellan minus ett och ett.", "Vad kontrollerar du om räknaren inte kan ta arccos?", "Kontrollera triangelolikheten, tecken och nämnaren. Ett tal utanför det tillåtna intervallet kan inte vara cosinus för en verklig vinkel."], "right": ["Pythagoras sats och cosinus för rät vinkel.", "Cosinussatsens extra term innehåller cosinus för den mellanliggande vinkeln. Vid rät vinkel försvinner den och Pythagoras återstår.", "Varför är Pythagoras ett specialfall?", "Cosinussatsen gäller även allmänna trianglar. Pythagoras fås när den mellanliggande vinkeln är rät."], "proof": ["Pythagoras i två deltrianglar och kvadreringsregeln för en parentes.", "Uttryck samma höjds kvadrat från två håll. Likställ och utveckla parentesen med hela dubbla produkten. Ersätt projektionen med dess cosinussamband.", "Vilket tecken måste följas extra noga för trubbig vinkel?", "Den positiva hjälplängdens koppling till negativ cosinus. Geometrin avgör om basdelarna adderas eller subtraheras."], "perm": ["Multiplikationsprincipen och olika platser.", "Välj ett föremål i taget utan återläggning. Antalet val minskar med ett för varje plats. När alla föremål ordnas fås fakultet.", "Varför minskar antalet val?", "Ett redan placerat föremål kan inte väljas igen."], "partial": ["Fakultet och att ordningen skiljer utfallen åt.", "För k olika roller bland n personer räknas bara de k första valen. Fakultetskvoten förkortar bort de oanvända faktorerna. Här är n antalet olika tillgängliga personer eller föremål och k antalet roller eller platser som används. Båda är heltal; k är minst noll och högst n.", "Varför ska man inte ordna alla n personer när bara k roller finns?", "Ordningar av de personer som inte får någon roll ändrar inte utfallet och skulle därför dubbelräknas."], "zero": ["En tom uppsättning är också en möjlig uppsättning.", "Det finns precis ett sätt att inte placera något. Det ger värdet på noll fakultet och håller fakultetsregeln konsekvent.", "Hur passar noll fakultet med att välja alla?", "När alla föremål har valts finns en enda tom återstod. Ingen extra ordningsmöjlighet ska tillkomma."], "identical": ["Tillfällig märkning kan skilja lika föremål åt.", "Räkna först alla märkta ordningar. Dividera sedan med fakulteten för varje grupp identiska föremål, eftersom byten inom gruppen inte syns.", "Varför räcker det inte att bara dividera med antalet lika bokstäver?", "Det är alla deras inbördes ordningar som räknats flera gånger, och de är fakultetsmånga."], "roles": ["Samma två personer kan bilda ett par eller få olika roller.", "Beskriv vad som gör ett utfall nytt. Ett handskakningspar saknar ordning, medan olika roller gör personernas placering betydelsefull.", "Vilken fråga avgör om ordningen spelar roll?", "Blir utfallet annorlunda om de valda byter plats eller roll?"], "comb": ["Permutationer räknar ordnade val.", "Välj en grupp utan upprepning och utan ordning. Dividera antalet ordnade val med antalet inbördes ordningar i varje vald grupp. Här är n antalet tillgängliga olika föremål och k antalet som väljs. Båda är heltal; k är minst noll och högst n.", "Varför delas med fakulteten för gruppstorleken?", "Varje grupp har just så många inbördes ordningar, och alla beskriver samma grupp."], "symmetry": ["En vald del och dess komplement bestämmer varandra.", "Att välja vilka som är med är samma informationsval som att välja vilka som inte är med. Därför blir de två kombinationstalen lika.", "Varför är kopplingen entydig?", "När den ena delgruppen är bestämd finns bara en möjlig återstående delgrupp."], "cases": ["Additionsprincipen kräver åtskilda fall.", "Beskriv tillåtna fall så att varje grupp hör till exakt ett fall. Räkna inom fallen och addera därefter deras antal.", "Vad behöver visas innan antalen adderas?", "Fallen ska täcka alla tillåtna utfall och inte överlappa."], "groupchoice": ["Kombinationer inom ett gruppval och multiplikationsprincipen mellan val.", "Räkna hur många delval som finns i varje ursprungsgrupp. Multiplicera när varje tillåtet första val kan kombineras med alla aktuella andra val.", "När får man inte bara multiplicera två oberoende antal?", "När ett tidigare val ändrar vilka eller hur många fortsättningar som är tillåtna utan att detta redan ingår i antalen."], "event": ["Ett utfall är ett enskilt resultat.", "En händelse är en mängd utfall. Komplementet består av de utfall som inte ingår. Vid likformiga utfall jämförs antal gynnsamma med antal möjliga.", "Kan en händelse innehålla flera utfall?", "Ja. Exempelvis kan händelsen jämnt resultat innehålla flera olika tärningsutfall."], "coins": ["Oberoende försök och multiplikationsprincipen.", "Multiplicera längs varje fullständig väg i trädet. Addera sannolikheter för olika fullständiga vägar som uppfyller villkoret.", "Varför får hela vägar adderas?", "Två olika fullständiga utfallsföljder kan inte inträffa samtidigt i samma försök."], "sampling": ["Utan återläggning kan ett föremål inte väljas igen.", "Bestäm först om du räknar ordnade dragningar eller grupper. Använd samma modell för alla möjliga och alla gynnsamma utfall.", "Varför kan man inte blanda gruppantal i täljaren med ordnade antal i nämnaren?", "Samma fysiska urval skulle då ha räknats olika många gånger och kvoten skulle bli fel."], "method": ["Ordning och repetition är två olika egenskaper.", "Besvara de två frågorna var för sig. Ordning och repetition ger potens, ordning utan repetition ger permutation, ingetdera ger kombination och repetition utan ordning ger kombination med repetition.", "Kan en situation ha repetition utan ordning?", "Ja. En fördelning av flera glasskulor på smaker kan ha upprepade smaker utan att kulornas ordning spelar roll."], "repeat": ["Typer kan förekomma flera gånger utan att ordningen på enskilda val spelar roll.", "Representera k val med markeringar och använd n minus ett avdelare mellan n typer. Välj markeringarnas platser bland samtliga markeringar och avdelare. Här är n antalet olika typer och k antalet val. n är ett positivt heltal och k ett heltal från noll och uppåt. Samma typ får återkomma, så k får vara större än n.", "Varför är tomma grupper tillåtna?", "En typ behöver inte väljas. Två intilliggande avdelare kan därför betyda noll val av en viss typ."], "round": ["Olika utfallsmodeller kan identifiera rotationer men behålla speglingar.", "Fixera en person som referens och ordna de övriga runt bordet. Det räknar bort rotationer men inte spegelvända ordningar.", "Varför ska man inte också dela med två utan ett extra villkor?", "Spegelvändningar är fortfarande olika enligt den angivna modellen. De får bara identifieras om det uttryckligen ingår i definitionen av samma utfall."], "poker": ["En femkortshand är en grupp av olika kort.", "Räkna alla händer utan ordning. För gynnsamma händer väljs valörer och färger i separata steg; kontrollera att ingen hand räknas flera gånger.", "Varför väljs en annan valör för paret i en kåk?", "Triss och par måste ha olika valörer. Annars beskriver urvalet inte en kåk."], "review": ["Återkalla det som redan behandlats och förklara begreppen med egna ord.", "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper.", "Vad kan du återkalla utan att titta?", "Jämför ditt eget försök med genomgången efter kontrollen."]};
const J15Models={};
for(const [id,[prior,explain,challenge,answer]] of Object.entries(rawModels))J15Models[id]={prior,explain,summary:explain,challenge,answer,topic:null};
const formulas={mass:eq(I('E'),I('Δm')+P(I('c'),N(2))),dose:eq(I('D'),F(I('E'),I('m')))+eq(I('H'),S('w','R')+I('D')),generator:eq(I('Φ'),I('B')+I('A')+I('cos')+I('θ')),period:eq(I('T'),F(N(1),I('f'))),rms:eq(S('U','eff'),F('<mover>'+I('U')+O('^')+'</mover>',root(N(2)))),wavelength:eq(I('v'),I('λ')+I('f')),intensity:eq(I('I'),F(I('P'),I('A'))),height:eq(I('h'),I('b')+I('sin')+I('A')),sine:eq(F(I('a'),I('sin')+I('A')),F(I('b'),I('sin')+I('B'))),cosine:eq(P(I('c'),N(2)),P(I('a'),N(2))+O('+')+P(I('b'),N(2))+O('−')+N(2)+I('a')+I('b')+I('cos')+I('C')),comb:eq(bin(I('n'),I('k')),F(fact(I('n')),fact(I('k'))+fact(R(I('n')+O('−')+I('k'))))),partial:eq(I('P')+R(O('(')+I('n')+O(',')+I('k')+O(')')),F(fact(I('n')),fact(R(I('n')+O('−')+I('k'))))),repeat:eq(I('N'),bin(R(I('n')+O('+')+I('k')+O('−')+N(1)),I('k')))};
for(const [id,formula]of Object.entries(formulas))J15Models[id].formula=formula;
const J15Slides={
  "fusion": [
    {
      "index": 0,
      "title": "Klyvning eller sammanslagning?",
      "model": "fission",
      "practiceTopic": 0,
      "focus": "Jämför vad som händer med kärnorna: delas en tung kärna eller förenas lätta kärnor? Skilj kärnreaktion från förändring i elektronhöljet.",
      "protected": false,
      "support": {
        "stages": [
          "Atomkärna, neutron och skillnaden mellan kärna och elektronhölje.",
          "Jämför vad som händer med kärnorna: delas en tung kärna eller förenas lätta kärnor? Skilj kärnreaktion från förändring i elektronhöljet.",
          "En neutron kan tas upp av en tung kärna. Kärnan kan då klyvas och frigöra neutroner som kan fortsätta processen."
        ]
      }
    },
    {
      "index": 1,
      "title": "Tre mål för lektionen",
      "model": "fusion",
      "practiceTopic": 3,
      "focus": "Knyt de tre målen till kärnornas förändring, kedjereaktionens fortsättning och energins ursprung. Förklara ett samband i taget.",
      "protected": false,
      "support": {
        "stages": [
          "Positiva laddningar repellerar och massa är inte samma sak som energi.",
          "Knyt de tre målen till kärnornas förändring, kedjereaktionens fortsättning och energins ursprung. Förklara ett samband i taget.",
          "Lätta kärnor måste komma mycket nära för att bindas genom den starka växelverkan. I fusion till mer bundna kärnor kan en minskning av vilomassan motsvara frigjord energi."
        ]
      }
    },
    {
      "index": 2,
      "title": "Fission – en kärna kan klyvas",
      "model": "fission",
      "practiceTopic": 0,
      "focus": "Följ neutronen fram till klyvningen. Identifiera nya neutroner och skilj dem från de lättare kärnorna.",
      "protected": false,
      "support": {
        "stages": [
          "Atomkärna, neutron och skillnaden mellan kärna och elektronhölje.",
          "Följ neutronen fram till klyvningen. Identifiera nya neutroner och skilj dem från de lättare kärnorna.",
          "En neutron kan tas upp av en tung kärna. Kärnan kan då klyvas och frigöra neutroner som kan fortsätta processen."
        ]
      },
      "concepts": [
        {
          "term": "Fission",
          "aliases": [
            "kärnklyvning"
          ],
          "definition": "En tung kärna klyvs till lättare kärnor. Neutroner kan frigöras.",
          "question": "Vad kan sätta i gång nästa klyvning?"
        }
      ]
    },
    {
      "index": 3,
      "title": "Digital demo – när växer en kedjereaktion?",
      "model": "chain",
      "practiceTopic": 1,
      "focus": "Räkna bara de neutroner som faktiskt orsakar en ny klyvning. Jämför antalet klyvningar i två led bredvid varandra.",
      "protected": false,
      "support": {
        "stages": [
          "Peka på en klyvning. Följ var och en av neutronerna som lämnar den.",
          "Räkna bara de neutroner som faktiskt orsakar en ny klyvning. Jämför antalet klyvningar i två led bredvid varandra.",
          "Om varje klyvning ger en ny fortsätter kedjan i samma takt i modellen. Välj nu ett läge där den avtar och förklara vad som hänt med neutronerna."
        ],
        "challenge": "En kamrat säger att dubbelt så många klyvningar i nästa led betyder dubbelt så stor energi per klyvning. Hur kan du pröva påståendet?",
        "answer": "Jämför ett led med en klyvning och ett med två. Varje klyvning ger fortfarande ungefär 200 MeV i modellen. Två ger tillsammans ungefär 400 MeV. Det är summan som fördubblas."
      },
      "concepts": [
        {
          "term": "Kedjereaktion",
          "aliases": [
            "kedja"
          ],
          "definition": "Neutroner från en klyvning kan orsaka nya klyvningar.",
          "question": "Hur kan kedjan fortsätta utan att växa?"
        }
      ]
    },
    {
      "index": 4,
      "title": "Kontrollerad kedjereaktion i ett kärnkraftverk",
      "model": "reactor",
      "practiceTopic": 2,
      "focus": "Håll isär moderatorns bromsning, styrstavarnas absorption och kylningens energitransport. Eftervärme kan finnas kvar när kedjereaktionen stoppats.",
      "protected": false,
      "support": {
        "stages": [
          "Neutroner kan bromsas, absorberas eller lämna området.",
          "Håll isär moderatorns bromsning, styrstavarnas absorption och kylningens energitransport. Eftervärme kan finnas kvar när kedjereaktionen stoppats.",
          "Moderatorn bromsar neutroner, styrstavar absorberar dem och kylmediet transporterar energi. Dessa tre funktioner ska inte blandas ihop."
        ]
      },
      "concepts": [
        {
          "term": "Moderator",
          "aliases": [
            "bromsa neutroner"
          ],
          "definition": "Moderatorn bromsar snabba neutroner så att de lättare kan orsaka klyvning i en termisk reaktor.",
          "question": "Vad ändras hos neutronen?"
        },
        {
          "term": "Styrstavar",
          "aliases": [
            "styrstav"
          ],
          "definition": "Styrstavar absorberar neutroner. Färre kan då orsaka nya klyvningar.",
          "question": "Hur skiljer sig detta från moderatorns uppgift?"
        }
      ]
    },
    {
      "index": 5,
      "title": "Varifrån kommer solens energi?",
      "model": "fusion",
      "practiceTopic": 3,
      "focus": "Solens energi har samband med fusion mellan lätta kärnor. Det är kärnornas bindning och skillnaden i massa som är avgörande, inte kemisk förbränning.",
      "protected": false,
      "support": {
        "stages": [
          "Positiva laddningar repellerar och massa är inte samma sak som energi.",
          "Solens energi har samband med fusion mellan lätta kärnor. Det är kärnornas bindning och skillnaden i massa som är avgörande, inte kemisk förbränning.",
          "Lätta kärnor måste komma mycket nära för att bindas genom den starka växelverkan. I fusion till mer bundna kärnor kan en minskning av vilomassan motsvara frigjord energi."
        ]
      },
      "concepts": [
        {
          "term": "Fusion",
          "aliases": [
            "kärnsammanslagning"
          ],
          "definition": "Lätta kärnor bildar en tyngre kärna. Energi kan frigöras när den sammanlagda vilomassan minskar.",
          "question": "Vad hindrar två positiva kärnor från att komma nära?"
        }
      ]
    },
    {
      "index": 6,
      "title": "Digital demo – kan deuteriumkärnorna mötas?",
      "model": "fusion",
      "practiceTopic": 3,
      "focus": "Jämför det minsta avståndet i de båda försöken. Med större rörelseenergi kan kärnorna komma närmare trots den elektriska repulsionen.",
      "protected": false,
      "support": {
        "stages": [
          "Peka på de två positiva kärnorna. Vilken kraft motverkar att de kommer nära varandra?",
          "Jämför det minsta avståndet i de båda försöken. Med större rörelseenergi kan kärnorna komma närmare trots den elektriska repulsionen.",
          "På mycket kort avstånd kan den starka växelverkan binda kärnorna. Kör om försöket och beskriv vad som händer före och efter det närmaste mötet."
        ],
        "challenge": "Visar det lyckade försöket att varje möte med hög energi ger fusion?",
        "answer": "Nej. Modellen visar ett möjligt förlopp. Den visar varken hur ofta kärnorna kommer tillräckligt nära eller hur ofta ett sådant möte ger fusion."
      },
      "concepts": [
        {
          "term": "Repulsion",
          "aliases": [
            "elektrisk repulsion"
          ],
          "definition": "Två positivt laddade kärnor stöter bort varandra.",
          "question": "Hur påverkar rörelseenergin hur nära de kan komma?"
        }
      ]
    },
    {
      "index": 7,
      "title": "Beräkna energin vid fusion",
      "model": "mass",
      "practiceTopic": 4,
      "focus": "Lägg ihop helium-3-atomens och neutronens massor innan du subtraherar hela summan från massan före. De två elektronerna på varje sida tar ut varandra.",
      "protected": false,
      "support": {
        "stages": [
          {
            "text": "Skriv massan före som två deuteriumatomers massa. Beräkna summan med alla decimaler kvar.",
            "math": "<math display=\"block\"><mrow><msub><mi>m</mi><mtext>före</mtext></msub><mo>=</mo><mn>2</mn><mo>·</mo><mn>2,014102</mn><mi mathvariant=\"normal\">u</mi></mrow></math><math display=\"block\"><mrow><msub><mi>m</mi><mtext>före</mtext></msub><mo>=</mo><mn>4,028204</mn><mi mathvariant=\"normal\">u</mi></mrow></math>"
          },
          {
            "text": "Skriv massan efter som summan av helium-3-atomens och neutronens massa.",
            "math": "<math display=\"block\"><mrow><msub><mi>m</mi><mtext>efter</mtext></msub><mo>=</mo><mo>(</mo><mn>3,016029</mn><mo>+</mo><mn>1,008665</mn><mo>)</mo><mi mathvariant=\"normal\">u</mi></mrow></math><math display=\"block\"><mrow><msub><mi>m</mi><mtext>efter</mtext></msub><mo>=</mo><mn>4,024694</mn><mi mathvariant=\"normal\">u</mi></mrow></math>"
          },
          {
            "text": "Kontrollera att två elektroner finns på båda sidor när atommassorna används. De tar ut varandra."
          },
          {
            "text": "Subtrahera massan efter från massan före. Masskillnaden blir positiv.",
            "math": "<math display=\"block\"><mrow><mi>Δ</mi><mi>m</mi><mo>=</mo><msub><mi>m</mi><mtext>före</mtext></msub><mo>−</mo><msub><mi>m</mi><mtext>efter</mtext></msub></mrow></math><math display=\"block\"><mrow><mi>Δ</mi><mi>m</mi><mo>=</mo><mn>0,003510</mn><mi mathvariant=\"normal\">u</mi></mrow></math>"
          },
          {
            "text": "Använd sambandet mellan massa och energi. En massenhet gånger ljushastigheten i kvadrat motsvarar ungefär 931,5 MeV.",
            "math": "<math display=\"block\"><mrow><mi>E</mi><mo>=</mo><mi>Δ</mi><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></mrow></math><math display=\"block\"><mrow><mn>1</mn><mi mathvariant=\"normal\">u</mi><msup><mi>c</mi><mn>2</mn></msup><mo>≈</mo><mn>931,5</mn><mi mathvariant=\"normal\">MeV</mi></mrow></math>"
          },
          {
            "text": "Multiplicera och avrunda sist. Energin som frigörs i denna reaktion är ungefär 3,27 MeV.",
            "math": "<math display=\"block\"><mrow><mi>E</mi><mo>≈</mo><mn>0,003510</mn><mo>·</mo><mn>931,5</mn><mi mathvariant=\"normal\">MeV</mi></mrow></math><math display=\"block\"><mrow><mi>E</mi><mo>≈</mo><mn>3,27</mn><mi mathvariant=\"normal\">MeV</mi></mrow></math>"
          }
        ],
        "challenge": "Masstalen ger fyra på båda sidor. Varför blir den frigjorda energin ändå inte noll?",
        "answer": "Masstalet räknar nukleoner. Det anger inte den exakta massan i u. Jämför de båda summorna med alla decimaler kvar. Bindningen förändras, så samma antal nukleoner kan ge olika sammanlagd vilomassa."
      },
      "concepts": [
        {
          "term": "Massdefekt",
          "aliases": [
            "masskillnad"
          ],
          "definition": "I beräkningen tar vi hela massan före minus hela massan efter reaktionen.",
          "question": "Vilka massor ska stå i den andra summan?"
        }
      ]
    },
    {
      "index": 8,
      "title": "Grupparbete – uppgifter 974–987",
      "model": "mass",
      "practiceTopic": 4,
      "focus": "Välj först om uppgiften handlar om reaktionstyp, neutroner eller energiberäkning. Vid energiberäkning behövs en tydlig skillnad mellan massan före och efter.",
      "protected": false,
      "support": {
        "stages": [
          "Massor före och efter måste avse samma antal partiklar och samma massenheter.",
          "Välj först om uppgiften handlar om reaktionstyp, neutroner eller energiberäkning. Vid energiberäkning behövs en tydlig skillnad mellan massan före och efter.",
          "Börja med den balanserade reaktionen. Subtrahera den sammanlagda massan efter från den före. En positiv massdefekt ger frigjord energi genom mass–energirelationen."
        ]
      }
    },
    {
      "index": 9,
      "title": "Avslut – tre mål och läxan",
      "model": "review",
      "practiceTopic": 0,
      "focus": "Återkalla lektionens tre mål med egna ord innan du gör självkontrollen. Kontrollera sedan vad som återstår i bokarbetet.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Återkalla lektionens tre mål med egna ord innan du gör självkontrollen. Kontrollera sedan vad som återstår i bokarbetet.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    }
  ],
  "medical": [
    {
      "index": 0,
      "title": "Hur kan vi se inuti kroppen?",
      "model": "imaging",
      "practiceTopic": 0,
      "focus": "Fråga var signalen börjar: utanför kroppen, i kroppen eller som en signal i magnetfält? Den skillnaden gör metoderna lättare att hålla isär.",
      "protected": false,
      "support": {
        "stages": [
          "Källa, växelverkan och detektor är tre olika delar.",
          "Fråga var signalen börjar: utanför kroppen, i kroppen eller som en signal i magnetfält? Den skillnaden gör metoderna lättare att hålla isär.",
          "Beskriv signalens hela väg. Röntgen och CT använder strålning utifrån; PET och gammakamera registrerar strålning från kroppen; MR bygger på signaler i magnetfält."
        ]
      }
    },
    {
      "index": 1,
      "title": "Tre mål för lektionen",
      "model": "imaging",
      "practiceTopic": 0,
      "focus": "Knyt varje metod till signalens ursprung och vad detektorn mäter. Skilj också bilddiagnostik från behandling.",
      "protected": false,
      "support": {
        "stages": [
          "Källa, växelverkan och detektor är tre olika delar.",
          "Knyt varje metod till signalens ursprung och vad detektorn mäter. Skilj också bilddiagnostik från behandling.",
          "Beskriv signalens hela väg. Röntgen och CT använder strålning utifrån; PET och gammakamera registrerar strålning från kroppen; MR bygger på signaler i magnetfält."
        ]
      }
    },
    {
      "index": 2,
      "title": "Röntgen – från elektroner till en 2D-bild",
      "model": "xray",
      "practiceTopic": 0,
      "focus": "Elektroner bromsas i röntgenröret. Fotonerna passerar kroppen och dämpas olika mycket i olika vävnader innan detektorn ger en projektion.",
      "protected": false,
      "support": {
        "stages": [
          "Röntgenfotoner kan dämpas olika mycket i olika material.",
          "Elektroner bromsas i röntgenröret. Fotonerna passerar kroppen och dämpas olika mycket i olika vävnader innan detektorn ger en projektion.",
          "En röntgenbild är en projektion: detektorn mäter den strålning som passerar längs olika vägar genom kroppen. Tätare eller mer absorberande områden ger annan signal."
        ]
      },
      "concepts": [
        {
          "term": "Röntgen",
          "aliases": [
            "röntgenstrålning"
          ],
          "definition": "Fotonerna dämpas olika mycket i olika vävnader. Detektorn registrerar de fotoner som kommer igenom.",
          "question": "Varför syns benen i handen?"
        }
      ]
    },
    {
      "index": 3,
      "title": "CT – många röntgenbilder blir snitt",
      "model": "ct",
      "practiceTopic": 0,
      "focus": "Följ röntgenstrålarna från två olika vinklar i CT-figuren. Det som överlappar i en riktning kan skiljas åt i en annan.",
      "protected": false,
      "support": {
        "stages": [
          "Tänk dig att två ben ligger bakom varandra sett från ett håll.",
          "Följ röntgenstrålarna från två olika vinklar i CT-figuren. Det som överlappar i en riktning kan skiljas åt i en annan.",
          "Datorn kombinerar många projektioner till snitt. Förklara nu för dig själv vad en enda projektion saknar."
        ],
        "challenge": "Vad är skillnaden mellan att upprepa samma projektion och att ta en ny vinkel?",
        "answer": "Flera mätningar från samma håll kan minska slumpmässiga variationer, men strukturerna överlappar fortfarande. En ny vinkel ger annan information om deras lägen."
      },
      "concepts": [
        {
          "term": "Datortomografi",
          "aliases": [
            "CT",
            "DT"
          ],
          "definition": "Många röntgenprojektioner från olika håll används för att beräkna snittbilder.",
          "question": "Vad tillför en ny vinkel?"
        }
      ]
    },
    {
      "index": 4,
      "title": "MR – magnetfält och radiovågor",
      "model": "mr",
      "practiceTopic": 1,
      "focus": "Börja med magnetfältet och därefter radiopulsen och signalen. MR behöver inte joniserande röntgenstrålning för denna signal.",
      "protected": false,
      "support": {
        "stages": [
          "Magnetfält och radiofrekventa signaler skiljer sig från röntgen.",
          "Börja med magnetfältet och därefter radiopulsen och signalen. MR behöver inte joniserande röntgenstrålning för denna signal.",
          "MR använder starkt magnetfält och radiofrekventa pulser. Signaler från atomkärnor i olika miljöer ger information som kan byggas till en bild."
        ]
      },
      "concepts": [
        {
          "term": "Magnetresonanstomografi",
          "aliases": [
            "MR",
            "magnetkamera"
          ],
          "definition": "I ett magnetfält påverkas vätekärnor av radiopulser. En mottagare registrerar radiosignalen från dem.",
          "question": "Behövs joniserande strålning?"
        }
      ]
    },
    {
      "index": 5,
      "title": "PET – positroner och två gammafotoner",
      "model": "pet",
      "practiceTopic": 2,
      "focus": "Vid annihilation med en elektron bildas i modellen två gammafotoner. Följ dem åt nästan motsatta håll fram till detektorringen.",
      "protected": false,
      "support": {
        "stages": [
          "Börja inne i kroppen. Spårämnet kan sända ut en positron. Vad möter den?",
          "Vid annihilation med en elektron bildas i modellen två gammafotoner. Följ dem åt nästan motsatta håll fram till detektorringen.",
          "Markera de två nästan samtidiga träffarna. Dra en linje mellan dem. Visa två möjliga platser längs linjen för samma par av träffar."
        ],
        "challenge": "Om fotonerna sänds ut samtidigt och den ena kommer fram tidigare, vilken detektor ligger närmast händelsen?",
        "answer": "Den som registrerar först, om vi antar samma fart, raka banor och inga mätfel. Den kortare vägen tar kortare tid. Utan tidsuppgiften har vi bara linjen."
      },
      "concepts": [
        {
          "term": "PET",
          "aliases": [
            "positronemissionstomografi"
          ],
          "definition": "Vid annihilation bildas två gammafotoner som kan registreras parvis i en detektorring.",
          "question": "Vad visar linjen mellan träffarna?"
        },
        {
          "term": "Annihilation",
          "aliases": [
            "positron"
          ],
          "definition": "En positron möter en elektron. I vår modell bildas två gammafotoner.",
          "question": "Vilka partiklar når PET-detektorerna?"
        }
      ]
    },
    {
      "index": 6,
      "title": "Gammakamera – gamma från kroppen",
      "model": "gamma",
      "practiceTopic": 3,
      "focus": "Följ en gammafoton mot kollimatorn. Bara vissa riktningar släpps igenom. En enda sådan träff kan registreras.",
      "protected": false,
      "support": {
        "stages": [
          "Både PET och gammakamera använder spårämnen. Börja med det som händer precis före detektorn.",
          "Följ en gammafoton mot kollimatorn. Bara vissa riktningar släpps igenom. En enda sådan träff kan registreras.",
          "Rita en pil mot kameran och två pilar mot PET-ringen. Förklara med egna ord varför PET behöver koppla ihop två träffar."
        ],
        "challenge": "Om kollimatorn tas bort kan fler fotoner nå kameran. Blir det då lättare att se varifrån de kom?",
        "answer": "Nej. Fotoner från fler riktningar kan träffa samma del av detektorn. Fler träffar ersätter inte den information om riktning som kollimatorn gav."
      },
      "concepts": [
        {
          "term": "Gammakamera",
          "aliases": [
            "skintigrafi"
          ],
          "definition": "Enskilda gammafotoner från ett spårämne registreras efter att de passerat en kollimator.",
          "question": "Vad är annorlunda vid PET?"
        },
        {
          "term": "Kollimator",
          "aliases": [
            "kollimatorn"
          ],
          "definition": "Kollimatorn släpper igenom fotoner från utvalda riktningar.",
          "question": "Vad förlorar man om alla riktningar släpps igenom?"
        }
      ]
    },
    {
      "index": 7,
      "title": "Strålbehandling – vart tar energin vägen?",
      "model": "treatment",
      "practiceTopic": 4,
      "focus": "Jämför hur mycket energi som avges före, i och efter målområdet. Protonernas topp ligger nära slutet av deras räckvidd.",
      "protected": false,
      "support": {
        "stages": [
          "Markera målets djup i figuren. Följ sedan en kurva i taget.",
          "Jämför hur mycket energi som avges före, i och efter målområdet. Protonernas topp ligger nära slutet av deras räckvidd.",
          "Byt måldjup och jämför igen. Vid en dosberäkning behöver du den absorberade energin och massan som tog emot den."
        ],
        "challenge": "Två områden får samma absorberade dos. Måste de ha tagit upp lika mycket energi?",
        "answer": "Nej. Dosen anger energi per kilogram. Om ett område har dubbelt så stor massa krävs dubbelt så mycket absorberad energi för samma dos."
      },
      "concepts": [
        {
          "term": "Braggtopp",
          "aliases": [
            "protonbehandling"
          ],
          "definition": "Protoner avger mycket energi nära slutet av sin räckvidd.",
          "question": "På vilket djup ligger toppen i modellen?"
        },
        {
          "term": "Absorberad dos",
          "aliases": [
            "dos",
            "gray",
            "Gy"
          ],
          "definition": "Absorberad energi per kilogram mäts i gray.",
          "question": "Vad händer med dosen om samma energi fördelas över dubbelt så stor massa?"
        }
      ]
    },
    {
      "index": 8,
      "title": "Interaktiv bilddemo – pröva alla fem metoderna",
      "model": "imaging",
      "practiceTopic": 0,
      "focus": "Ändra en metod i taget i demonstrationen. Jämför strålkälla, väg genom kroppen och detektor innan du går vidare till nästa metod.",
      "protected": false,
      "support": {
        "stages": [
          "Källa, växelverkan och detektor är tre olika delar.",
          "Ändra en metod i taget i demonstrationen. Jämför strålkälla, väg genom kroppen och detektor innan du går vidare till nästa metod.",
          "Beskriv signalens hela väg. Röntgen och CT använder strålning utifrån; PET och gammakamera registrerar strålning från kroppen; MR bygger på signaler i magnetfält."
        ]
      }
    },
    {
      "index": 9,
      "title": "Grupparbete – uppgifter 988–998",
      "model": "dose",
      "practiceTopic": 4,
      "focus": "Avgör först om frågan gäller hur bilden uppstår eller hur energi absorberas. Vid dosberäkning skiljs absorberad dos från viktad dos.",
      "protected": false,
      "support": {
        "stages": [
          "Energi mäts i joule och massa i kilogram.",
          "Avgör först om frågan gäller hur bilden uppstår eller hur energi absorberas. Vid dosberäkning skiljs absorberad dos från viktad dos.",
          "Absorberad dos är absorberad energi per massa. Ekvivalent dos väger dessutom strålslaget med lektionsbeteckningen för strålningsviktfaktorn. Skilj enheterna gray och sievert åt."
        ]
      }
    },
    {
      "index": 10,
      "title": "Avslut – tre mål och självkontroll",
      "model": "review",
      "practiceTopic": 0,
      "focus": "Försök själv koppla varje metod till dess signal och funktion. Återkalla målen innan du tittar tillbaka i genomgången.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Försök själv koppla varje metod till dess signal och funktion. Återkalla målen innan du tittar tillbaka i genomgången.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    }
  ],
  "ac": [
    {
      "index": 0,
      "title": "Varför blir spänningen en sinuskurva?",
      "model": "generator",
      "practiceTopic": 0,
      "focus": "Spolens rotation ändrar vinkeln mot magnetfältet. Det ändrar flödet genom spolen och ger en spänning som byter tecken under varvet.",
      "protected": false,
      "support": {
        "stages": [
          "Magnetiskt flöde beskriver fält genom en yta.",
          "Spolens rotation ändrar vinkeln mot magnetfältet. Det ändrar flödet genom spolen och ger en spänning som byter tecken under varvet.",
          "Spänning induceras när flödet genom spolen ändras. En jämn rotation i homogent magnetfält kan ge sinusformad spänning. Vinkeln i flödet mäts mot ytans normal."
        ]
      }
    },
    {
      "index": 1,
      "title": "Vad gör generatorn?",
      "model": "generator",
      "practiceTopic": 0,
      "focus": "Beskriv först vad som rör sig och sedan vad som ändras genom spolen. Ett stort konstant flöde räcker inte för inducerad spänning.",
      "protected": false,
      "support": {
        "stages": [
          "Magnetiskt flöde beskriver fält genom en yta.",
          "Beskriv först vad som rör sig och sedan vad som ändras genom spolen. Ett stort konstant flöde räcker inte för inducerad spänning.",
          "Spänning induceras när flödet genom spolen ändras. En jämn rotation i homogent magnetfält kan ge sinusformad spänning. Vinkeln i flödet mäts mot ytans normal."
        ]
      }
    },
    {
      "index": 2,
      "title": "Störst flöde är inte störst spänning",
      "model": "phase",
      "practiceTopic": 1,
      "focus": "Jämför flödets lutning med spänningen vid samma tidpunkt. Flödets största värde och största ändring inträffar vid olika tider.",
      "protected": false,
      "support": {
        "stages": [
          "Grafens höjd och grafens lutning beskriver olika saker.",
          "Jämför flödets lutning med spänningen vid samma tidpunkt. Flödets största värde och största ändring inträffar vid olika tider.",
          "Flödet är som störst när dess ändringstakt är noll. Spänningen följer i stället flödets negativa ändringstakt. Följ samma tidpunkt i båda graferna."
        ]
      }
    },
    {
      "index": 3,
      "title": "Vad bestämmer växelspänningens graf?",
      "model": "period",
      "practiceTopic": 2,
      "focus": "Skilj grafens höjd från dess bredd. Toppvärdet anger höjd; frekvens och periodtid anger hur tätt perioderna kommer.",
      "protected": false,
      "support": {
        "stages": [
          "En period är en hel upprepning; hertz betyder per sekund.",
          "Skilj grafens höjd från dess bredd. Toppvärdet anger höjd; frekvens och periodtid anger hur tätt perioderna kommer.",
          "Frekvens räknar perioder per sekund. Periodtid är tiden för en period. De är därför varandras inverser; amplituden är en separat egenskap."
        ]
      }
    },
    {
      "index": 4,
      "title": "Negativ spänning ger också värme",
      "model": "rms",
      "practiceTopic": 3,
      "focus": "I en resistor beror den momentana effekten på spänningen i kvadrat. Negativ spänning ger därför också positiv värmeutveckling.",
      "protected": false,
      "support": {
        "stages": [
          "En resistors effekt beror på spänningen i kvadrat.",
          "I en resistor beror den momentana effekten på spänningen i kvadrat. Negativ spänning ger därför också positiv värmeutveckling.",
          "Effektivvärdet är den likspänning som ger samma medelvärda effekt i samma resistor. För sinusform fås effektivvärdet genom att dela toppvärdet med roten ur två. Medelspänning noll innebär därför inte medeleffekt noll."
        ]
      }
    },
    {
      "index": 5,
      "title": "Vad betyder 230V i vägguttaget?",
      "model": "rms",
      "practiceTopic": 3,
      "focus": "Det angivna värdet i ett vanligt växelspänningssammanhang är ett effektivvärde. För sinusform skiljer det sig från det större toppvärdet.",
      "protected": false,
      "support": {
        "stages": [
          "En resistors effekt beror på spänningen i kvadrat.",
          "Det angivna värdet i ett vanligt växelspänningssammanhang är ett effektivvärde. För sinusform skiljer det sig från det större toppvärdet.",
          "Effektivvärdet är den likspänning som ger samma medelvärda effekt i samma resistor. För sinusform fås effektivvärdet genom att dela toppvärdet med roten ur två. Medelspänning noll innebär därför inte medeleffekt noll."
        ]
      }
    },
    {
      "index": 6,
      "title": "Bygg kunskapens karta",
      "model": "generator",
      "practiceTopic": 6,
      "focus": "Knyt induktion, sinuskurva, period och effektivvärde till varandra. Transformatorn är här frivillig fördjupning och bygger också på föränderligt flöde.",
      "protected": false,
      "support": {
        "stages": [
          "Magnetiskt flöde beskriver fält genom en yta.",
          "Knyt induktion, sinuskurva, period och effektivvärde till varandra. Transformatorn är här frivillig fördjupning och bygger också på föränderligt flöde.",
          "Spänning induceras när flödet genom spolen ändras. En jämn rotation i homogent magnetfält kan ge sinusformad spänning. Vinkeln i flödet mäts mot ytans normal."
        ]
      }
    },
    {
      "index": 7,
      "title": "Socrative – Växelström 1",
      "model": "review",
      "practiceTopic": 0,
      "focus": "Gör Socrative själv. Återkalla bara sambandet mellan föränderligt flöde och induktion innan du börjar; Jafla visar inga Socrative-svar.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Gör Socrative själv. Återkalla bara sambandet mellan föränderligt flöde och induktion innan du börjar; Jafla visar inga Socrative-svar.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    },
    {
      "index": 8,
      "title": "Nu använder du boken",
      "model": "rms",
      "practiceTopic": 5,
      "focus": "Sortera givna värden före uträkningen: toppvärde eller effektivvärde, frekvens eller periodtid? Kontrollera sedan att enheterna passar vald storhet.",
      "protected": false,
      "support": {
        "stages": [
          "En resistors effekt beror på spänningen i kvadrat.",
          "Sortera givna värden före uträkningen: toppvärde eller effektivvärde, frekvens eller periodtid? Kontrollera sedan att enheterna passar vald storhet.",
          "Effektivvärdet är den likspänning som ger samma medelvärda effekt i samma resistor. För sinusform fås effektivvärdet genom att dela toppvärdet med roten ur två. Medelspänning noll innebär därför inte medeleffekt noll."
        ]
      }
    },
    {
      "index": 9,
      "title": "Vad kan du lösa utan stöd?",
      "model": "review",
      "practiceTopic": 0,
      "focus": "Återkalla hur grafen, flödets ändring och uppvärmningen hänger ihop innan du besvarar självkontrollen.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Återkalla hur grafen, flödets ändring och uppvärmningen hänger ihop innan du besvarar självkontrollen.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    }
  ],
  "em": [
    {
      "index": 0,
      "title": "Elektromagnetiska vågor",
      "model": "spectrum",
      "practiceTopic": 0,
      "focus": "Elektriska och magnetiska fält kan bilda en våg. I skolans planvågsmodell är fälten vinkelräta mot varandra och mot utbredningsriktningen.",
      "protected": false,
      "support": {
        "stages": [
          "Våglängd och frekvens är olika storheter.",
          "Elektriska och magnetiska fält kan bilda en våg. I skolans planvågsmodell är fälten vinkelräta mot varandra och mot utbredningsriktningen.",
          "I vakuum rör sig elektromagnetiska vågor med samma ljushastighet. Skillnader i frekvens och våglängd delar in spektrumet i olika områden."
        ]
      }
    },
    {
      "index": 1,
      "title": "Våg eller partikel?",
      "model": "wave",
      "practiceTopic": 6,
      "focus": "Välj den beskrivning som passar fenomenet. Interferens och diffraktion beskrivs med vågor, medan energibyte också kan beskrivas med fotoner.",
      "protected": false,
      "support": {
        "stages": [
          "En svängning upprepas i tid och en våg har också utbredning i rum.",
          "Välj den beskrivning som passar fenomenet. Interferens och diffraktion beskrivs med vågor, medan energibyte också kan beskrivas med fotoner.",
          "En vågfront samlar punkter i samma fas. Överlagring, interferens och diffraktion kan beskrivas med vågor; energibyte kan samtidigt kräva fotonbeskrivning."
        ]
      }
    },
    {
      "index": 2,
      "title": "Ljusintensitet",
      "model": "intensity",
      "practiceTopic": 3,
      "focus": "Intensitet är effekt per area, inte energin hos en enskild foton. Vid sfärisk spridning fördelas samma effekt över en större yta längre bort.",
      "protected": false,
      "support": {
        "stages": [
          "Effekt är energi per tid och area mäts i kvadratmeter.",
          "Intensitet är effekt per area, inte energin hos en enskild foton. Vid sfärisk spridning fördelas samma effekt över en större yta längre bort.",
          "Intensitet är effekt per area. För en ideal punktkälla utan absorption sprids effekten över sfärer vars area växer med avståndets kvadrat."
        ]
      }
    },
    {
      "index": 3,
      "title": "Våglängd, frekvens och hastighet",
      "model": "wavelength",
      "practiceTopic": 1,
      "focus": "Skilj lägesavstånd mellan vågtoppar från tid mellan toppar. Frekvens, våglängd och utbredningshastighet kopplas ihop med vågsambandet.",
      "protected": false,
      "support": {
        "stages": [
          "Prefixen nano och tera samt division med enheten meter.",
          "Skilj lägesavstånd mellan vågtoppar från tid mellan toppar. Frekvens, våglängd och utbredningshastighet kopplas ihop med vågsambandet.",
          "Hastigheten är sträckan per period gånger antal perioder per sekund. Vid byte av material består frekvensen, medan hastighet och våglängd kan ändras."
        ]
      }
    },
    {
      "index": 4,
      "title": "Vad visar att ljus har vågegenskaper?",
      "model": "wave",
      "practiceTopic": 6,
      "focus": "Undersök hur överlagring, interferens och diffraktion kan förstås med vågfronter. Att två ljusstrålar kan passera varandra utesluter inte fotonbeskrivningen.",
      "protected": false,
      "support": {
        "stages": [
          "En svängning upprepas i tid och en våg har också utbredning i rum.",
          "Undersök hur överlagring, interferens och diffraktion kan förstås med vågfronter. Att två ljusstrålar kan passera varandra utesluter inte fotonbeskrivningen.",
          "En vågfront samlar punkter i samma fas. Överlagring, interferens och diffraktion kan beskrivas med vågor; energibyte kan samtidigt kräva fotonbeskrivning."
        ]
      }
    },
    {
      "index": 5,
      "title": "Två ytterligare vågegenskaper",
      "model": "polar",
      "practiceTopic": 5,
      "focus": "Polarisation beskriver svängningsriktning. Vid övergång till ett material kan hastighet och våglängd ändras medan frekvensen består.",
      "protected": false,
      "support": {
        "stages": [
          "En tvärvåg svänger vinkelrätt mot sin utbredning.",
          "Polarisation beskriver svängningsriktning. Vid övergång till ett material kan hastighet och våglängd ändras medan frekvensen består.",
          "Polarisation beskriver svängningsriktningen. Ett idealiskt filter väljer en sådan riktning. Två korsade ideala filter släpper därför inte igenom ljuset från det första filtret."
        ]
      }
    },
    {
      "index": 6,
      "title": "Vilka frekvenser har synligt ljus?",
      "model": "wavelength",
      "practiceTopic": 1,
      "focus": "Gör om nanometer till meter före beräkningen. Kortare vakuumvåglängd motsvarar högre frekvens.",
      "protected": false,
      "support": {
        "stages": [
          "Prefixen nano och tera samt division med enheten meter.",
          "Gör om nanometer till meter före beräkningen. Kortare vakuumvåglängd motsvarar högre frekvens.",
          "Hastigheten är sträckan per period gånger antal perioder per sekund. Vid byte av material består frekvensen, medan hastighet och våglängd kan ändras."
        ]
      }
    },
    {
      "index": 7,
      "title": "Tre våglängder – tre frekvenser",
      "model": "wavelength",
      "practiceTopic": 1,
      "focus": "Använd samma ljushastighet i samtliga tre beräkningar. Byt bara den givna våglängden och håll isär hertz och terahertz.",
      "protected": false,
      "support": {
        "stages": [
          "Prefixen nano och tera samt division med enheten meter.",
          "Använd samma ljushastighet i samtliga tre beräkningar. Byt bara den givna våglängden och håll isär hertz och terahertz.",
          "Hastigheten är sträckan per period gånger antal perioder per sekund. Vid byte av material består frekvensen, medan hastighet och våglängd kan ändras."
        ]
      }
    },
    {
      "index": 8,
      "title": "Socrative och bokarbete",
      "model": "review",
      "practiceTopic": 1,
      "focus": "Gör Socrative själv och följ sedan bokuppgifterna. Återkalla vågsambandet och definitionen av intensitet utan att öppna ett facit.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Gör Socrative själv och följ sedan bokuppgifterna. Återkalla vågsambandet och definitionen av intensitet utan att öppna ett facit.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    },
    {
      "index": 9,
      "title": "Vad kan du nu?",
      "model": "review",
      "practiceTopic": 1,
      "focus": "Pröva att förklara sambandet mellan våglängd och frekvens samt vad intensitet betyder innan du gör självkontrollen.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Pröva att förklara sambandet mellan våglängd och frekvens samt vad intensitet betyder innan du gör självkontrollen.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    }
  ],
  "sine": [
    {
      "index": 0,
      "title": "Kan vi räkna utan en rät vinkel?",
      "model": "sine",
      "practiceTopic": 1,
      "focus": "En allmän triangel behöver inte ha en rät vinkel. Börja med att markera vilken sida som ligger mot vilken vinkel.",
      "protected": false,
      "support": {
        "stages": [
          "Sidans lilla bokstav hör till motstående vinkels stora bokstav.",
          "En allmän triangel behöver inte ha en rät vinkel. Börja med att markera vilken sida som ligger mot vilken vinkel.",
          "Sinussatsen jämför en sida med sinus för dess motstående vinkel. Skriv de två paren först, lös sedan ut den sökta storheten. Använd grader och kontrollera vinkelsumman."
        ]
      },
      "questions": [
        {
          "label": "Hur hittar jag motstående sida?",
          "prompt": "Hur hittar jag motstående sida?",
          "steps": [
            "Peka på vinkeln A i figuren.",
            "Följ blicken tvärs över triangeln till sidan som inte rör A.",
            "Vilken sida ligger på samma sätt mittemot B?"
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 1,
      "title": "En höjd – två sätt att räkna den",
      "model": "height",
      "practiceTopic": 0,
      "focus": "I deltriangeln vid A ligger h mittemot A och b är hypotenusan. Vid B är a hypotenusan. Skriv först respektive kvot.",
      "protected": false,
      "support": {
        "stages": [
          "Sinus är motstående katet dividerad med hypotenusan i en rätvinklig triangel.",
          "I deltriangeln vid A ligger h mittemot A och b är hypotenusan. Vid B är a hypotenusan. Skriv först respektive kvot.",
          "Rita en höjd så att en rätvinklig deltriangel uppstår. Identifiera hypotenusan och vinkeln. Lös därefter ut höjden ur sinusdefinitionen."
        ]
      },
      "questions": [
        {
          "label": "Varför är b hypotenusa här?",
          "prompt": "Varför är b hypotenusa här?",
          "steps": [
            "Titta bara på deltriangeln vid A.",
            "Höjden är kateten mittemot A. Sidan b är mittemot den räta vinkeln, alltså hypotenusan.",
            "Byt till deltriangeln vid B. Vilken sida blir hypotenusa där?"
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 2,
      "title": "Sinussatsen",
      "model": "sine",
      "practiceTopic": 1,
      "focus": "Dividera båda höjduttrycken med ab: b förkortas till vänster och a till höger. Först därefter paras a med A. Vänd alla tre kvoter samtidigt.",
      "protected": false,
      "support": {
        "stages": [
          "Sidans lilla bokstav hör till motstående vinkels stora bokstav.",
          "Dividera båda höjduttrycken med ab: b förkortas till vänster och a till höger. Först därefter paras a med A. Vänd alla tre kvoter samtidigt.",
          "Sinussatsen jämför en sida med sinus för dess motstående vinkel. Skriv de två paren först, lös sedan ut den sökta storheten. Använd grader och kontrollera vinkelsumman."
        ]
      },
      "questions": [
        {
          "label": "Varför står a under sin A när höjden var b sin A?",
          "prompt": "Varför står a under sin A när höjden var b sin A?",
          "steps": [
            "Vi har två uttryck för samma höjd: b sin A och a sin B.",
            "Dividera båda uttrycken med ab. Till vänster förkortas b och till höger förkortas a.",
            "Kvar blir sin A/a = sin B/b. Försök själv skriva första raden utan hjälp."
          ],
          "requiresAttempt": false
        },
        {
          "label": "Får jag vända bara ett bråk?",
          "prompt": "Får jag vända bara ett bråk?",
          "steps": [
            "Två lika stora positiva tal har lika stora inverser.",
            "Vänd båda kvoterna samtidigt.",
            "Vad skulle hända med likheten om du bara vände den ena?"
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 3,
      "title": "Vilken vinkel hör till 4,0 m?",
      "model": "sine",
      "practiceTopic": 4,
      "focus": "Börja med vinkelsumman för C. Först när C är känd har vi paret c och C.",
      "protected": false,
      "support": {
        "stages": [
          "Sidans lilla bokstav hör till motstående vinkels stora bokstav.",
          "Börja med vinkelsumman för C. Först när C är känd har vi paret c och C.",
          "Sinussatsen jämför en sida med sinus för dess motstående vinkel. Skriv de två paren först, lös sedan ut den sökta storheten. Använd grader och kontrollera vinkelsumman."
        ]
      },
      "questions": [
        {
          "label": "Hur får jag ut a?",
          "prompt": "Hur får jag ut a?",
          "steps": [
            "Hitta C med vinkelsumman först.",
            "Ställ upp a/sin A = c/sin C.",
            "Multiplicera båda led med sin A. Skriv nästa rad själv och kontrollera sedan lektionens lösning."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 4,
      "title": "Vilket par ska stå i sinussatsen?",
      "model": "sine",
      "practiceTopic": 1,
      "focus": "Skriv först C från vinkelsumman. Peka på c mittemot C och a mittemot A.",
      "protected": false,
      "support": {
        "stages": [
          "Sidans lilla bokstav hör till motstående vinkels stora bokstav.",
          "Skriv först C från vinkelsumman. Peka på c mittemot C och a mittemot A.",
          "Sinussatsen jämför en sida med sinus för dess motstående vinkel. Skriv de två paren först, lös sedan ut den sökta storheten. Använd grader och kontrollera vinkelsumman."
        ]
      },
      "questions": [
        {
          "label": "Vilken vinkel hör till 7,0 cm?",
          "prompt": "Vilken vinkel hör till 7,0 cm?",
          "steps": [
            "Sidan c ligger mittemot C.",
            "Använd vinkelsumman för C innan den sätts in.",
            "Vilken sida står mittemot A?"
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 5,
      "title": "Se sidan och vinkeln tillsammans",
      "model": "sine",
      "practiceTopic": 4,
      "focus": "A och a är redan kända. Välj paret b och B, utan att räkna C.",
      "protected": false,
      "support": {
        "stages": [
          "Sidans lilla bokstav hör till motstående vinkels stora bokstav.",
          "A och a är redan kända. Välj paret b och B, utan att räkna C.",
          "Sinussatsen jämför en sida med sinus för dess motstående vinkel. Skriv de två paren först, lös sedan ut den sökta storheten. Använd grader och kontrollera vinkelsumman."
        ]
      },
      "questions": [
        {
          "label": "Varför behöver vi inte C?",
          "prompt": "Varför behöver vi inte C?",
          "steps": [
            "A och a är kända. De bildar ett komplett motstående par.",
            "Vinkeln B och den sökta sidan b bildar det andra paret.",
            "Skriv två kvoter med just dessa par."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 6,
      "title": "Socrative 331 – Ma3c Areasats och Sinussatsen1",
      "model": "review",
      "practiceTopic": 1,
      "focus": "Gör Socrative själv. Återkalla hur motstående par känns igen; Jafla ger inga svar till kontrollfrågorna.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Gör Socrative själv. Återkalla hur motstående par känns igen; Jafla ger inga svar till kontrollfrågorna.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    },
    {
      "index": 7,
      "title": "Sinussatsen – uppgifter s. 235",
      "model": "review",
      "practiceTopic": 1,
      "focus": "Använd metoden från genomgången när du arbetar i boken. Gör självkontrollen själv och kontrollera paren och gradläget efteråt.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Använd metoden från genomgången när du arbetar i boken. Gör självkontrollen själv och kontrollera paren och gradläget efteråt.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    }
  ],
  "ambiguous": [
    {
      "index": 0,
      "title": "När ger sinussatsen två fall?",
      "model": "ssa",
      "practiceTopic": 1,
      "focus": "Sinus kan vara samma för en spetsig och en trubbig vinkel. Frågan är vilka av vinklarna som faktiskt ger en triangel med de givna måtten.",
      "protected": false,
      "support": {
        "stages": [
          "Höjd, sinus och att tre positiva vinklar måste summera till en halv cirkel.",
          "Sinus kan vara samma för en spetsig och en trubbig vinkel. Frågan är vilka av vinklarna som faktiskt ger en triangel med de givna måtten.",
          "Vid spetsig A jämförs a med höjden och b. Två möjliga lägen kan finnas. Vid trubbig A måste a vara längre än b. En cirkelträff bakom A ger ingen triangel på rätt stråle."
        ]
      },
      "questions": [
        {
          "label": "Varför kan en annan vinkel ha samma sinus?",
          "prompt": "Varför kan en annan vinkel ha samma sinus?",
          "steps": [
            "Tänk på två punkter på enhetscirkeln med samma höjd.",
            "Spegla i y-axeln. Vinklarna summerar till 180°.",
            "Kontrollera sedan om båda vinklarna ryms i triangeln."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 1,
      "title": "Vrid den motstående sidan",
      "model": "ssa",
      "practiceTopic": 1,
      "focus": "B ska ligga framför A på strålen. Vrid BC kring C utan att ändra a. En träff bakom A eller i A kan inte bilda triangeln.",
      "protected": false,
      "support": {
        "stages": [
          "Höjd, sinus och att tre positiva vinklar måste summera till en halv cirkel.",
          "B ska ligga framför A på strålen. Vrid BC kring C utan att ändra a. En träff bakom A eller i A kan inte bilda triangeln.",
          "Vid spetsig A jämförs a med höjden och b. Två möjliga lägen kan finnas. Vid trubbig A måste a vara längre än b. En cirkelträff bakom A ger ingen triangel på rätt stråle."
        ]
      },
      "questions": [
        {
          "label": "Varför får jag vrida sidan?",
          "prompt": "Varför får jag vrida sidan?",
          "steps": [
            "C ligger fast. Avståndet BC är a i alla tillåtna lägen.",
            "Punkten B kan därför ligga på en cirkel centrerad i C.",
            "Vilka av cirkelns punkter ligger på strålen framför A?"
          ],
          "requiresAttempt": false
        },
        {
          "label": "Varför måste B ligga framför A?",
          "prompt": "Varför måste B ligga framför A?",
          "steps": [
            "Vinkeln A och strålens riktning har låsts.",
            "B bakom A ändrar vinkeln. B i A ger ingen triangel.",
            "Pröva de ogiltiga lägena i modellen."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 2,
      "title": "Når sidan ned till höjden?",
      "model": "height",
      "practiceTopic": 0,
      "focus": "Höjden är minsta avståndet till baslinjen. Vid tangering sammanfaller båda träffarna.",
      "protected": false,
      "support": {
        "stages": [
          "Sinus är motstående katet dividerad med hypotenusan i en rätvinklig triangel.",
          "Höjden är minsta avståndet till baslinjen. Vid tangering sammanfaller båda träffarna.",
          "Rita en höjd så att en rätvinklig deltriangel uppstår. Identifiera hypotenusan och vinkeln. Lös därefter ut höjden ur sinusdefinitionen."
        ]
      },
      "questions": [
        {
          "label": "Varför är höjden gränsen?",
          "prompt": "Varför är höjden gränsen?",
          "steps": [
            "Höjden är det kortaste avståndet till baslinjen.",
            "Om a är kortare än höjden finns ingen träff. Vid lika längd sammanfaller träffarna.",
            "Vad förutsäger du vid a strax större än h?"
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 3,
      "title": "När finns två lägen för B?",
      "model": "ssa",
      "practiceTopic": 1,
      "focus": "För spetsig A och h < a < b ligger båda träffarna framför A. När a = b sammanfaller en med A.",
      "protected": false,
      "support": {
        "stages": [
          "Höjd, sinus och att tre positiva vinklar måste summera till en halv cirkel.",
          "För spetsig A och h < a < b ligger båda träffarna framför A. När a = b sammanfaller en med A.",
          "Vid spetsig A jämförs a med höjden och b. Två möjliga lägen kan finnas. Vid trubbig A måste a vara längre än b. En cirkelträff bakom A ger ingen triangel på rätt stråle."
        ]
      },
      "questions": [
        {
          "label": "Varför räknas inte träffen i A?",
          "prompt": "Varför räknas inte träffen i A?",
          "steps": [
            "Om B sammanfaller med A får basen längden noll.",
            "Då finns ingen triangel med tre olika hörn.",
            "Pröva a = b och sedan a något mindre i modellen."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 4,
      "title": "När vinkeln A är trubbig",
      "model": "ssa",
      "practiceTopic": 1,
      "focus": "Trubbig A innebär att höjdfoten ligger bakom A. Pröva bara träffar framför A.",
      "protected": false,
      "support": {
        "stages": [
          "Höjd, sinus och att tre positiva vinklar måste summera till en halv cirkel.",
          "Trubbig A innebär att höjdfoten ligger bakom A. Pröva bara träffar framför A.",
          "Vid spetsig A jämförs a med höjden och b. Två möjliga lägen kan finnas. Vid trubbig A måste a vara längre än b. En cirkelträff bakom A ger ingen triangel på rätt stråle."
        ]
      },
      "questions": [
        {
          "label": "Varför kan en träff bakom A inte räknas?",
          "prompt": "Varför kan en träff bakom A inte räknas?",
          "steps": [
            "Vinkeln A är trubbig och strålen har en bestämd riktning.",
            "Den streckade förlängningen motsvarar ett annat vinkelläge.",
            "Pröva a = b och a > b, och räkna bara träffar framför A."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 5,
      "title": "Hur många trianglar kan vi få?",
      "model": "ssa",
      "practiceTopic": 1,
      "focus": "Härled tabellraden med figuren innan du tittar på facit.",
      "protected": false,
      "support": {
        "stages": [
          "Höjd, sinus och att tre positiva vinklar måste summera till en halv cirkel.",
          "Härled tabellraden med figuren innan du tittar på facit.",
          "Vid spetsig A jämförs a med höjden och b. Två möjliga lägen kan finnas. Vid trubbig A måste a vara längre än b. En cirkelträff bakom A ger ingen triangel på rätt stråle."
        ]
      },
      "questions": [
        {
          "label": "Hur minns jag fallen?",
          "prompt": "Hur minns jag fallen?",
          "steps": [
            "Börja med spetsig eller trubbig A.",
            "Tänk sedan på avståndet till höjdfoten och A.",
            "Förklara den rad i tabellen du är mest osäker på med modellen."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 6,
      "title": "Bestäm vinkeln C",
      "model": "angles",
      "practiceTopic": 2,
      "focus": "Nu är c den kända sidan mot C. Pröva båda kandidaterna och kontrollera att återstående vinkel B är positiv.",
      "protected": false,
      "support": {
        "stages": [
          "Arcus ger en huvudvinkel och supplementvinklar har samma sinus.",
          "Nu är c den kända sidan mot C. Pröva båda kandidaterna och kontrollera att återstående vinkel B är positiv.",
          "Lös ut sinusvärdet och beräkna den första vinkeln. Pröva därefter supplementvinkeln. För varje kandidat ska den tredje vinkeln bli positiv."
        ]
      },
      "questions": [
        {
          "label": "Hur kan två vinkelförslag ge bara en triangel?",
          "prompt": "Hur kan två vinkelförslag ge bara en triangel?",
          "steps": [
            "Arcsin ger ett huvudvärde och den andra kandidaten är supplementvinkeln.",
            "Subtrahera given A och respektive kandidat C från 180°.",
            "Behåll bara fall där B är strikt positiv."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 7,
      "title": "Socrative 332 – Ma3c Sinussatsen2",
      "model": "review",
      "practiceTopic": 1,
      "focus": "Gör Socrative själv. Återkalla skillnaden mellan linje och stråle och varför en triangel måste ha tre positiva vinklar.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Gör Socrative själv. Återkalla skillnaden mellan linje och stråle och varför en triangel måste ha tre positiva vinklar.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    },
    {
      "index": 8,
      "title": "Arbeta med boken",
      "model": "review",
      "practiceTopic": 1,
      "focus": "Välj övningsfall efter jämförelsen med höjd och sida. Vid självkontrollen ska du göra din egen bedömning utan att öppna ett lösningssteg.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Välj övningsfall efter jämförelsen med höjd och sida. Vid självkontrollen ska du göra din egen bedömning utan att öppna ett lösningssteg.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    }
  ],
  "cosine": [
    {
      "index": 0,
      "title": "Cosinussatsen",
      "model": "cosine",
      "practiceTopic": 0,
      "focus": "Om inget komplett motstående par är känt kan vi behöva cosinussatsen. Förutsäg hur c ändras när C ökar.",
      "protected": false,
      "support": {
        "stages": [
          "Kvadrering, positiv rot och en vinkel mellan två sidor.",
          "Om inget komplett motstående par är känt kan vi behöva cosinussatsen. Förutsäg hur c ändras när C ökar.",
          "Sidan mot den mellanliggande vinkeln får sin kvadrat från cosinussatsen. Beräkna hela högerledet före roten och välj positiv längd."
        ]
      },
      "questions": [
        {
          "label": "Hur vet jag att cosinussatsen behövs?",
          "prompt": "Hur vet jag att cosinussatsen behövs?",
          "steps": [
            "Två sidor och vinkeln mellan dem är kända.",
            "Vi saknar ett helt känt motstående par till sinussatsen.",
            "Vilken sida står mittemot den givna vinkeln?"
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 1,
      "title": "Cosinussatsen i en triangel",
      "model": "cosine",
      "practiceTopic": 0,
      "focus": "Sidan ensam i kvadrat hör till vinkeln i cosinustermen. Vinkeln ligger mellan de två andra sidorna.",
      "protected": false,
      "support": {
        "stages": [
          "Kvadrering, positiv rot och en vinkel mellan två sidor.",
          "Sidan ensam i kvadrat hör till vinkeln i cosinustermen. Vinkeln ligger mellan de två andra sidorna.",
          "Sidan mot den mellanliggande vinkeln får sin kvadrat från cosinussatsen. Beräkna hela högerledet före roten och välj positiv längd."
        ]
      },
      "questions": [
        {
          "label": "Vilken vinkel ska stå i formeln?",
          "prompt": "Vilken vinkel ska stå i formeln?",
          "steps": [
            "Peka på sidan som står ensam i kvadrat.",
            "Följ blicken till vinkeln mittemot sidan.",
            "De två andra sidorna ligger intill den vinkeln."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 2,
      "title": "Bevis när C är spetsig",
      "model": "proof",
      "practiceTopic": 3,
      "focus": "Utveckla (b − p)² till b² − 2bp + p². Minustecknet utanför parentesen påverkar alla tre termer.",
      "protected": false,
      "support": {
        "stages": [
          "Pythagoras i två deltrianglar och kvadreringsregeln för en parentes.",
          "Utveckla (b − p)² till b² − 2bp + p². Minustecknet utanför parentesen påverkar alla tre termer.",
          "Uttryck samma höjds kvadrat från två håll. Likställ och utveckla parentesen med hela dubbla produkten. Ersätt projektionen med dess cosinussamband."
        ]
      },
      "questions": [
        {
          "label": "Hur utvecklar jag parentesen?",
          "prompt": "Hur utvecklar jag parentesen?",
          "steps": [
            "Skriv (b − p)(b − p).",
            "Multiplicera varje term i första parentesen med varje term i andra.",
            "Samla de två korstermerna till −2bp. Kontrollera sedan minustecknet framför hela parentesen."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 3,
      "title": "Bevis när C är trubbig",
      "model": "proof",
      "practiceTopic": 3,
      "focus": "p är en positiv längd. cos C är negativ, så p = −a cos C är positiv. Sätt in detta i +2bp.",
      "protected": false,
      "support": {
        "stages": [
          "Pythagoras i två deltrianglar och kvadreringsregeln för en parentes.",
          "p är en positiv längd. cos C är negativ, så p = −a cos C är positiv. Sätt in detta i +2bp.",
          "Uttryck samma höjds kvadrat från två håll. Likställ och utveckla parentesen med hela dubbla produkten. Ersätt projektionen med dess cosinussamband."
        ]
      },
      "questions": [
        {
          "label": "Varför blir p positiv när cos C är negativ?",
          "prompt": "Varför blir p positiv när cos C är negativ?",
          "steps": [
            "Höjdfoten ligger utanför triangeln. Hjälplängden p är positiv.",
            "Använd cos(180° − C) = −cos C.",
            "När C är trubbig är cos C negativ, så −a cos C är positiv. Följ insättningen i beviset."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 4,
      "title": "När C är rät",
      "model": "right",
      "practiceTopic": 2,
      "focus": "Jämför c² med summan av sidkvadraterna när vinkeln passerar 90°.",
      "protected": false,
      "support": {
        "stages": [
          "Pythagoras sats och cosinus för rät vinkel.",
          "Jämför c² med summan av sidkvadraterna när vinkeln passerar 90°.",
          "Cosinussatsens extra term innehåller cosinus för den mellanliggande vinkeln. Vid rät vinkel försvinner den och Pythagoras återstår."
        ]
      },
      "questions": [
        {
          "label": "Varför återstår Pythagoras sats?",
          "prompt": "Varför återstår Pythagoras sats?",
          "steps": [
            "Sätt vinkeln till 90° i cosinussatsen.",
            "Cosinus för 90° är noll. Hela korrektionstermen försvinner.",
            "Vilket tecken får korrektionstermen för 120°?"
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 5,
      "title": "Hur lång är sidan c?",
      "model": "cosine",
      "practiceTopic": 0,
      "focus": "Beräkna hela högerledet. Roten måste vara positiv eftersom c är en längd.",
      "protected": false,
      "support": {
        "stages": [
          "Kvadrering, positiv rot och en vinkel mellan två sidor.",
          "Beräkna hela högerledet. Roten måste vara positiv eftersom c är en längd.",
          "Sidan mot den mellanliggande vinkeln får sin kvadrat från cosinussatsen. Beräkna hela högerledet före roten och välj positiv längd."
        ]
      },
      "questions": [
        {
          "label": "Varför väljer jag den positiva roten?",
          "prompt": "Varför väljer jag den positiva roten?",
          "steps": [
            "Räkna färdigt högerledet för c².",
            "En längd i en icke-degenererad triangel är positiv.",
            "Jämför också c med sidorna a och b för rimlighetskontroll."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 6,
      "title": "Hur stor är vinkeln C?",
      "model": "inverse",
      "practiceTopic": 1,
      "focus": "Flytta c², dividera med 2ab och använd arccos först när cos C är isolerat.",
      "protected": false,
      "support": {
        "stages": [
          "Triangelolikheten och arcus i gradläge.",
          "Flytta c², dividera med 2ab och använd arccos först när cos C är isolerat.",
          "Lös ut cosinus för vinkeln från cosinussatsen. Sätt in sidorna i rätt ordning, beräkna kvoten och använd arccos. En giltig triangel ger ett cosinusvärde mellan minus ett och ett."
        ]
      },
      "questions": [
        {
          "label": "Hur löser jag ut cos C?",
          "prompt": "Hur löser jag ut cos C?",
          "steps": [
            "Flytta först c² till andra sidan så att termen med cos C kan isoleras.",
            "Dividera sedan båda led med 2ab.",
            "Använd arccos i gradläge först när cos C står ensamt."
          ],
          "requiresAttempt": false
        }
      ]
    },
    {
      "index": 7,
      "title": "Socrative 333 – Ma3c Cosinussatsen1",
      "model": "review",
      "practiceTopic": 0,
      "focus": "Gör Socrative själv. Återkalla vilken vinkel som ligger mellan de två sidorna, utan att slå upp ett svar till kontrollen.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Gör Socrative själv. Återkalla vilken vinkel som ligger mellan de två sidorna, utan att slå upp ett svar till kontrollen.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    },
    {
      "index": 8,
      "title": "Arbeta med boken",
      "model": "review",
      "practiceTopic": 0,
      "focus": "I bokarbetet väljer du uppställning efter vad som är känt: två sidor och mellanliggande vinkel eller tre sidor. Gör självkontrollen först.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "I bokarbetet väljer du uppställning efter vad som är känt: två sidor och mellanliggande vinkel eller tre sidor. Gör självkontrollen först.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    }
  ],
  "permutation": [
    {
      "index": 0,
      "title": "När ordningen spelar roll",
      "model": "perm",
      "practiceTopic": 0,
      "focus": "Fråga om en omkastning ger ett nytt utfall. Vid olika placeringar eller roller spelar ordningen roll.",
      "protected": false,
      "support": {
        "stages": [
          "Multiplikationsprincipen och olika platser.",
          "Fråga om en omkastning ger ett nytt utfall. Vid olika placeringar eller roller spelar ordningen roll.",
          "Välj ett föremål i taget utan återläggning. Antalet val minskar med ett för varje plats. När alla föremål ordnas fås fakultet."
        ]
      }
    },
    {
      "index": 1,
      "title": "Permutationer och fakultet",
      "model": "perm",
      "practiceTopic": 0,
      "focus": "Fakultet räknar ordningar av alla olika föremål. Varje nästa plats har ett färre val.",
      "protected": false,
      "support": {
        "stages": [
          "Multiplikationsprincipen och olika platser.",
          "Fakultet räknar ordningar av alla olika föremål. Varje nästa plats har ett färre val.",
          "Välj ett föremål i taget utan återläggning. Antalet val minskar med ett för varje plats. När alla föremål ordnas fås fakultet."
        ]
      }
    },
    {
      "index": 2,
      "title": "Permutationer av k bland n",
      "model": "partial",
      "practiceTopic": 1,
      "focus": "När bara k platser används ska bara de k första faktorerna vara kvar. De oanvända platsernas fakultet förkortas bort.",
      "protected": false,
      "support": {
        "stages": [
          "Fakultet och att ordningen skiljer utfallen åt.",
          "När bara k platser används ska bara de k första faktorerna vara kvar. De oanvända platsernas fakultet förkortas bort.",
          "För k olika roller bland n personer räknas bara de k första valen. Fakultetskvoten förkortar bort de oanvända faktorerna. Här är n antalet olika tillgängliga personer eller föremål och k antalet roller eller platser som används. Båda är heltal; k är minst noll och högst n."
        ]
      }
    },
    {
      "index": 3,
      "title": "Beräkna P(9,3)",
      "model": "partial",
      "practiceTopic": 1,
      "focus": "Skriv ut de relevanta faktorerna innan du använder räknaren. Kontrollera att antalet faktorer motsvarar antalet roller eller platser.",
      "protected": false,
      "support": {
        "stages": [
          "Fakultet och att ordningen skiljer utfallen åt.",
          "Skriv ut de relevanta faktorerna innan du använder räknaren. Kontrollera att antalet faktorer motsvarar antalet roller eller platser.",
          "För k olika roller bland n personer räknas bara de k första valen. Fakultetskvoten förkortar bort de oanvända faktorerna. Här är n antalet olika tillgängliga personer eller föremål och k antalet roller eller platser som används. Båda är heltal; k är minst noll och högst n."
        ]
      }
    },
    {
      "index": 4,
      "title": "Varför är 0!=1?",
      "model": "zero",
      "practiceTopic": 2,
      "focus": "En tom ordning har exakt en möjlighet. Det gör fakultetssambandet konsekvent också när alla valda föremål används.",
      "protected": false,
      "support": {
        "stages": [
          "En tom uppsättning är också en möjlig uppsättning.",
          "En tom ordning har exakt en möjlighet. Det gör fakultetssambandet konsekvent också när alla valda föremål används.",
          "Det finns precis ett sätt att inte placera något. Det ger värdet på noll fakultet och håller fakultetsregeln konsekvent."
        ]
      }
    },
    {
      "index": 5,
      "title": "Ord med olika och identiska bokstäver",
      "model": "identical",
      "practiceTopic": 3,
      "focus": "Märk tillfälligt lika bokstäver. Se sedan hur många märkta ord som ger samma synliga ord och dividera bort denna dubbelräkning.",
      "protected": false,
      "support": {
        "stages": [
          "Tillfällig märkning kan skilja lika föremål åt.",
          "Märk tillfälligt lika bokstäver. Se sedan hur många märkta ord som ger samma synliga ord och dividera bort denna dubbelräkning.",
          "Räkna först alla märkta ordningar. Dividera sedan med fakulteten för varje grupp identiska föremål, eftersom byten inom gruppen inte syns."
        ]
      }
    },
    {
      "index": 6,
      "title": "Fler kopior: AABBB",
      "model": "identical",
      "practiceTopic": 3,
      "focus": "Byten inom varje grupp av identiska bokstäver ger ingen ny synlig följd. Varje sådan grupp bidrar med sin egen fakultet i nämnaren.",
      "protected": false,
      "support": {
        "stages": [
          "Tillfällig märkning kan skilja lika föremål åt.",
          "Byten inom varje grupp av identiska bokstäver ger ingen ny synlig följd. Varje sådan grupp bidrar med sin egen fakultet i nämnaren.",
          "Räkna först alla märkta ordningar. Dividera sedan med fakulteten för varje grupp identiska föremål, eftersom byten inom gruppen inte syns."
        ]
      }
    },
    {
      "index": 7,
      "title": "Gemensamma stödexempel",
      "model": "roles",
      "practiceTopic": 4,
      "focus": "Handskakningar saknar ordning, men olika dansroller skiljer placeringarna åt. Beskriv utfallen innan du väljer räknesätt.",
      "protected": false,
      "support": {
        "stages": [
          "Samma två personer kan bilda ett par eller få olika roller.",
          "Handskakningar saknar ordning, men olika dansroller skiljer placeringarna åt. Beskriv utfallen innan du väljer räknesätt.",
          "Beskriv vad som gör ett utfall nytt. Ett handskakningspar saknar ordning, medan olika roller gör personernas placering betydelsefull."
        ]
      }
    },
    {
      "index": 8,
      "title": "Räkna i NOKflex",
      "model": "partial",
      "practiceTopic": 1,
      "focus": "I NOKflex ska alla angivna uppgifter göras på minst tre av fem nivåer. Kontrollera först ordning och eventuell dubbelräkning för varje uppgift.",
      "protected": false,
      "support": {
        "stages": [
          "Fakultet och att ordningen skiljer utfallen åt.",
          "I NOKflex ska alla angivna uppgifter göras på minst tre av fem nivåer. Kontrollera först ordning och eventuell dubbelräkning för varje uppgift.",
          "För k olika roller bland n personer räknas bara de k första valen. Fakultetskvoten förkortar bort de oanvända faktorerna. Här är n antalet olika tillgängliga personer eller föremål och k antalet roller eller platser som används. Båda är heltal; k är minst noll och högst n."
        ]
      }
    },
    {
      "index": 9,
      "title": "Kontrollera målen",
      "model": "review",
      "practiceTopic": 0,
      "focus": "Återkalla vad som gör två ordningar olika och varför identiska bokstäver kräver division. Gör självkontrollen på egen hand.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Återkalla vad som gör två ordningar olika och varför identiska bokstäver kräver division. Gör självkontrollen på egen hand.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    }
  ],
  "combination": [
    {
      "index": 0,
      "title": "Startfråga: samma pokerhand?",
      "model": "comb",
      "practiceTopic": 0,
      "focus": "En pokerhand bestäms av vilka kort som ingår, inte i vilken ordning de ligger. Samma grupp ska därför inte räknas flera gånger.",
      "protected": false,
      "support": {
        "stages": [
          "Permutationer räknar ordnade val.",
          "En pokerhand bestäms av vilka kort som ingår, inte i vilken ordning de ligger. Samma grupp ska därför inte räknas flera gånger.",
          "Välj en grupp utan upprepning och utan ordning. Dividera antalet ordnade val med antalet inbördes ordningar i varje vald grupp. Här är n antalet tillgängliga olika föremål och k antalet som väljs. Båda är heltal; k är minst noll och högst n."
        ]
      }
    },
    {
      "index": 1,
      "title": "Från permutation till kombination",
      "model": "comb",
      "practiceTopic": 0,
      "focus": "Utgå från ordnade val och gruppera dem efter vilka personer eller föremål som ingår. Alla inbördes ordningar inom en grupp ska förkortas bort.",
      "protected": false,
      "support": {
        "stages": [
          "Permutationer räknar ordnade val.",
          "Utgå från ordnade val och gruppera dem efter vilka personer eller föremål som ingår. Alla inbördes ordningar inom en grupp ska förkortas bort.",
          "Välj en grupp utan upprepning och utan ordning. Dividera antalet ordnade val med antalet inbördes ordningar i varje vald grupp. Här är n antalet tillgängliga olika föremål och k antalet som väljs. Båda är heltal; k är minst noll och högst n."
        ]
      }
    },
    {
      "index": 2,
      "title": "Antalet kombinationer",
      "model": "comb",
      "practiceTopic": 0,
      "focus": "Kombinationer gäller val utan repetition där ordningen saknar betydelse. Antalet valda får då inte överstiga antalet tillgängliga.",
      "protected": false,
      "support": {
        "stages": [
          "Permutationer räknar ordnade val.",
          "Kombinationer gäller val utan repetition där ordningen saknar betydelse. Antalet valda får då inte överstiga antalet tillgängliga.",
          "Välj en grupp utan upprepning och utan ordning. Dividera antalet ordnade val med antalet inbördes ordningar i varje vald grupp. Här är n antalet tillgängliga olika föremål och k antalet som väljs. Båda är heltal; k är minst noll och högst n."
        ]
      }
    },
    {
      "index": 3,
      "title": "Fredagstaco",
      "model": "comb",
      "practiceTopic": 0,
      "focus": "En uppsättning tillbehör är ett gruppval när ordningen inte ändrar valet. Kontrollera att ett tillbehör inte kan väljas flera gånger i modellen.",
      "protected": false,
      "support": {
        "stages": [
          "Permutationer räknar ordnade val.",
          "En uppsättning tillbehör är ett gruppval när ordningen inte ändrar valet. Kontrollera att ett tillbehör inte kan väljas flera gånger i modellen.",
          "Välj en grupp utan upprepning och utan ordning. Dividera antalet ordnade val med antalet inbördes ordningar i varje vald grupp. Här är n antalet tillgängliga olika föremål och k antalet som väljs. Båda är heltal; k är minst noll och högst n."
        ]
      }
    },
    {
      "index": 4,
      "title": "Symmetrin i praktiken",
      "model": "symmetry",
      "practiceTopic": 1,
      "focus": "Varje vald grupp bestämmer entydigt gruppen som lämnas utanför. Det ger ett sätt att kontrollera samma antal från två håll.",
      "protected": false,
      "support": {
        "stages": [
          "En vald del och dess komplement bestämmer varandra.",
          "Varje vald grupp bestämmer entydigt gruppen som lämnas utanför. Det ger ett sätt att kontrollera samma antal från två håll.",
          "Att välja vilka som är med är samma informationsval som att välja vilka som inte är med. Därför blir de två kombinationstalen lika."
        ]
      }
    },
    {
      "index": 5,
      "title": "Fest: dela upp i fall",
      "model": "cases",
      "practiceTopic": 2,
      "focus": "Dela upp i åtskilda fall med tydliga villkor. Ingen tillåten grupp får saknas eller räknas i mer än ett fall.",
      "protected": false,
      "support": {
        "stages": [
          "Additionsprincipen kräver åtskilda fall.",
          "Dela upp i åtskilda fall med tydliga villkor. Ingen tillåten grupp får saknas eller räknas i mer än ett fall.",
          "Beskriv tillåtna fall så att varje grupp hör till exakt ett fall. Räkna inom fallen och addera därefter deras antal."
        ]
      }
    },
    {
      "index": 6,
      "title": "Gemensamt stöd: uppgift 1158",
      "model": "groupchoice",
      "practiceTopic": 3,
      "focus": "När en grupp ska uppfylla flera urvalskrav räknas delvalen först. Kombinera bara delval som kan ske tillsammans enligt uppgiftens villkor.",
      "protected": false,
      "support": {
        "stages": [
          "Kombinationer inom ett gruppval och multiplikationsprincipen mellan val.",
          "När en grupp ska uppfylla flera urvalskrav räknas delvalen först. Kombinera bara delval som kan ske tillsammans enligt uppgiftens villkor.",
          "Räkna hur många delval som finns i varje ursprungsgrupp. Multiplicera när varje tillåtet första val kan kombineras med alla aktuella andra val."
        ]
      }
    },
    {
      "index": 7,
      "title": "Digital beräkning när talen blir stora",
      "model": "comb",
      "practiceTopic": 0,
      "focus": "Skriv först den kombinatoriska uppställningen. Använd sedan digital beräkning för talvärdet och kontrollera storleksordningen.",
      "protected": false,
      "support": {
        "stages": [
          "Permutationer räknar ordnade val.",
          "Skriv först den kombinatoriska uppställningen. Använd sedan digital beräkning för talvärdet och kontrollera storleksordningen.",
          "Välj en grupp utan upprepning och utan ordning. Dividera antalet ordnade val med antalet inbördes ordningar i varje vald grupp. Här är n antalet tillgängliga olika föremål och k antalet som väljs. Båda är heltal; k är minst noll och högst n."
        ]
      }
    },
    {
      "index": 8,
      "title": "Räkna i NOKflex",
      "model": "comb",
      "practiceTopic": 0,
      "focus": "Gör alla angivna NOKflex-uppgifter på minst tre av fem nivåer. Skriv varför ordning saknar betydelse innan du använder kombinationsformeln.",
      "protected": false,
      "support": {
        "stages": [
          "Permutationer räknar ordnade val.",
          "Gör alla angivna NOKflex-uppgifter på minst tre av fem nivåer. Skriv varför ordning saknar betydelse innan du använder kombinationsformeln.",
          "Välj en grupp utan upprepning och utan ordning. Dividera antalet ordnade val med antalet inbördes ordningar i varje vald grupp. Här är n antalet tillgängliga olika föremål och k antalet som väljs. Båda är heltal; k är minst noll och högst n."
        ]
      }
    },
    {
      "index": 9,
      "title": "Kontrollera målen",
      "model": "review",
      "practiceTopic": 0,
      "focus": "Återkalla skillnaden mellan permutation och kombination och varför komplementval ger samma antal. Gör självkontrollen själv.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Återkalla skillnaden mellan permutation och kombination och varför komplementval ger samma antal. Gör självkontrollen själv.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    }
  ],
  "probability": [
    {
      "index": 0,
      "title": "Startfråga: vilken metod?",
      "model": "method",
      "practiceTopic": 3,
      "focus": "Beskriv ett enda utfall noggrant. Avgör sedan om ordning ändrar utfallet och om samma föremål eller typ får återkomma.",
      "protected": false,
      "support": {
        "stages": [
          "Ordning och repetition är två olika egenskaper.",
          "Beskriv ett enda utfall noggrant. Avgör sedan om ordning ändrar utfallet och om samma föremål eller typ får återkomma.",
          "Besvara de två frågorna var för sig. Ordning och repetition ger potens, ordning utan repetition ger permutation, ingetdera ger kombination och repetition utan ordning ger kombination med repetition."
        ]
      }
    },
    {
      "index": 1,
      "title": "Repetition från Ma1c",
      "model": "event",
      "practiceTopic": 0,
      "focus": "Skilj utfall från händelse: en händelse kan innehålla flera utfall. Komplementet består av alla utfall som inte ingår.",
      "protected": false,
      "support": {
        "stages": [
          "Ett utfall är ett enskilt resultat.",
          "Skilj utfall från händelse: en händelse kan innehålla flera utfall. Komplementet består av alla utfall som inte ingår.",
          "En händelse är en mängd utfall. Komplementet består av de utfall som inte ingår. Vid likformiga utfall jämförs antal gynnsamma med antal möjliga."
        ]
      }
    },
    {
      "index": 2,
      "title": "Två slantsinglingar",
      "model": "coins",
      "practiceTopic": 1,
      "focus": "Följ hela vägar i trädet. Multiplicera längs en väg och addera bara vägar som inte kan inträffa samtidigt.",
      "protected": false,
      "support": {
        "stages": [
          "Oberoende försök och multiplikationsprincipen.",
          "Följ hela vägar i trädet. Multiplicera längs en väg och addera bara vägar som inte kan inträffa samtidigt.",
          "Multiplicera längs varje fullständig väg i trädet. Addera sannolikheter för olika fullständiga vägar som uppfyller villkoret."
        ]
      }
    },
    {
      "index": 3,
      "title": "Två sköna strumpor",
      "model": "sampling",
      "practiceTopic": 2,
      "focus": "Vid dragning utan återläggning ändras innehållet efter varje drag. Om urval räknas som grupper måste både gynnsamma och möjliga räknas som grupper.",
      "protected": false,
      "support": {
        "stages": [
          "Utan återläggning kan ett föremål inte väljas igen.",
          "Vid dragning utan återläggning ändras innehållet efter varje drag. Om urval räknas som grupper måste både gynnsamma och möjliga räknas som grupper.",
          "Bestäm först om du räknar ordnade dragningar eller grupper. Använd samma modell för alla möjliga och alla gynnsamma utfall."
        ]
      }
    },
    {
      "index": 4,
      "title": "Sannolikheten – hela uppställningen",
      "model": "sampling",
      "practiceTopic": 2,
      "focus": "Skriv täljare och nämnare med samma sorts utfall. Likformighet är villkoret för att använda antal gynnsamma delat med antal möjliga.",
      "protected": false,
      "support": {
        "stages": [
          "Utan återläggning kan ett föremål inte väljas igen.",
          "Skriv täljare och nämnare med samma sorts utfall. Likformighet är villkoret för att använda antal gynnsamma delat med antal möjliga.",
          "Bestäm först om du räknar ordnade dragningar eller grupper. Använd samma modell för alla möjliga och alla gynnsamma utfall."
        ]
      }
    },
    {
      "index": 5,
      "title": "Jacobs fyrfältstabell",
      "model": "method",
      "practiceTopic": 3,
      "focus": "Fyrfältstabellen har två oberoende frågor: spelar ordningen roll, och får repetition ske? Bestäm båda innan du väljer formel.",
      "protected": false,
      "support": {
        "stages": [
          "Ordning och repetition är två olika egenskaper.",
          "Fyrfältstabellen har två oberoende frågor: spelar ordningen roll, och får repetition ske? Bestäm båda innan du väljer formel.",
          "Besvara de två frågorna var för sig. Ordning och repetition ger potens, ordning utan repetition ger permutation, ingetdera ger kombination och repetition utan ordning ger kombination med repetition."
        ]
      }
    },
    {
      "index": 6,
      "title": "Med repetition, utan hänsyn till ordning",
      "model": "repeat",
      "practiceTopic": 4,
      "focus": "Utan ordning men med repetition kan samma typ förekomma flera gånger. Markeringar och avdelare skiljer typgrupperna åt även när en grupp är tom.",
      "protected": false,
      "support": {
        "stages": [
          "Typer kan förekomma flera gånger utan att ordningen på enskilda val spelar roll.",
          "Utan ordning men med repetition kan samma typ förekomma flera gånger. Markeringar och avdelare skiljer typgrupperna åt även när en grupp är tom.",
          "Representera k val med markeringar och använd n minus ett avdelare mellan n typer. Välj markeringarnas platser bland samtliga markeringar och avdelare. Här är n antalet olika typer och k antalet val. n är ett positivt heltal och k ett heltal från noll och uppåt. Samma typ får återkomma, så k får vara större än n."
        ]
      }
    },
    {
      "index": 7,
      "title": "Tre personer och tre stolar",
      "model": "round",
      "practiceTopic": 5,
      "focus": "Börja med att bestämma vad som räknas som samma placering. När bara rotationer identifieras kan en person fixeras utan att spegelvänd ordning tas bort.",
      "protected": false,
      "support": {
        "stages": [
          "Olika utfallsmodeller kan identifiera rotationer men behålla speglingar.",
          "Börja med att bestämma vad som räknas som samma placering. När bara rotationer identifieras kan en person fixeras utan att spegelvänd ordning tas bort.",
          "Fixera en person som referens och ordna de övriga runt bordet. Det räknar bort rotationer men inte spegelvända ordningar."
        ]
      }
    },
    {
      "index": 8,
      "title": "Tema Poker",
      "model": "poker",
      "practiceTopic": 6,
      "focus": "Räkna rena femkortshänder utan ordning. Välj valörer och färger i separata steg och håll samma utfallsmodell i nämnaren.",
      "protected": false,
      "support": {
        "stages": [
          "En femkortshand är en grupp av olika kort.",
          "Räkna rena femkortshänder utan ordning. Välj valörer och färger i separata steg och håll samma utfallsmodell i nämnaren.",
          "Räkna alla händer utan ordning. För gynnsamma händer väljs valörer och färger i separata steg; kontrollera att ingen hand räknas flera gånger."
        ]
      }
    },
    {
      "index": 9,
      "title": "Räkna klart i NOKflex",
      "model": "method",
      "practiceTopic": 3,
      "focus": "Gör de angivna NOKflex-uppgifterna på minst tre av fem nivåer. Motivera först räknemetoden innan du beräknar sannolikhet.",
      "protected": false,
      "support": {
        "stages": [
          "Ordning och repetition är två olika egenskaper.",
          "Gör de angivna NOKflex-uppgifterna på minst tre av fem nivåer. Motivera först räknemetoden innan du beräknar sannolikhet.",
          "Besvara de två frågorna var för sig. Ordning och repetition ger potens, ordning utan repetition ger permutation, ingetdera ger kombination och repetition utan ordning ger kombination med repetition."
        ]
      }
    },
    {
      "index": 10,
      "title": "Kontrollera målen",
      "model": "review",
      "practiceTopic": 3,
      "focus": "Återkalla hur ordning, repetition och likformighet styr metoden. Gör sedan självkontrollen utan att öppna en lösning.",
      "protected": true,
      "support": {
        "stages": [
          "Återkalla det som redan behandlats och förklara begreppen med egna ord.",
          "Återkalla hur ordning, repetition och likformighet styr metoden. Gör sedan självkontrollen utan att öppna en lösning.",
          "Gör kontrollfrågan själv innan du öppnar någon hjälp. Här visas bara sammanfattning och förkunskaper."
        ]
      }
    }
  ]
};
