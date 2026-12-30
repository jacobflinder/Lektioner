# Sol till Luna · Ma5 V6–V8 · 29 december 2026

Utgå från arbetsgrenen sol/ma5-v6-v8 i Sol68, bas 98af6bb. Läs Astra-Ma5-v6-v8.md rad för rad tillsammans med sol-ma5-v6.md och sol-ma5-v78.md i samma mapp. Lokala ändringar, oberoende slutattest och publicering återstår.

## Alla tolv pass i undervisningsordning

| Vecka | Måndag | Tisdag | Torsdag | Fredag |
|---|---|---|---|---|
|6|8 feb, mängder, välj med eller utan|9 feb, operatorer, följ en titel|11 feb, Venn, pröva varje bidrag|12 feb, räknestuga med fem försök|
|7|15 feb, Veckokoll mängdlära|16 feb, delbarhet och primtal, pröva gränsen|18 feb, matcha faktorer|19 feb, kongruens, skilj steg från start|
|8|22 feb, baser och nollans plats|23 feb, räknestuga med fyra metodval|25 feb, Veckokoll talteori|26 feb, extra tid enligt planeringen|

Sol har kompletterat källinventeringen. Original 260206 är en vit sida och 260217 visar rubriken Veckokoll. Båda granskade via PDFKit. Transkription 240208 beskriver moduler i en tidigare grupp, 240209 nämner miniräknare och 240214 nästa Veckokoll. Planeringen anger ämnet och tiden 08.10–09.20 respektive 10.10–11.20. Detaljerad omfattning för 2027 saknas. Därför ligger övningsstödet i räknestugorna och båda bedömningsraderna är fria från facit. Extra tid saknar föreskrivet stoff. Som frivillig fördjupning kan eleven förklara ett eget exempel på samma tal i två baser. Ingen ny uppgift på schemat. Sol kontrollerade alla tolv datum, ordning, bedömningslänkar och växling mellan de nio repetitionspunkterna i Chromium och WebKit vid 390, 768, 1280 och 1920.

## Kontroll mot arbetsordern

Astras nivåer är förslag på när stöd behövs. Samtliga 67 bilder börjar i vila. Även eget arbete har valbar ledtråd. Sju slutbilder och 12.7 har spärr. De 59 guiderna omfattar 170 mål. Bildens eget id och väljaren i data-jafla-guide binder varje fråga och varje återkoppling till objektet. Varje led följer på elevens klick. Eleven kan repetera, gå tillbaka och hoppa över. Sammanfattningsraden pekas ut först om ett steg skulle öppna en stängd lösning. Öppning kräver Visa varför. Öppnade lösningar ligger kvar. Den rörliga SVG-gestalten är en tecknad variant av Jafla med glasögon, skägg, mörk tröja och nyckelband. Panelen använder befintliga porträtt. Kontrollera rösten i stödet även vid upprepade frågor. Ingen ljud- eller videoström.

För elev som behöver hjälp används först en avgränsad fråga. Vid fortsatt svårighet används den befintliga enklare förklaringen och egna försök. För fördjupning prioriteras exempelvis att förklara varför trippelsnittet läggs tillbaka, varför kvadratrotsgränsen ingår och vad en inre nolla gör med platsvärdet. Återgå sedan till egen lösning. Se respektive bildrad för övriga metodval.

## Sols provning och återstående beslut

- K01–K05 och K08–K11. Se de båda kapitelprotokollen och Astras källor. Filmer via tidigare källkartor och utdrag. K06–K07 och K12–K17. Steg, tänketid och svar enligt kapitelproven samt ma5/qa/v68.cjs. Aktivt val krävs. Kontrollera särskilt 08.7, 09.7, 10.7, 11.5, 12.3, 13.10 och 14.6 med egna exempel.
- K18–K22. 340 fråge- och svarslägen per bredd i Chromium i fyra bredder och WebKit 390. 1 700 godkända geometriska och textmässiga kontroller. 768 med reducerad rörelse. Gör egen visuell bedömning även vid storleksbyte, zoom och aktivt fokus. Följ före- och efterprotokollen. Lokal stickprovsmätning med en laddning per sida i Chromium från lokala filer via Playwright gav 44–65 ms före och 47–63 ms efter. Mät även vid verklig drift.
- K23. Versionsmanifest 205 bindningar, ämneskatalog och 59 källbundna kort uppdaterade. Kursgränser, sökning och publiceringskontroll testade. Fy2:s fyra beroenden verifierades med identiska JSON-poster mot basen. Inga AI-godkännanden. Kör om kontroll mot bas efter commit och kontrollera publicerad version.
- K24–K26. Se FELLOGG och testerna. Jaflas första breda test stannade vid figur i en annan kurs. Kontrollera hela arbetsflödet och versionskontrollen på publiceringsgrenen. Luna behöver självständigt verifiera rättelserna, före/efter, alla K01–K26 och Ma5:s krav, testa verkliga interaktioner, rätta kvarvarande fel samt publicera efter godkända kontroller och verifiera Actions och Pages. Klassrumsprövning med elever återstår.

Slutomprov. check-live-source.mjs avgränsat till de sju adresserna via paths.slice(2,9) godkänt inklusive kontroll att föråldrat material spärras. Det breda provets första adress var Ma3c. Lunas avbrutna touchprov kördes om av Sol på synkad server. I steget efter Visa igen jämför det gamla testet mot objekt inuti stängda lösningar. Den synliga markeringen ligger då på lösningens rubrik enligt MA5-68-J-09, vilket bekräftas i skärmbilden 10.7. Använd v68.cjs för jämförelsen i båda lägen. WebKit loggar även en varning om stilmall i panelens innehållssäkerhetspolicy. Undersök den vid slutkontrollen.
