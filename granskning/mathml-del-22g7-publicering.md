# 22G7 – huvudgrenspublicering av kärnfysik

Main baf8f6b2bab1a830116bd89239f03a05d9650981; godkänd ursprungscommit 3ebb38abe22f7a89820b992ef28946a07de8e5fa; bas fcfe41f890edf19ec885e8bd851a97c34bfd03f3. Samtliga tre workflows godkända: 48512509627 (8/8), 48512509626 och 48512509788. Visuell översikt av 102 startbilder i WebKit 390 och Chromium 1920 (204 vyer); 204 vybesök och 1295 interaktionssteg per miljö, tomma rånoteringsloggar. Aktivitetslösning, atommassaberäkning samt välj-först och explicit återkoppling i Stråldoser granskade i full mobilbild. Samma godkända lektionsfiler förs över med git-blobbar, inga G4/G5/H-elevfiler. Fokusmotorns skillnad mot main begränsad till opt-in fy1-kap9, inklusive iframe-hantering; alla deklarerade lektionsberoenden i main jämförda med G7-bas, identiska. QA-trigger utökad för denna gren. Kör om G7 och ordinarie regression på denna huvudgrensbas, därefter merge och Pages/liveverifiering. Ingen ny originalgranskning; fysisk Spotlight 2 och gemensam 22I återstår.

## Proveniens

- .github/qa/del22g7-fy1-kap9.cjs eeeb604dd968f2c1562dd26c959580746b906d89
- .github/workflows/del22g7-fy1-kap9-qa.yml 409e729ae7754dbc5e8ae21e8cd09edfec71530d
- fy1/kapitel-9/aktivitet-och-halveringstid/index.html 527484494ebf8ea86299ad876c20ec2ed929b175
- fy1/kapitel-9/elektromagnetisk-stralning/index.html ede6dff07a02e7f95eb1d1a4aa36accc2c0365ab
- fy1/kapitel-9/fusion-och-fission/index.html 7da912de5449dad99c04b1f851f4fb5f79056bed
- fy1/kapitel-9/isotoper-och-nuklider/index.html 704d65e67b2374dcbb3454a30768df9264ea060c
- fy1/kapitel-9/karnreaktioner/index.html c0b3312aef3a42585f79d4250155bb8b9186e2d4
- fy1/kapitel-9/medicinska-metoder/index.html 87ab8a2083286e48acce4a49dfe97babdca496c7
- fy1/kapitel-9/standardmodellen/index.html 3a064c7f4b1083c1676a2bdc31d82db870d8cbe8
- fy1/kapitel-9/straldoser/dosmodell-resize.js 869c7393e682ce77c957f4bfa4eec7505323c47c
- fy1/kapitel-9/straldoser/dosmodell.html 41368f81a63c566c7323d022035bb222b8c0b2cd
- fy1/kapitel-9/straldoser/index.html b65b5c3f05a50bf934774f2321b166ea9153786b
- fy1/kapitel-9/straldoser/val-aterkoppling.js d9a1da8d98777ea327c5fbe64842268dbef06073
- fy1/kapitel-9/stralning-moter-materia/index.html 293c5a73b4fc6649688cacc9217ad3c5dccac608
- gemensamt/fokuslage.js e2f6feca90f2611fe7a9448599d3c05f0afb5590
- granskning/mathml-del-22g7-ledger.json f368e5836a755d948d15481653ee45f48e7c1d52
