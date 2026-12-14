# Jafla 1.0 – avgränsad lärarpilot Newtons andra lag

**Aktuell standard:** [Jafla 1.0 – gemensam konstruktörsstandard](../../../jafla/pedagogik/JAFLA-1.0.md) (särskilt sampublicering §7). Nedanstående är historik; den senaste layouten under lektionen ersätter den äldre sidopanelen. Jacob bedömde elevversionen som ganska bra för 1.0 den 14 december. Originalgranskning och alla framtida lektioners innehåll är inte därmed slutattesterade.
Oförändrad lektionskälla ea5ee47871142cd74cf82bffdff52b95b1d4ed80; index ändras endast med två tillgångslänkar. Befintlig elevnavigering, lärobok, mål, PhET och figurer kvar. V7 med exakt filhash (FNV-1a UTF16 4231892058) återanvänd; tre originalposer från PR #538; förbättrad isolering och slidekoppling. Ingen språkmodell eller anrop till Mac, ingen lagring, inga konton. Iframe sandbox allow-scripts utan same-origin, fast lokal källa, CSP connect-src none. Endast numeriskt slideindex över postMessage; validering av avsändare och tillåtna index. Ingen fritext eller foto. Inga uppgiftsnummer används som facit. Vid slutavstämning enbart generell sammanfattning och förkunskapsstöd efter eget försök.
## Källkarta
1 Start: vilofriktion och balanserad kraft.
2 PhET: förutsägelse, resultant och oförändrad massa.
3 Kraftlagen: F_res=ma, riktning, given resultant, rondell.
4 Demon: höger positiv, tryck minus friktion, hela massan.
5 Samma linje: addera/subtrahera, omvandla gram till kg.
6 Vinkelrätt olika: parallellogram, Pythagoras, kraftlagen.
7 Vinkelrätt lika: kvadratens diagonal, oavrundad rot.
8 System: båda massorna och hängande tyngd; byt till vagnen för spännkraft.
9 Bokarbete: s.100–104, 412–425 s.103–104, 413 markerad om klar; hellektionssammanfattning.
10 Individuell avstämning: inga kontrollfrågesvar i Jafla; endast repetitionsstöd.
Nya syntetiska tal och utmaningar använder samma metoder. Originalfilm och PDF inte åtkomliga i denna chatt; de är ännu inte slutgranskade. Ingen slutattest. Ingen allkursutrullning: först lärarens godkännande av pilot, därefter endast undervisning från jullov och framåt enligt planeringar. Inga ändringar på Mac, övriga kurser, gemensamma lektionsskript, serverpilot #554 eller parallella kunskapsgrenar.

Visuell omgranskning efter första sex godkända browserjobb: Fokus överlappade panelen och figuren försvann ur blickfältet vid nästa lösningssteg på mobil. Åtgärdat: Fokus på lektionssidan (dolt i mobilens öppna hjälppanel), figuren flyttas till aktuellt lösningssteg utan att tidigare matematik försvinner, lösningsknapp kvar nära arbetsytan. Ny browser-QA krävs.

WebKit 1280/1920 visade fortsatt överlappsrisk. Fokus-kontrollen döljs därför endast medan Jafla är öppen oavsett skärmbredd, utan att ändra fokusläget; test kräver återställning när panelen stängs.

## 14 december – Jafla under lektionen
Jacob valde en utfällbar panel efter ordinarie lektionsbild och navigering, inte sidopanel eller helskärmsvy. Ordinarie bredd, fokusläge och navigering bevaras på alla skärmar. Isolerad iframe med automatisk innehållshöjd (endast validerat heltal 120–24000 från känd sandboxad ram); ingen fritext, ny nätåtkomst eller lagring. Samma pedagogiska innehåll, ingen ny metod. Testar placering, oförändrad bredd och höjd efter varje lösning i Chromium/WebKit. Originalkällornas tidigare granskningsbegränsning kvarstår.

## Kumulativ lösning enligt Jacobs återkoppling
Uppgiften, givna storheter, startfiguren och alla redan visade lösningssteg ligger kvar. Nästa steg lägger till exakt ett nytt steg med MathML; om figuren ändras tillkommer en ny figur intill det steget, utan att tidigare figurer flyttas eller raderas. Oförändrade figurer dupliceras inte. Ingen automatisk scroll tillbaka till början. Test jämför föregående stegs innehåll före och efter varje klick. Ämnesinnehållet är oförändrat.

## Figur och uträkning hör ihop
Beräkningar grupperas med sin figur: två kolumner på större skärm (14 px mellan dem), en kompakt figur direkt ovanför beräkning på mobil. Samma figur delas av korta sammanhängande steg; vid längre avstånd eller ändrat figurstadium tillkommer en ny lokal figur, och på mobil visas en lokal referens inför ytterligare beräkning. Tidigare figurer och mellanled raderas inte. Diagram begränsas till läsbar storlek, matematik och uppgift oförändrade. QA mäter avstånd och verifierar tidigare steg.
