#!/usr/bin/env node
// Trusted local operator CLI only. Never expose this as an HTTP route.
import {provisionBudget,openBudget} from "./durable-budget.mjs";
const [command,path,...args]=process.argv.slice(2);
const usage="budgetctl.mjs <provision|show|enable|disable|limits> /absolute/private/budget.sqlite [dailyUnits monthlyUnits dailyRequests monthlyRequests reserveUnits minuteRequests maxInFlight]";
function parseLimits(){
 if(args.length!==7||args.some(a=>!/^\d{1,13}$/.test(a)))throw Error(usage);
 const [dailyUnits,monthlyUnits,dailyRequests,monthlyRequests,reserveUnits,minuteRequests,maxInFlight]=args.map(Number);
 return {dailyUnits,monthlyUnits,dailyRequests,monthlyRequests,reserveUnits,minuteRequests,maxInFlight};
}
try{
 if(!path)throw Error(usage);
 if(command==="provision"){provisionBudget(path,parseLimits());console.log("Provisioned; disabled by default.");}
 else{
  if(!["show","enable","disable","limits"].includes(command)|| (command!=="limits"&&args.length!==0))throw Error(usage);
  const b=openBudget(path);
  try{
   if(command==="enable")b.setEnabled(true);
   if(command==="disable")b.setEnabled(false);
   if(command==="limits")b.setLimits(parseLimits());
   console.log(JSON.stringify(b.status(),null,2));
  }finally{b.close()}
 }
}catch(e){console.error("Budget operation refused: "+e.message);process.exitCode=1}
