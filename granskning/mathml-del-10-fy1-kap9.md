# MathML del 10 – Fy1 kapitel 9

Arbetsgren qa/mathml-fy1-kap9-partikelfysik, PR #459. Inte publicerat eller slutgodkänt.

- 9.1 Standardmodellen: tidigare riktad 47846837977 och full 47846838131 föll på innerText-assertion för semantiska kvarksymboler. Testet kontrollerar nu både partikelrubrik och exakt MathML-mi-sekvens, inte typografiska Unicode-glyfer. Ny CI krävs.
- 9.3 Isotoper och nuklider: inline Z/A/N, energinivåer, tre givna konstanter, energikedja, återkoppling och lärarstöd semantiska; kolmodellens fyra värden och båda nivådiagrammens sex etiketter använder SVG foreignObject med MathML. Befintliga geometrier, val, uppgifter, steg och lösningstid kvar. Befintliga tester behållna med semantiska värdeassertioner och nya SVG-gränstester i fyra bredder. Visuell QA och restinventering återstår.
- 9.2, 9.4–9.9: ej bearbetade i denna ändring. Ingen ny originalgranskning. Safari/WebKit i del 22.
