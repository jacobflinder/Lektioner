# MathML del 3 – Fy1 kapitel 2
Lärarbeslut: ren typografikorrigering av tidigare källgranskade lektioner. Ingen ny originalgranskning. 2026-12-07. Aktuell samlad arbetsgren qa/mathml-fy1-kap2-samlad.
| Lektion | Tidigare PR och ändring | Testhistorik | Aktuell status | Kvar |
|---|---|---|---|---|
| SI-systemet | #445: 51 skrivna MathML, SI/prefix, mätvärden, figurer, dimensionsmodell; #422: responsiv figurstorlek | 47772873614 fann överbredd bild 8; radjustering d6d31d3; separat 47775378135 startad | Kodändrad i samlad gren; ej mergad | Samlad QA, kontroll av bilder/alla tre modellval, arbetsvy, live |
| Densitet | #444: formler i elevfrågor, enheter, figurer, dynamiska värden; dubblerade side-nycklar rättade a9f3202; återstående hastighetsenheter och 12 axeltal nu MathML | 47771141053 syntaxfel; 47775056263 omtest startad | Kodändrad; ej mergad | Samlad QA, figurer och modell, live |
| Storheter och enheter | #444: mätvärden, enheter, tabell, figurer | 47771141053 godkänd 390/768/1280/1920, hela PR föll på densitet | Testad tidigare commit, inte mergad | Samlad QA, bilder, live |
| Mätnoggrannhet | #446: 58 statiska MathML, avrundning, linjal; #422: flytta linjalens siffror och förstora | 47775490077 startad | Kodändrad; ej mergad | Samlad QA, gränsfall, båda skalsteg, layout och live |

## Samordning
Samlar hela innehållet från #422, #444, #445 och #446; gemensamma testfilen innehåller samtliga tidigare kontroller (inklusive #422:s storleks- och separationskontroller). Behåll de fyra PR:erna som historik tills integration verifierats. Merga inte parallella versioner av samma filer. Den nya riktade kapitel-QA:n kompletterar, inte ersätter, full Fy1-regression. Ingen ny metod eller ändrade uppgifter. Samtliga 39 bilder och antal steg tidigare kontrollerade mot main med faktisk lektionsdata genererad från JS; rubrikens 16 kg skrivs som 16 kilogram. Axeltal i densitetsgraf och mätnoggrannhetens modeller i MathML; övrig elevtext och arbetsvy ska restinventeras. Safari/WebKit samordnas i del 22.
