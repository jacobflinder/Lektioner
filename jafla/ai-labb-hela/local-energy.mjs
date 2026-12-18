// Fixed inverse of the existing lesson's SI mass-energy calculation.
// Constants and order taken from the lesson's worked Jafla example (slide 9).
export function massFromMeV(energy){
 if(typeof energy!=="number"||!Number.isFinite(energy)||energy<=0||energy>1e6)throw new RangeError("Ogiltigt energivärde");
 const joules=energy*1e6*1.60218e-19,c=2.99792458e8,kg=joules/(c*c),u=kg/1.66054e-27;
 return {energy,joules,kg,u};
}
const num=n=>String(Number(n.toPrecision(4))).replace(".",",");
const sci=n=>{const [mantissa,power]=n.toExponential(3).split("e");return num(Number(mantissa))+" · 10"+String(Number(power)).split("").map(c=>({"-":"⁻","0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"})[c]).join("");};
export function energySteps(v){return [
 "E = "+num(v.energy)+" MeV = "+num(v.energy)+" · 10⁶ eV",
 "E = "+num(v.energy)+" · 10⁶ · 1,60218 · 10⁻¹⁹ J ≈ "+sci(v.joules)+" J",
 "E = Δmc² ⇒ Δm = E/c²",
 "Δm = E / (2,99792458 · 10⁸ m/s)² ≈ "+sci(v.kg)+" kg",
 "Δm ≈ "+sci(v.u)+" u"
];}
