# Del 22G – publiceringsgren för godkända delar

PR #491, #492 och #495 hade staplade basgrenar (inte main). Deras merge-status är inte en produktionspublicering. G1 finns på main 743f4b69cd417047d51271bb7e59d14122a01b75 och har tidigare godkänd livekontroll. Denna gren utgår direkt från main och tar endast de explicit godkända förändringarna för G2, G3, G6, samt exakt gemensam fokusmotor från G6. Inga elevsidor eller modeller från G4, G5, G7 eller H förs över. G4/G5-specifika grenar i fokusmotorn kräver uttryckliga opt-in-attribut. De är inte ett godkännande av de delarna. Före överföring jämfördes varje ändrad fils git-blob mot den godkända delens bas och main; inga konflikter. Testtriggers utökade för denna gren; testlogik oförändrad.

Godkända förhandsmatriser: G2 48477477501, G3 48477979387, G6 48485640445 (8/8 vardera). Visuell översikt och riktade rättningar granskade separat. Publiceringsstopp till dess att kombinerad version passerat G1–G3 och G6-matriser, ordinarie regression och senare HTTPS-verifiering på main. Ingen ny originalgranskning påstås. Fysisk Spotlight 2 och 22I återstår.

## Exakt proveniens

- .github/qa/del22g2-fy1-kap3.cjs ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (d8892224aa1e15e556acb026eafd5deb45f223af)
- .github/workflows/del22g2-fy1-kap3-qa.yml ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (10af97f72844389134d942ce6e032b1ba2c26068) – endast extra QA-trigger
- fy1/kapitel-3/acceleration/index.html ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (148211de56b50939912881cff2ecbea728191098)
- fy1/kapitel-3/hastighet/index.html ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (ba8f91814f0dc1028fb4744b804db20e82aba55f)
- fy1/kapitel-3/hastigheten-for-en-vagn/index.html ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (f74ca674a4c3c5fc72d17f4709c0cf5db6a3c123)
- fy1/kapitel-3/konstant-acceleration/index.html ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (723ad3b0d906741eea339f0384e6a660b2441e18)
- fy1/kapitel-3/s-t-graf/index.html ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (b4f555c47e7f3e8b59472f4b4589925107b3e883)
- fy1/kapitel-3/v-t-och-a-t-grafer/index.html ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (c50c500d8f90e863d1b1aaad31f4a5cd9a453246)
- fy1/kapitel-3/v-t-och-a-t-grafer/v-t-och-a-t-grafer.js ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (9bf7d65cf371cd1f3cd5ed14960be74000e81db5)
- granskning/mathml-del-22g2-ledger.json ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (5e2469f5a36cf3c5d1d4313d0d202f21ccaf3c04)
- granskning/mathml-del-22g2-rorelse.md ← da76c6bcd1e2b7d9bb1048476656c0e0053b429d (0ca2fd1341153ff0183b10d062394924feb77499)
- .github/qa/del22g3-fy1-kap4.cjs ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (382e615b61b433a96c3593e0d691fa2e79a577ad)
- .github/workflows/del22g3-fy1-kap4-qa.yml ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (665256b07a1d34bea08cda60f4757e17ea07cc98) – endast extra QA-trigger
- fy1/kapitel-4/extra-ovning-kraftkapitlet/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (dfa0c6dceea9867421b31c9612ef4a35dc1bd601)
- fy1/kapitel-4/extra-ovning-newtons-lagar/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (463741388475c63698ba54acd46d3c8c86d46d91)
- fy1/kapitel-4/friktion/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (7cd5bcb49681a1a048b71573a77721e2dd576474)
- fy1/kapitel-4/hookes-lag-och-gravitationslagen/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (a513008259dcd5805ceef75fb089efbfa98a1035)
- fy1/kapitel-4/kraftmoment-och-tyngdpunkt/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (4455286836b1410307a0dd78439d91f92f1d8492)
- fy1/kapitel-4/lutande-plan/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (7b6f7e7940a4c60c2de47c6a1e9745cbcd9f81a0)
- fy1/kapitel-4/newtons-andra-lag/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (de58a0a079863fb827cfb1c427ae1f36d66886df)
- fy1/kapitel-4/newtons-andra-lag/newtons-andra-lag.js ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (ea5ee47871142cd74cf82bffdff52b95b1d4ed80)
- fy1/kapitel-4/newtons-forsta-lag/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (144586390bfb567305efba38ce1dbc3b28df1016)
- fy1/kapitel-4/newtons-forsta-lag/newtons-forsta-lag.js ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (59b41d6121385bd80f9fb89f684a925052be4d2b)
- fy1/kapitel-4/newtons-tredje-lag/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (840b08d2ac132614be891dfb42e973698b023515)
- fy1/kapitel-4/olika-krafter/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (978173fdb7ef72d65239fef26230950614ccfc8a)
- fy1/kapitel-4/phet-newtons-andra-lag/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (eaee449037d6c46499058fc4e20b7601efd7dc94)
- fy1/kapitel-4/tyngdkraft-och-normalkraft/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (dccc95c54f271d9a11ff0e69e04c8b665258453f)
- fy1/kapitel-4/vagn-och-vikt/index.html ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (2deb5d711f27f3a96c006e7551e733441098d3e3)
- granskning/mathml-del-22g3-kraft.md ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (83093811f6f5f747ecf1386a6c0af9bc1a2b2115)
- granskning/mathml-del-22g3-ledger.json ← 53d2f5bbf7a2503108a2066e40fc27630d7511eb (8e1637e6174766c5c13d175546f7e34b3ce718db)
- .github/qa/del22g6-fy1-kap8.cjs ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (58772085034f46aecd9bdbe67562c1dec9f78bdd)
- .github/workflows/del22g6-fy1-kap8-qa.yml ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (f38da7fcca7170e9831c3a90cbaccfbae99dec3a) – endast extra QA-trigger
- fy1/gemensamt/matematik-typografi.js ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (2d7a4ffb22cb90a2a610af0cba525598077a60f3)
- fy1/kapitel-8/coulombs-lag/index.html ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (38af13e5b0f2b41bc76cc9042c65c704a080a94e)
- fy1/kapitel-8/effekt/index.html ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (54177e81f21d1d59571cbabb92001fd0f4058e09)
- fy1/kapitel-8/elektriska-falt/index.html ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (6b5f8b6db8c6502d2d17e302b15972567356df31)
- fy1/kapitel-8/elektriska-kretsar/index.html ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (e0ee119a012341c56e28f287029c9445b63a3ce7)
- fy1/kapitel-8/potential/index.html ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (5a0fa33c7a976f0000dc9741f1b83a52d40615df)
- fy1/kapitel-8/serie-parallell/index.html ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (9811e56b30f95750d30bbb4bc50f1443687a3f7b)
- granskning/mathml-del-22g6-ledger.json ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (5e57fe52edb2faf6346640618d8f7b628868e63f)
- gemensamt/fokuslage.js ← 3fcc608761b5d73c221ec77ae7fdfe78c10b2168 (9e5b4c52d63391eeb67854cc5c79bca39006bcc3)
