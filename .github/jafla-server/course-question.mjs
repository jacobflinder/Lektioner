const courseNames = {
  Fy1:"(?:fy\\s*1b?|fysik\\s+(?:nivå\\s+)?1b?)",
  Fy2:"(?:fy\\s*2|fysik\\s+(?:nivå\\s+)?2)",
  Ma3c:"(?:ma\\s*3c|matematik\\s+3c|matematik[\\s–-]+fortsättning\\s+nivå\\s+1c)",
  Ma4:"(?:ma\\s*4|matematik\\s+4|matematik[\\s–-]+fortsättning\\s+nivå\\s+2)",
  Ma5:"(?:ma\\s*5|matematik\\s+5|matematik[\\s–-]+fördjupning\\s+nivå\\s+1)",
};

const coursePatterns = Object.entries(courseNames).map(([id, name]) =>
  [id,new RegExp("(?<![\\p{L}\\p{N}_])"+name+"(?![\\p{L}\\p{N}_])","iu")]);
const nationalPractice = new RegExp(
  "^(?:kolla vad jag kan|testa vad jag kan|förhör mig|hjälp mig (?:att )?(?:öva|repetera)|(?:jag vill|kan vi) (?:öva|träna|repetera)) inför (?:np|nationella provet)"+
  "(?: (?:i )?(?:"+Object.values(courseNames).join("|")+"))?$","iu");

export function mentionedCourses(question) {
  const text = question.normalize("NFKC");
  return coursePatterns.filter(([,pattern]) => pattern.test(text)).map(([id]) => id);
}

export function comparisonCourse(question, activeCourse) {
  const courses = mentionedCourses(question);
  return courses.length === 2 && courses.includes(activeCourse) ?
    courses.find(course => course !== activeCourse) : null;
}

export function asksForNationalPractice(question) {
  const text = question.normalize("NFKC").trim().replace(/[?.!]+$/u,"");
  return nationalPractice.test(text.replace(/\s+/gu," "));
}

export function asksToDraw(question) {
  return asksForGraph(question)||/\b(?:rita|visa|skissa|plotta|illustrera|gör|skapa|förklara|ge)\b[^.!?\n]{0,100}\b(?:figur|bild|kraftdiagram|kretsschema|diagram|visuell)\p{L}*/iu.test(question)||
    /^(?:kan jag få |med )?(?:en |några |flera )?(?:graf|figur|bild|kraftdiagram|kretsschema|diagram)\p{L}*(?:\s+också)?[?.!]*$/iu.test(question.trim());
}

export function asksForGraph(question) {
  return /\b(?:rita|visa|skissa|plotta|gör|skapa|ge|med)\s+(?:(?:mig|oss|en|två|några|flera)\s+)*(?:graf(?:en|er|erna)?|kurva(?:n|r|rna)?)\b/iu.test(question)||
    /\bhur ser (?:grafen|kurvan)\b/iu.test(question)||
    /^(?:kan jag få |med )?(?:en |några |flera )?(?:graf(?:en|er|erna)?|kurva(?:n|r|rna)?)(?:\s+också)?[?.!]*$/iu.test(question.trim());
}
