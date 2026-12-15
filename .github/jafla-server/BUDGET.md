# Jafla – lokal, persistent budget för lärarpilot

Utkast, 2026-12-13. Ingen AI-leverantör eller driftsättning är vald. Belopp i testdata är syntetiska heltalsenheter, **inte kronor eller verkliga priser**. Inga elevanrop.

## Driftkontrakt

- Node 22 med `node:sqlite`. SQLite på en beständig privat lokal disk med fungerande lås; inte en temporär containerdisk, nätverksfilsystem eller oberoende databas per instans. Flera processer på samma värd delar samma fil. Vid flera värdar krävs en gemensam transaktionell serverdatabas eller motsvarande.
- Absolut filsökväg utanför GitHub/Pages och webbroten, privat katalog (0700), budgetfil 0600. Skapa databasen en gång genom en behörig operatör. Saknad eller otillgänglig fil ska stoppa modellanrop, aldrig ersättas automatiskt. Säkerhetskopiering och återställning behöver förhindra att en äldre budget återaktiveras och redan bokförda kostnader tappas.
- Provisionering startar med avstängd budget. Inga riktiga anrop förrän verklig autentisering, källgodkännande, begränsningar, dataskyddsgranskning och leverantörens kostnadstak har verifierats. `enable` är endast teknisk aktivering av budgeten; inte godkännande av AI eller elever.
- Transaktion med BEGIN IMMEDIATE reserverar innan leverantören kan anropas. Dygn/månad i Europe/Stockholm (serverns betrodda tid). Begränsning av belopp och antal anrop i båda perioderna. Gemensam rullande 60-sekundersgräns samt tak för samtidiga/okända anrop i samma transaktion, även över processer och omstarter. Begränsning per autentiserad användare och skydd före HTTP-lagret återstår. Okänt utfall och övergivna reservationer belastar senare perioder också tills operatör kan stämma av dem; ingen automatisk återbetalning. Tidsrollback låser piloten. Överskriden reservation låser piloten och håller inne svaret.
- Integrationen i `createPilotGate` tar ett betrott `budgetLedger` via serverkonfiguration. `loadVerifiedPilot` för det vidare. Budgetdatabasens pilotschema är version 2; äldre testdatabaser nekas, och en verklig framtida migration får inte nollställa kostnader. Befintligt minnesläge är enbart för simulering, inte verklig drift. En framtida verklig server måste kräva beständig ledger och neka reservläge. Använd samma konfigurerade reservationsbelopp. Ingen HTTP-server eller klientstyrd budget finns.
- Kontrollen av reserverade enheter är inte ett löfte om leverantörens fakturabelopp. Före skarpa anrop: välj valuta och avrundning uppåt, verifiera pris för modell/input/output/resonemang/bilder/cache, lås tillåtna modeller, maximala token- och bildgränser samt reservationens övre kostnadsgräns; inga automatiska omförsök utan ny reservation. Ta även hänsyn till moms, växelkurs och serverkostnad. Leverantörens egna spärrar är extra försvar, inte ersättning för lokal reservation. Stäm av fakturor; månad här avser reservationstid och är inte automatiskt leverantörens faktureringsperiod.
- Inga elevtexter, fotografier, IP-adresser, API-nycklar eller elevprofiler lagras i budgettabellerna. Bara tekniskt slump-ID, datumperiod, reservationstid för minutgränsen, reserverat/debiterat belopp och status. Behandla även denna tekniska logg som driftinformation med åtkomst- och gallringskontroll. Gallring får inte ta bort oavslutade reservationer eller påverka aktuella gränser; verifierad gallring/arkivering återstår. Värdloggar, API-leverantörens loggar och sekretessavtal ingår ännu inte i denna kontroll.

## Operatörsverktyg (lokalt, aldrig HTTP)

Exempel med syntetiska enheter, ej driftsbeslut:
```sh
umask 077
mkdir -p /private/jafla
node .github/jafla-server/budgetctl.mjs provision /private/jafla/budget.sqlite 100 250 4 8 40 3 2
node .github/jafla-server/budgetctl.mjs show /private/jafla/budget.sqlite
node .github/jafla-server/budgetctl.mjs disable /private/jafla/budget.sqlite
node .github/jafla-server/budgetctl.mjs limits /private/jafla/budget.sqlite 80 250 4 8 40 3 2
```
Ordning: dygnsbelopp, månadsbelopp, dygnsanrop, månadsanrop, reservation per anrop, anrop per rullande minut, högsta antal samtidiga/okända anrop. Ändra gränser endast avstängt, utan att nollställa tidigare kostnader. En global låsning efter övertrassering/tidsrollback kan inte hävas av enable. Avstämningsprocess för okända/pending reservationer och återställning efter låsning måste utformas före drift. Webbaserad administrationsvy återstår.

## Kontroll

`node .github/jafla-server/test-durable-budget.mjs` använder temporära privata databaser och syntetiska anrop, även åtta oberoende processer. Kör också befintliga policy-, pipeline-, käll- och SymPy-tester. Inga externa AI-anrop.
