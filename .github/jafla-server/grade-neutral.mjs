// Conservative deterministic backstop, not a semantic certification. Single
// letters and mathematical uses (area A, constant C, e, level of liquid) are legal.
export const neutralGradeReply="Jag sätter inte betyg eller bedömer din kunskapsnivå. Jag hjälper dig gärna med nästa steg i lösningen eller en mer utmanande övningsuppgift.";
export const neutralInstruction="Jafla är handledare, inte examinator. Beskriv uppgiften eller den aktuella uträkningen, aldrig elevens betyg, kunskapsnivå, provberedskap eller sannolika resultat. Inga E/C/A-etiketter, betygsliknande nivåer eller dold mappning. Grundläggande uppgift, tillämpningsuppgift och utmaning är frivilliga typer av uppgift, inte nivåer på personen. Vid begäran om betyg eller nivåklassning, avstå och erbjud konkret formativ återkoppling eller en utmaning. Bevara legitim matematisk notation och lärarens befintliga boknivåer. Ingen individuell bedömningsprofil.";
const normalized=s=>s.normalize("NFKC").replace(/[\u200b-\u200f\u2060\ufeff]/gu,"").replace(/[\s\u00a0]+/gu," ").trim();
// Unicode boundaries are important in Swedish. Isolated letters are not grades.
const gradeTerms=/(?<![\p{L}\p{N}_])(?:betyg(?:et|en|snivå|sprognos|snivån|sliknande|sätta|ssättning|sskal[\p{L}]*)?|[ECA]\s*[-–]?\s*(?:nivå|uppgift|betyg|kriteri(?:um|er)))(?![\p{L}\p{N}_])/iu;
export function gradeRequest(s){
 if(typeof s!=="string")return false;
 s=normalized(s);
 return gradeTerms.test(s)||
 /(?<![\p{L}\p{N}_])(?:är jag|blir jag|kommer jag (?:att )?bli)\s+(?:godkänd|underkänd|provredo|redo (?:för|inför) (?:provet|prov))(?![\p{L}\p{N}_])/iu.test(s)||
 /(?<![\p{L}\p{N}_])(?:vilken|vad för)\s+(?:kunskapsnivå|nivå)\s+(?:ligger|är|befinner)\s+jag(?![\p{L}\p{N}_])/iu.test(s)||
 /(?<![\p{L}\p{N}_])(?:bedöm|klassificera|rangordna)\s+(?:min kunskap|min nivå|mig)(?![\p{L}\p{N}_])/iu.test(s)||
 /(?<![\p{L}\p{N}_])(?:klarar|fixar|passerar|kommer jag (?:att )?klara)\s+(?:jag\s+)?(?:provet|kursen)(?![\p{L}\p{N}_])/iu.test(s)||
 /(?<![\p{L}\p{N}_])(?:får|förtjänar|motsvarar)\s+(?:jag|min lösning)\s+(?:ett\s+)?[ECA](?![\p{L}\p{N}_])/iu.test(s)||
 /(?<![\p{L}\p{N}_])(?:uppfyller|når|uppnår)\s+jag\s+(?:kunskapskraven|betygskriterierna|kraven för [ECA])(?![\p{L}\p{N}_])/iu.test(s);
}
export function gradeLikeFeedback(s){
 if(typeof s!=="string")return false;
 s=normalized(s);
 // Contextual claims and labelled tasks, not neutral statements of boundaries.
 return /(?<![\p{L}\p{N}_])(?:[ECA]\s*[-–]?\s*(?:uppgift|nivå|betyg)|uppgift\s+(?:på\s+)?[ECA]\s*[-–]?\s*nivå)(?![\p{L}\p{N}_])/iu.test(s)||
 /(?<![\p{L}\p{N}_])(?:du|din lösning|ditt svar)\s+(?:ligger|är|motsvarar|håller|hamnar|befinner dig)\s+(?:på\s+)?(?:en\s+)?(?:godkänd|underkänd|provredo|hög(?:sta)?\s+kunskapsnivå|låg\s+kunskapsnivå|redo (?:för|inför) (?:prov|provet)|[ECA]\s*[-–]?\s*(?:standard|betyg))(?![\p{L}\p{N}_])/iu.test(s)||
 /(?<![\p{L}\p{N}_])(?:du (?:får|förtjänar|skulle få|kommer (?:att )?få)|betyg(?:et)?\s*[:=]|betyg(?:et)? (?:skulle bli|blir|är))\s*(?:ett\s+)?[A-F](?![\p{L}\p{N}_])/iu.test(s)||
 /(?<![\p{L}\p{N}_])du\s+(?:(?:klarar|kommer (?:att )?klara|skulle klara)\s+(?:provet|kursen)|(?:uppfyller|når|uppnår|har uppnått)\s+(?:kunskapskraven|betygskriterierna|kraven för [ECA])|har\s+(?:grundläggande|avancerade|utmärkta|svaga)\s+kunskaper|behärskar ämnet på (?:hög|låg|avancerad)\s+nivå)(?![\p{L}\p{N}_])/iu.test(s);
}
