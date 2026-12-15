# Jafla – beslutad utvecklingsinriktning och lärarpanel
2026-12-13. Plan, inte implementerad drift. Utgår från Jacobs uttryckliga beslut i samtalet.

## Fast inriktning
- Hela första piloten på MacBook Pro M3 Max, 48 GB; 4G/WiFi. M1/PC enbart reservmöjlighet. Ingen hyrd server, inga betalda externa AI-anrop eller automatisk molnreserv.
- oMLX och Qwen3.6-35B-A3B som första kandidater, inte godkänd modell. Verifiera lokalt, offline, mät kvalitet och belastning. 30 frågor som dimensionerande klassbelastning med begränsad parallellism och kö.
- Lokalt läge: ingen ekonomisk dygns- eller månadsgräns. Separera resursbegränsning från tidigare kostnadsledger; bevara kostnadsspärr för ett eventuellt framtida uttryckligen godkänt betalt läge. Ingen elev nekas enbart på grund av en ekonomisk dagsbudget i lokalt läge.
- Automatisk start efter macOS-inloggning, återstart efter krasch, återanslutning efter 4G-avbrott/väckning, privat beständig konfiguration och paus. Före extern åtkomst ska tjänsten förbli stängd vid misslyckad kontroll. Ingen automatisk exponering av modellserver.
- Elevåtkomst först efter säkerhets-/dataskyddsgranskning, autentisering, skolans beslut och lärargodkännande. Viloläge/avstängning innebär otillgänglighet; ingen automatisk omdirigering till betald AI.

## Lärarpanel – obligatoriskt krav
Tre delar:
1. Pedagogik: frågor per kurs, lektion och verifierat ämnesområde; hjälpbehov som aggregat, aldrig individprofil eller slutsats om elevens kunskap. Okänd kurs/lektion/ämne redovisas som okänd; använd inte fri fråga som etikett.
2. Användning: antal inkomna/slutförda/avvisade frågor, bildfrågor, tid, svarstid, kötid. Idag, senaste vecka/månad och läsår; Stockholmstid; perioddefinitioner dokumenteras. Separera syntetiska tester från verklig användning.
3. Drift: lokal modell och status, pågående beräkningar, kö, minnestryck och minnesanvändning, GPU-belastning när tillförlitligt tillgänglig, anslutning och drifttid, 0 kr i AI-API-avgift endast i verifierat lokalt läge. Saknad mätning visas som okänd. Paus och styrning av belastning. Administratörsbehörighet endast Jacob/auktoriserad operatör.

Föreslagen implementeringsgrind: lokala tidsbucket-aggregat i SQLite utan namn, IP, elev-ID, fritext, fotografier eller individuella historiker; endast tillåtna kurs-/lektions-/ämnes-ID. Kontrollera små grupper och sammanställning så att återidentifiering undviks; retention och radering måste beslutas med skolan innan verklig trafik. Aggregerad statistik är inte automatiskt anonym. Ingen extern telemetri. Lärarpanelen får inte exponeras i elevgränssnittet. Separat tekniska testdata. Mätvärden och fel måste komma från verkliga serverhändelser, inte fiktiva exempel. Enbart pedagogiskt godkända metadata får kopplas till elevgränssnitt.

## Leveransgrindar i ordning
A. Lokal lärarpilot: lokal text- och bildmodell, syntetiska frågor, avläsningsbekräftelse, bindning av SymPy-kontroll till faktiskt svar, 100 pedagogiska fall inkl. 15 bildfall. M3-test inklusive samtidighet, RAM/temperatur, undervisningsprogram, kall/varm start.
B. Sammanhållen lokal drift: HTTP-server med autentiserad lokal läraråtkomst, beständig resurskö, skydd mot missbruk, mätinsamling och kontrollpanel, automatiskt start-/stopp-/återhämtningsprov. Testa omstart, nätavbrott och viloläge på faktisk Mac.
C. Käll- och ämnesgranskning: versionerade kortgodkännanden; täckning 218 adresser är inte ämnesattest. Originaljämförelse, metod, matematik, bedömningssekretess och visuell läsbarhet. Avstå vid otillräckligt godkänt underlag.
D. Elevpilot: säker 4G-åtkomst, skolans beslut, test av elevgränssnitt i verkliga enheter, verifierad dataminimering och incident-/avstängningsrutin. Begränsad pilot före bred lansering.

## Status vid beslut
#551: 1132 kort, 218/218 adresser, inga nya lärarattester. #552: 100 testfall varav 15 bildspecifikationer. #553: 15 syntetiska PNG verifierade. #554: 311 utförda tekniska kontroller (223 offline + 88 browser) i CI 49129402888; verklig modell ej provad. Utkast, inte elevklar drift. Samordna parallella PR:er före merge. Ingen publicering i samband med denna plan.

## Uppdatering efter Jacobs modelltest 2026-12-13
Se [M3-testresultaten](M3-TESTRESULTAT-20261213.md). oMLX 0.8.5 och Qwen3.6-35B-A3B-4bit är installerade och fungerar enligt Jacob. Metodstyrning är prioriterad i nästa integrationsarbete. Reasoning Off utreds, inte låst som driftstandard. Ingen ändring av pedagogisk norm eller godkännandegrind. Elevnätet är kommunens låsta nät och Mac använder Pocket WiFi (4G); extern anslutning är inte löst eller tillåten ännu. Inga nya praktiska uppgifter för Jacob i utvecklingschatten just nu.

## Överlämning från installationschatten
Se https://github.com/jacobflinder/Lektioner/pull/554#issuecomment-7679982157 för faktisk Mac-konfiguration, uppmätta manuella svarstider och metodobservationer. Off först vid kontrollerad jämförelse, inte antagen vinnare. Kontexttak 8192 gäller också systeminstruktion, kort och generering. Lokal textförhandskontroll i adapter; bilders exakta kontextförhandskontroll och faktisk Mac-verifiering kvarstår. Ingen elevtrafik/merge. Rapportera endast faktiskt provad revision, mockresultat separat och exakt kommando när sammanhängande testversion finns.

## Beslut 15 december: första riktiga testversionen via Pocket WiFi
M3 Max kör alla AI-beräkningar; iPad/iPhone och om tillåtet jobb-PC använder webbläsaren på samma privata nät. Ingen mellanserver i denna etapp. AirPlay fungerar enligt Jacob, HTTPS-test återstår. Se [LAN-DEMO.md](LAN-DEMO.md); avgränsad syntetisk läraråtkomst, inte elevdrift.
