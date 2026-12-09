# Del 22G–I – verifierad arbetsstatus 2026-12-09

**INTE SLUTGODKÄND.** Status nedan avser faktiskt kontrollerade GitHub-resultat; en skapad matris eller draft är inte ett godkänt test.

22F7B: #489 mergad till cbeece6fd080c4b18e8b08dfe9e43b0fd94ed00c. 66 bilder; 8/8 miljöer och 40/40 lektionsfall, 6 096 interaktionssteg. Riktad och ordinarie regression PASS. Slutlig bytekontroll 48403830796 köad. Bred postmerge Fy2-QA och publicerad webbplats-kontroll PASS. Andra postmerge-körningar visar fel i exakt livekontroll: tidigare gemensamma fokusmotorns hash avvek, orsak måste utredas och omtest krävs. Ingen markering som slutgodkänd förrän faktiska resultat finns.

| Del | PR | Lektioner | Bilder | QA |
|---|---|---:|---:|---|
| 22G1 | [#490](https://github.com/jacobflinder/Lektioner/pull/490) | 4 | 39 | Riktad MathML-QA och ordinarie Fy1-QA PASS; ny 8-miljömatris i kö ([körning](https://github.com/jacobflinder/Lektioner/actions/runs/48404042460)) |
| 22G2 | [#491](https://github.com/jacobflinder/Lektioner/pull/491) | 6 | 57 | Matris i kö ([körning](https://github.com/jacobflinder/Lektioner/actions/runs/48404709570)) |
| 22G3 | [#492](https://github.com/jacobflinder/Lektioner/pull/492) | 13 | 113 | Matris i kö ([körning](https://github.com/jacobflinder/Lektioner/actions/runs/48405292675)) |
| 22G4 | [#493](https://github.com/jacobflinder/Lektioner/pull/493) | 13 | 116 | Matris i kö ([körning](https://github.com/jacobflinder/Lektioner/actions/runs/48405777076)) |
| 22G5 | [#494](https://github.com/jacobflinder/Lektioner/pull/494) | 10 | 90 | Matris i kö ([körning](https://github.com/jacobflinder/Lektioner/actions/runs/48406313459)) |
| 22G6 | [#495](https://github.com/jacobflinder/Lektioner/pull/495) | 6 | 68 | Matris definierad; riktad QA i kö; resultat saknas |
| 22G7 | [#496](https://github.com/jacobflinder/Lektioner/pull/496) | 9 | 102 | 9.1 riktad QA PASS; full matris i kö ([körning](https://github.com/jacobflinder/Lektioner/actions/runs/48408093097)) |

61 lektionssidor, 585 bilder integrerade i draftkedjan, inte publicerade i denna etapp. G1 har en riktad typografirättning på två överbredda ekvationsrader, i övrigt är fokusintegrationen avsedd att bevara befintlig undervisningsmetod och källor. Visuell och historisk slutjämförelse, felrättning, fulla matrisresultat och livekontroller återstår. G6:s fullmatris är definierad men ännu inte synlig bland körningarna.

22H: [#497](https://github.com/jacobflinder/Lektioner/pull/497) integrerar tre specialsidor (Fy2 universumgrupparbete, grundton/övertoner, Ma4 kombinera metoder), två rena Ma5-kategorisidor undantas eftersom de endast länkar till de redan registrerade lektionerna. Inga registrerade filvägar saknas i det granskade trädet. Rånotation i kombinationsuppgifterna och dynamiska ljuddemon, full modellkontroll, matris och publicering återstår.

22I: Slutkontroll är ett verkligt STOPP tills alla ovanstående QA, visuell kontroll, historisk MathML-kontroll och exakt live har passerat. Ingen verifiering med fysisk Spotlight 2 har kunnat genomföras. Inga nya originalkrav eller ändrade ämnesmetoder införs.
