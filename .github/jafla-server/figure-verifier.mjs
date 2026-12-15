import {figure} from "../../jafla/figurer/engine.mjs";
import {checkFigureResult} from "./equality-adapter.mjs";
const scopes={
 integral:"integralens exakta värde",
 "area-between":"integralvärdet för skillnaden mellan funktionerna",
 "resistor-network":"ersättningsresistans, spänning och ström för varje delkrets",
 "complex-plane":"belopp, vinklar, rotationskoordinater och exakta rektangulära komponenter där sådana visas"
};
export async function verifyFigure(spec,options={}){
 if(!Object.hasOwn(scopes,spec?.kind))return {status:"not-supported"};
 const checked=await checkFigureResult(spec,figure(spec,2).result,options);
 return checked.status==="match"?{...checked,scope:"SymPy har oberoende kontrollerat "+scopes[spec.kind]+". Numeriska koordinater kontrolleras inom numerisk tolerans. Frågetolkning, källmetod, ritning och övriga räkneled är inte oberoende verifierade."}:checked;
}
