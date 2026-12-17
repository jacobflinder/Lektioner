# Ma4 v10–12 – ändringsgranskning före påsklovet

Baslinje: 8973c5e635e7badb75f3d5516382b163fd412dfe. Tidigare publicerade lektioner och den dokumenterade kapitel-1-granskningen i mathml-del-15-ma4-kap1.md återanvänds. Ingen ny fullständig originalfilm- eller bokgranskning påstås. Exakta ändringar i vecka10-12-ma4-edits.json. Befintliga uppgiftsnummer och krav på två hela nivåer kvar.

| Lektion | Källbevarande och förändring |
|---|---|
| Trigonometri och trianglar | Sidroller, definitioner, arcus, exempel och figurer bevarade; likformighet motiverar kvoterna. |
| Enhetscirkeln | Koordinater och perioder bevarade; härledning från radie ett och motivering av hela varv, befintlig halvvarvshärledning märkt. |
| Trigonometriska ekvationer | Samma arcus- och periodmetod; motivering av lösningsfamiljer med cirkelns symmetrier. |
| Symmetrier och exakta värden | Befintlig koordinatgeometri, Pythagoras och exakta värden bevarade; härledningsblock märkta. |
| Trigonometriska ettan | Befintligt Pythagorasbevis och identitetskedjor märkta; målbild sist, två frivilliga stöd kvar med direktlänk förbi dem. |
| Additions- och subtraktionsformler | Befintligt kordbevis och dess tre följdhärledningar bevarade på bevisbilden. Exakt samma algebraiska kedjor återges i klickbara block direkt vid formelsamlingen; statisk figur använder samma koordinater som den interaktiva figurens första läge. Ingen konkurrerande metod. Direktlänk till den vridbara bevisbilden kvar. Kontrollera båda visningarna. |
| Dubbla vinkeln | Kompletterad återblick och öppningsbar härledning vid första formeln, befintliga övningskedjor kvar. |
| Ekvationer och formler | Nollproduktregel motiverad; tidigare kontroll av division och substitutionsvillkor kvar. |

Alla startmål återges ordagrant i mål–uppgift-avslutningen. Befintliga uppgiftsreferenser, Socrative, modeller och matematiska metoder bevarade. Inga nya bedömningsuppgifter. Långfredag 26 mars finns i planeringen; ändra inte passdatum utan verifierat besked om schemat. Lektionen förbereds ändå.

Status: utkast, inte publicerat eller slutgodkänt. Ny kontroll i Chromium/WebKit vid 390, 768, 1280, 1920 px, inklusive källbevarande, fokus och återblick. Befintliga modell- och regressionsflöden krävs också. Visuell och ämnesmässig slutgranskning återstår.

Regression: den äldre enhetscirkelkontrollen antog exakt en återkopplingspanel per bild. Nya tillägg särskiljs med data-spring-added; tidigare svar, värden, geometri och återställning kontrolleras fortfarande med de ursprungliga assertionerna, nu med entydiga selektorer. Den nya matrisen kontrollerar alla tillkommande bevis och återblickar. För additionsformler kontrolleras kravet på inga numeriska exempel i den synliga formelsamlingen, inte i ett stängt bevis. Målsidan för trigonometriska ettan kontrolleras sist efter frivilliga stöd. Ny körning krävs.

## Återupptagen granskning 2026-12-17
- Revision b07e8b4953a8b8ad0613d043921adae86ba1f5e0, 48998576603: 4/8 miljöer godkända. Öppnad härledning ändrade synliga syskonpaneler; dynamiska details:visible-index pekade fel. Stabil DOM-ordning, fortsatt kontroll av varje synlig panels öppning/stängning, MathML, fokus och bilder. Ingen assertion eller elevkod borttagen.
- Ordinarie kapitelregression 48998576594 stannade i trigonometriska ettan när den nya målbilden sist inte besöktes. Testet följer hela ordningen, verifierar sista bildens Nästa-knapp och behåller båda stödvägarna; även den direkta länken från bokarbete till mål testas. Ny körning krävs.

## 2026-12-17 – val av bevis eller härledning
Lärarbeslut: välj det bevis eller den härledning som bäst stödjer förståelsen. Undvik att skapa två förklaringar bara för att uppfylla två ord. Genomlästa motiveringar och härledningar i alla åtta lektioner: likformighetens sidkvoter, enhetscirkelns koordinater/perioder/symmetrier, ekvationernas lösningsfamiljer, exakta värden, Pythagoras och trigonometriska ettan, kordbeviset och följdhärledningar, dubbla vinkeln samt nollproduktregeln. Kordbevisets formulering 'komplement till 360°' ersätts med den precisa motiveringen att cosinus är jämn och har period 360°. Samma kordbevis och algebraiska led; ingen alternativ metod. Full ny originalverifiering och renderad slutkontroll återstår.
