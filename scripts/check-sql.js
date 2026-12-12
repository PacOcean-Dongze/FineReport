#!/usr/bin/env node
"use strict";
// Advisory scanner for SINGLE MySQL read-only dataset SQL. Not a parser or security boundary.
const fs=require("node:fs");
function scan(source){
 const fail=[],warn=[];let code="",i=0,quote=null;
 // Mask string literals, identifier quotes, and comments; refuse executable comments.
 while(i<source.length){const c=source[i],n=source[i+1];
  if(quote){if(c==="\\"){code+="  ";i+=2;continue;}if(c===quote&&n===quote){code+="  ";i+=2;continue;}if(c===quote)quote=null;code+=" ";i++;continue;}
  if(c==="'"||c==='"'||c==="\x60"){quote=c;code+=" ";i++;continue;}
  if(c==="/"&&n==="*"){if(source[i+2]==="!")fail.push("MySQL executable comment");const end=source.indexOf("*/",i+2);if(end<0){fail.push("Unclosed comment");break;}code+=" ";i=end+2;continue;}
  if(c==="#"||(c==="-"&&n==="-"&&/\s/.test(source[i+2]||" "))){const e=source.indexOf("\n",i);i=e<0?source.length:e;code+="\n";continue;}
  code+=c;i++;
 }
 if(quote)fail.push("Unclosed quoted literal/identifier");
 const parts=code.split(";").map(x=>x.trim()).filter(Boolean);
 if(parts.length!==1||!/^\s*(SELECT|WITH)\b/i.test(parts[0]||""))fail.push("Expected one SELECT/CTE dataset query (no USE or install scripts)");
 if(/\b(INSERT|UPDATE|DELETE|REPLACE|ALTER|CREATE|DROP|TRUNCATE|GRANT|REVOKE|CALL|SET|LOAD|LOCK|UNLOCK)\b/i.test(code))fail.push("Potential write/admin statement or clause");
 if(/\b(INTO\s+(OUTFILE|DUMPFILE)|FOR\s+UPDATE|GET_LOCK\s*\(|SLEEP\s*\(|BENCHMARK\s*\()/i.test(code))fail.push("Potential side effect or expensive operation");
 if(/\bSELECT\s+(?:DISTINCT\s+)?\*/i.test(code))warn.push("SELECT *: verify explicit fields and row volume");
 if(!/\bWHERE\b/i.test(code))warn.push("No WHERE: verify data scope and performance");
 if(/\$\{[^}]+\}/.test(source))warn.push("FineReport text substitution: validate values/authorization and test concrete SQL");
 if(/\bCASE\s+(?!WHEN\b)[^;]*?(?:>=|<=|<>|=)[^;]*?THEN\b/i.test(code))warn.push("Review CASE syntax");
 return {fail:[...new Set(fail)],warn:[...new Set(warn)]};
}
module.exports={scan};
if(require.main===module){
 if(process.argv.length!==3){console.error("Usage: node scripts/check-sql.js <dataset.sql>");process.exitCode=2;}
 else {try{const r=scan(fs.readFileSync(process.argv[2],"utf8"));for(const x of r.fail)console.log("FAIL:",x);for(const x of r.warn)console.log("WARN:",x);console.log(r.fail.length?"Static check failed":"Static scan passed; MySQL/FineReport execution and security NOT verified.");process.exitCode=r.fail.length?1:0;}catch(e){console.error(e.message);process.exitCode=2;}}
}
