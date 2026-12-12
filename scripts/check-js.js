#!/usr/bin/env node
"use strict";
// Syntax + advisory risk scan; never executes user script.
const fs=require("node:fs"),vm=require("node:vm");
function scan(source){
 const fail=[],warn=[];
 try{new vm.Script("(function(){\n"+source+"\n})");}catch(e){fail.push("Invalid event-body JavaScript: "+e.message);}
 if(/\b(?:eval|Function)\s*\(/.test(source))warn.push("Dynamic execution: review or remove");
 if(/\b(?:fetch|XMLHttpRequest|WebSocket)\b/.test(source))warn.push("Network call: verify authorization, endpoint and CORS");
 if(/\b(?:password|token|authorization|cookie)\s*[:=]\s*["'][^"']+["']/i.test(source))fail.push("Possible hardcoded credential");
 if(/\bconsole\.(?:log|debug)\s*\(/.test(source))warn.push("Diagnostic logging: remove before deployment; no sensitive values");
 if(/\b(?:FR\.|_g\(|contentPane\b|this\.getValue\s*\()/i.test(source))warn.push("Verify official API and actual event context in target version");
 return {fail,warn};
}
module.exports={scan};
if(require.main===module){
 if(process.argv.length!==3){console.error("Usage: node scripts/check-js.js <event.js>");process.exitCode=2;}
 else {try{const r=scan(fs.readFileSync(process.argv[2],"utf8"));for(const x of r.fail)console.log("FAIL:",x);for(const x of r.warn)console.log("WARN:",x);console.log(r.fail.length?"Static check failed":"Static scan passed; FineReport runtime NOT verified.");process.exitCode=r.fail.length?1:0;}catch(e){console.error(e.message);process.exitCode=2;}}
}
