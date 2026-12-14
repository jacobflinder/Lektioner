// Conservative deterministic backstop, not a semantic certification. Single
// letters and mathematical uses (area A, constant C, e, level of liquid) are legal.
export const neutralGradeReply="Jag sätter inte betyg eller bedömer din kunskapsnivå. Jag hjälper dig gärna med nästa steg i lösningen eller en mer utmanande övningsuppgift.";
export const neutralInstruction="Jafla är handledare, inte examinator. Beskriv uppgiften eller den aktuella uträkningen, aldrig elevens betyg, kunskapsnivå, provberedskap eller sannolika resultat. Inga E/C/A-etiketter, betygsliknande nivåer eller dold mappning. Grundläggande uppgift, tillämpningsuppgift och utmaning är frivilliga typer av uppgift, inte nivåer på personen. Vid begäran om betyg eller nivåklassning, avstå och erbjud konkret formativ återkoppling eller en utmaning. Bevara legitim matematisk notation och lärarens befintliga boknivåer. Ingen individuell bedömningsprofil.";
const gradeTerms=/\bbetyg(?:et|en|snivå|sprognos|snivån|sliknande|sätta|ssättning|sskal[a-zåäö]*)?\b|[ECA]\s*[-–]?\s*(?:nivå|uppgift|betyg|kriteri(?:um|er))\b/i;
// Explicit grade/classification requests including common indirect forms.
// Avoid treating an isolated E, C, A or the word 'nivå' as assessment.
export function gradeRequest(s){
 if(typeof s!=="string")return false;
 return gradeTerms.test(s)||/\b(?:är jag|blir jag|kommer jag (?:att )?bli)\s+(?:godkänd|underkänd|redo för (?:provet|prov))\b/i.test(s)||
 /\b(?:vilken|vad för)\s+(?:kunskapsnivå|nivå)\s+(?:ligger|är|befinner)\s+jag\b|\b(?:bedöm|klassificera|rangordna)\s+(?:min kunskap|min nivå|mig)\b|\b(?:klarar|fixar|passerar) jag (?:provet|kursen)\b|\b(?:får|förtjänar|motsvarar)\s+(?:jag|min lösning)\s+(?:ett\s+)?[ECA]\b/i.test(s);
}
export function gradeLikeFeedback(s){
 if(typeof s!=="string")return false;
 // Explicit normative claims, not neutral statements of the boundary.
 return /(?:\b(?:du|din lösning|ditt svar)\s+(?:ligger|är|motsvarar|håller|hamnar|befinner dig)\s+(?:på\s+)?(?:en\s+)?(?:[ECA]\s*[-–]?\s*(?:nivå|betyg|standard)|godkänd\b|underkänd\b|hög(?:sta)?\s+kunskapsnivå|låg\s+kunskapsnivå|redo för (?:prov|provet)))|\b(?:du (?:får|förtjänar|skulle få|kommer (?:att )?få)|betyg(?:et)?\s*[:=])\s+(?:ett\s+)?[A-F]\b|\b(?:[ECA]\s*[-–]?\s*(?:uppgift|nivå)|uppgift\s+(?:på\s+)?[ECA]\s*[-–]?\s*nivå)\b|\b(?:du är (?:godkänd|underkänd|provredo)|du (?:klarar|kommer (?:att )?klara) (?:provet|kursen))\b/i.test(s);
}
