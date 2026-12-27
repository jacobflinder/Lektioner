# cosinussatsen – konstruktionsprotokoll

Bas: 70e3912e25fe144279bd45c160119e61154c1311. Källkarta: kapitel 4 KALLGRANSKNING.md och granskning/ma3c-kap4-standard-02-09.md, original-PDF/transkription enligt arbetsuppdrag. Befintlig undervisningsmetod och värden bevaras.

- Bild 1, Cosinussatsen: bevarad matematisk kedja, aktivitet och återkopplingsmål. Metodtrogen vidareutveckling: Om inget komplett motstående par är känt kan vi behöva cosinussatsen. Förutsäg hur c ändras när C ökar.
- Bild 2, Cosinussatsen i en triangel: bevarad matematisk kedja, aktivitet och återkopplingsmål. Metodtrogen vidareutveckling: Sidan ensam i kvadrat hör till vinkeln i cosinustermen. Vinkeln ligger mellan de två andra sidorna.
- Bild 3, Bevis när C är spetsig: bevarad matematisk kedja, aktivitet och återkopplingsmål. Metodtrogen vidareutveckling: Utveckla (b − p)² till b² − 2bp + p². Minustecknet utanför parentesen påverkar alla tre termer.
- Bild 4, Bevis när C är trubbig: bevarad matematisk kedja, aktivitet och återkopplingsmål. Metodtrogen vidareutveckling: p är en positiv längd. cos C är negativ, så p = −a cos C är positiv. Sätt in detta i +2bp.
- Bild 5, När C är rät: bevarad matematisk kedja, aktivitet och återkopplingsmål. Metodtrogen vidareutveckling: Jämför c² med summan av sidkvadraterna när vinkeln passerar 90°.
- Bild 6, Hur lång är sidan c?: bevarad matematisk kedja, aktivitet och återkopplingsmål. Metodtrogen vidareutveckling: Beräkna hela högerledet. Roten måste vara positiv eftersom c är en längd.
- Bild 7, Hur stor är vinkeln C?: bevarad matematisk kedja, aktivitet och återkopplingsmål. Metodtrogen vidareutveckling: Flytta c², dividera med 2ab och använd arccos först när cos C är isolerat.
- Bild 8, Socrative 333 – Ma3c Cosinussatsen1: bevarad matematisk kedja, aktivitet och återkopplingsmål.
- Bild 9, Arbeta med boken: bevarad matematisk kedja, aktivitet och återkopplingsmål.

Källkontroll: varje befintligt MathML-block och återkopplings-ID finns kvar; bildantal oförändrat. Nya stödord och modeller är tillägg. Boknummer och Socrative bevarade. Inga nya AI-attester. Renderad mobil/projektor, WebKit/Chromium, Jafla-dialog och elevprövning ännu inte verifierade; färdigstatus/publicering stoppad tills kontrollerna utförts.

## K01–K26 / status på konstruktionen

| Kontroll | Status | Belägg |
|---|---|---|
| K01 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K02 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K03 | DELVIS KONTROLLERAD | v45-regression.cjs bevarar alla MathML-block, återkopplingar, nivåer och Socrative samt relevanta numeriska fall. Full renderad kontroll återstår. |
| K04 | DELVIS KONTROLLERAD | Konstruktionsändring enligt bildkarta; faktisk pedagogisk och renderad användning återstår. |
| K05 | DELVIS KONTROLLERAD | Konstruktionsändring enligt bildkarta; faktisk pedagogisk och renderad användning återstår. |
| K06 | DELVIS KONTROLLERAD | Konstruktionsändring enligt bildkarta; faktisk pedagogisk och renderad användning återstår. |
| K07 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K08 | DELVIS KONTROLLERAD | v45-regression.cjs bevarar alla MathML-block, återkopplingar, nivåer och Socrative samt relevanta numeriska fall. Full renderad kontroll återstår. |
| K09 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K10 | DELVIS KONTROLLERAD | Samma befintliga boknummer/nivåer och aktiviteter; aktuell bok har inte verifierats på nytt. |
| K11 | DELVIS KONTROLLERAD | Samma befintliga boknummer/nivåer och aktiviteter; aktuell bok har inte verifierats på nytt. |
| K12 | DELVIS KONTROLLERAD | Konstruktionsändring enligt bildkarta; faktisk pedagogisk och renderad användning återstår. |
| K13 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K14 | DELVIS KONTROLLERAD | Konstruktionsändring enligt bildkarta; faktisk pedagogisk och renderad användning återstår. |
| K15 | DELVIS KONTROLLERAD | Konstruktionsändring enligt bildkarta; faktisk pedagogisk och renderad användning återstår. |
| K16 | DELVIS KONTROLLERAD | Konstruktionsändring enligt bildkarta; faktisk pedagogisk och renderad användning återstår. |
| K17 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K18 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K19 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K20 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K21 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K22 | DELVIS KONTROLLERAD | v45-regression.cjs bevarar alla MathML-block, återkopplingar, nivåer och Socrative samt relevanta numeriska fall. Full renderad kontroll återstår. |
| K23 | DELVIS KONTROLLERAD | Källmanifest och befintliga kort omgranskade, lokalt fingeravtryckstest passerar; full sampubliceringskontroll och elevpanel återstår. |
| K24 | ÅTGÄRD KRÄVS | Fellogg nedan; renderingskontroll återstår. |
| K25 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |
| K26 | EJ KONTROLLERAD | Oberoende kontroll återstår; källkodskontroll är inte godkännande. |

Status: KONSTRUERAD – GRANSKNING ÅTERSTÅR. Chromium/WebKit saknas i lokal miljö. Testfil för browserregression tillagd; CI måste avläsas på PR-revision. Ingen merge eller publicering.

## Lunas granskning

Se [samlad slutgranskning](LUNA-SLUTGRANSKNING.md) för rättelser, kontrollpunkter och kvarstående verifiering.
