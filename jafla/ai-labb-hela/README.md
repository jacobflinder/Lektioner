# Jafla 1.6 – hellektionstest (lärarbeslut 2026-12-17)
Separat ogranskad lärarpilot, inte elevtjänst. Ingen länk från kursregister, planering, ordinarie webblektion eller tidigare AI-labb. Codex ansvarar för 2.0 separat. Ingen ändring av ordinarie lektioner, 1.0 eller 1.5.

## Omfattning
- Fy1 2027-01-11: 9.4 Kärnreaktioner, massdefekt. 14/14 lektionsbilder, 9 kort, 156 statiska övningsexempel från befintlig hjälpbank.
- Ma3c 2027-01-12: Trigonometri i rätvinkliga trianglar. 10/10 bilder, 5 kort, 108 statiska övningsexempel.
- 2.0-korten hämtade från draft/jafla-2-samlad-testversion-20261215; exakta blob-ID i respektive JSON. Inte bevis att Codex lokala arbetskopia har exakt samma revision. Lärargodkännande av kort är INTE förutsatt eller utfärdat. Endast syntetiska/egna lärartester. Originalens fullständiga slutgranskning och elevgodkännande ingår inte.
- Hela teorin, alla kort och alla förklaringskort skickas till modellen; relevanta exempel väljs som standard ur hela den statiska övningsbanken. Maxläget skickar alla exempel och kan överskrida modellens kontext. Befintliga dynamiskt genererade 1.5-övningar fortsätter fungera i webblektionens hjälpvy, men varje genererad variant är inte kopierad till modellprompten.
- 2.0:s figurmotor och DOM-baserade matematikrenderare återanvänds i kopia. Numeriska beräkningar samt A/Z-balans körs lokalt med avgränsad JavaScript; **inte SymPy**, inte oberoende serververifiering. Figuren är motorberäknad, modellens val av indata kan vara fel. Experimentell bildavläsning är tvåstegad med bekräftelse; faktisk modellkompatibilitet ej verifierad.
- Fria frågor, fullständiga vanliga övningslösningar, klickbara steg, följdfrågor, figurer, parametrar, källbildslänkar, export av råsvar och mätvärden. Ingen extra AI-svarscensur på grund av misstänkt ämnesfel. Ostrukturerat svar visas som text, aldrig modellgenererad HTML. Inga prov/Veckokoll eller privata lärarkällor.

## Kör
Från reporoten på Mac: checkout `test/jafla16-hela-fy1-ma3c-v2`; `python3 -m http.server 8795 --bind 127.0.0.1`; öppna http://127.0.0.1:8795/jafla/ai-labb-hela/ i Chrome/Edge. Välj lektion och modell (Qwen 4B, Gemma E4B, Qwen 0.8B). En modell/flik åt gången. Nedladdning och inferens kan ta lång tid. Inga personuppgifter, inga verkliga bedömningsuppgifter. Lokal export på begäran.

## Granskning
K01–K26/J15: ingen ändring av ordinarie undervisning; befintlig lektionskälla återanvänds i iframe. Ämneskarta omfattar alla bilder, kort och statiska hjälpbanker; ingen original-till-webb-slutattest. Källrubriker och antal måste stämma, externa läroboks-/bedömningskällor ingår inte. Källornas innehåll och AI:s förmåga att tolka figurer är inte samma sak; källfigurer återges i originalet, modellens textkontext får deras etiketter. K19–K20 teknisk responsivitetskontroll genom mockade browserprov, faktisk visuell slutinspektion kvarstår. K24–K26: ämnesfel och dåliga råsvar ska dokumenteras i testet; STOPP före elevdrift. Ingen fullständig pedagogisk attest.
Tests: node test-core.mjs; check-browser.mjs med mockad modell i Chromium/WebKit. Dessa verifierar inte faktisk GPU-inferens, modellkvalitet, bildkompatibilitet eller svarstid. Ingen produktionspublicering innan teknisk kontroll och lärarens beslut.
