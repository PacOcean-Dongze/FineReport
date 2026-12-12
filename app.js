/* No network requests, no model API. Local course + explicit simulator. */
(function(root){
"use strict";
const STORES=[{id:"S001",name:"郑州·示例一店",city:"郑州"},{id:"S002",name:"郑州·示例二店",city:"郑州"},{id:"S003",name:"洛阳·示例三店",city:"洛阳"}];
const DAYS=["2026-10-01","2026-10-02","2026-10-03"];
const SALES=[[1000,600,400],[800,900,600],[1200,500,0]];
const TARGETS=[[1000,800,500],[1000,800,500],[1000,800,0]];
const ROWS=DAYS.flatMap((d,i)=>STORES.map((s,j)=>({d,store:s.id,city:s.city,sales:SALES[i][j],target:TARGETS[i][j]})));
function queryRows(start,end,city,stores){
  if(!start||!end||start>end||!Array.isArray(stores))return [];
  return ROWS.filter(r=>r.d>=start&&r.d<=end&&(!city||r.city===city)&&stores.includes(r.store));
}
function totals(rows){const sales=rows.reduce((a,r)=>a+r.sales,0),target=rows.reduce((a,r)=>a+r.target,0);return {sales,target,rate:target?sales/target:null};}
if(typeof module!=="undefined"&&module.exports){module.exports={STORES,DAYS,ROWS,queryRows,totals};return;}
const course=root.FINEREPORT_COURSE;
if(!Array.isArray(course)||!course.length){document.getElementById("title").textContent="课程内容未加载，请检查 course.js";return;}
const $=id=>document.getElementById(id),key="fr-academy-v1";
const ids=new Set(course.map(l=>l.id));
let current=0,toastTimer,state={done:[],notes:{},last:course[0].id},storage=true;
function normalize(v){
  if(!v||typeof v!=="object"||!Array.isArray(v.done)||!v.notes||typeof v.notes!=="object"||Array.isArray(v.notes))throw new Error("进度文件格式错误");
  const notes={};for(const id of ids)if(typeof v.notes[id]==="string")notes[id]=v.notes[id].slice(0,20000);
  return {done:[...new Set(v.done.filter(id=>ids.has(id)))],notes,last:ids.has(v.last)?v.last:course[0].id};
}
try{const raw=localStorage.getItem(key);if(raw)state=normalize(JSON.parse(raw));localStorage.setItem(key,JSON.stringify(state));}catch(e){storage=false;}
function save(){if(storage){try{localStorage.setItem(key,JSON.stringify(state));}catch(e){storage=false;}}$("storageStatus").textContent=storage?"仅存于本浏览器；可导出备份":"浏览器存储不可用；请导出进度";}
function el(tag,txt,cls){const x=document.createElement(tag);if(txt!==undefined)x.textContent=txt;if(cls)x.className=cls;return x;}
function notify(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),3500);}
async function copy(value){try{if(navigator.clipboard&&root.isSecureContext){await navigator.clipboard.writeText(value);notify("已复制");return;}}catch(e){}
 const t=el("textarea");t.value=value;t.style.position="fixed";t.style.top="0";t.style.left="0";t.style.opacity="0";document.body.append(t);t.select();let ok=false;try{ok=document.execCommand("copy");}catch(e){}t.remove();if(ok)notify("已复制");else root.prompt("请手动复制：",value);}
function card(title,cls){const c=el("section",undefined,"card "+(cls||""));c.append(el("h2",title));return c;}
function paragraph(c,text){c.append(el("p",text));return c;}
function updateProgress(){$("progress").max=course.length;$("progress").value=state.done.length;$("progressText").textContent=state.done.length+" / "+course.length+" 章";}
function renderNav(){const nav=$("nav");nav.replaceChildren();const q=$("search").value.trim().toLowerCase();let group="",count=0;
 for(const [i,l] of course.entries()){const track=$("track").value;if(track==="foundation"&&l.id.startsWith("G")||track==="advanced"&&!l.id.startsWith("G")||track==="business"&&!["A01","B04","C01","C02","C03","D01"].includes(l.id)||track==="ops"&&!["A02","B01","E02","E03","G01","G05","G06","G07"].includes(l.id))continue;if(q&&!([l.id,l.title,l.goal,l.concept,l.sql||""].join(" ").toLowerCase().includes(q)))continue;count++;
 if(l.group!==group){group=l.group;nav.append(el("div",group,"nav-group"));}
 const b=el("button",undefined,"nav-item"+(i===current?" active":""));b.type="button";b.append(el("span",l.id,"id"),el("span",l.title),el("span",state.done.includes(l.id)?"✓":"","check"));if(i===current)b.setAttribute("aria-current","page");b.onclick=()=>go(i);nav.append(b);}
 if(!count)nav.append(el("p","没有匹配章节","muted"));updateProgress();}
function sim(){const c=card("互动实验 · 城市 / 多门店查询");paragraph(c,"这里使用与练习库一致的九条静态样本模拟查询；不连接 MySQL，也不是 FineReport 的真实界面。");
 const form=el("div",undefined,"sim-form");
 function control(label,element){const x=el("label",label);x.append(element);form.append(x);}
 const start=el("input"),end=el("input");start.type=end.type="date";start.value=DAYS[0];end.value=DAYS[2];control("开始日期",start);control("结束日期",end);
 const city=el("select");for(const v of ["","郑州","洛阳"]){const o=el("option",v||"全部城市");o.value=v;city.append(o);}control("城市",city);
 const field=el("fieldset");field.append(el("legend","选择门店（空选=无数据）"));form.append(field);
 const btn=el("button","执行模拟查询","primary");form.append(btn);c.append(form);
 const result=el("div",undefined,"sim-result");result.setAttribute("aria-live","polite");const wrap=el("div",undefined,"table-wrap");const params=el("pre");c.append(result,wrap,params);
 function options(){while(field.children.length>1)field.lastElementChild.remove();for(const s of STORES.filter(s=>!city.value||s.city===city.value)){const l=el("label");const ck=el("input");ck.type="checkbox";ck.value=s.id;ck.checked=true;l.append(ck,document.createTextNode(" "+s.name));field.append(l);}}
 function run(){const stores=Array.from(field.querySelectorAll("input:checked"),x=>x.value),rows=queryRows(start.value,end.value,city.value,stores),t=totals(rows);wrap.replaceChildren();const valid=start.value&&end.value&&start.value<=end.value;result.textContent=valid?rows.length+" 行｜销售 "+t.sales.toLocaleString()+"｜目标 "+t.target.toLocaleString()+"｜达成 "+(t.rate===null?"—":(t.rate*100).toFixed(2)+"%"):"日期无效：开始日期不可晚于结束日期";
 const table=el("table"),head=el("thead"),tr=el("tr");for(const h of ["日期","门店","销售额","目标额","达成率"])tr.append(el("th",h));head.append(tr);table.append(head);const body=el("tbody");for(const r of rows){const tr=el("tr");for(const value of [r.d,r.store,r.sales.toFixed(2),r.target.toFixed(2),r.target?(100*r.sales/r.target).toFixed(2)+"%":"—"])tr.append(el("td",value));body.append(tr);}table.append(body);wrap.append(table);
 params.textContent="start_date = "+start.value+"\nend_date = "+end.value+"\ncity = "+(city.value||"全部（模拟器额外提供）")+"\nstores = "+stores.join(",")+"\nFIND_IN_SET(store_id, stores) > 0";}
 city.value="郑州";city.onchange=()=>{options();run();};btn.onclick=run;options();run();return c;}
function render(){const l=course[current];$("crumb").textContent=l.group+" / "+l.id+" · 11.5.17";$("title").textContent=l.id+" · "+l.title;$("goal").textContent=l.goal;$("duration").textContent="建议 "+l.time+" 分钟";$("status").textContent=state.done.includes(l.id)?"已标记完成":"尚未完成";
 const box=$("lesson");box.replaceChildren();box.append(paragraph(card("01 · 核心原理"),l.concept));
 const steps=card("02 · 跟着做");const ol=el("ol",undefined,"steps");for(const s of l.steps)ol.append(el("li",s));steps.append(ol);box.append(steps);
 if(l.sql){const c=card("03 · SQL 实操");const h=c.firstElementChild;const head=el("div",undefined,"codehead");const b=el("button","复制 SQL","ghost");b.onclick=()=>copy(l.sql);h.remove();head.append(h,b);c.append(head,el("p","有多条 SQL 时按注释分别运行；DBeaver 中 Ctrl+Enter 执行当前/选中语句，Alt+X 执行脚本；FineReport 参数须先替换为实际值再核验。","muted"),el("pre",l.sql));box.append(c);}
 if(["C01","C02"].includes(l.id))box.append(sim());
 box.append(paragraph(card("验收 · 应看到什么","accept"),l.expected));const exercise=paragraph(card("实操任务 · 先独立完成"),l.exercise);const answer=el("details");answer.append(el("summary","查看参考答案"),el("p",l.answer));exercise.append(answer);box.append(exercise);
 const q=paragraph(card("自测 · 点击选项"),l.quiz[0]),opts=el("div",undefined,"quiz-options"),feedback=el("p",undefined,"feedback");feedback.setAttribute("aria-live","polite");
 for(const [i,o] of l.quiz[1].entries()){const b=el("button",String.fromCharCode(65+i)+". "+o,"option");b.onclick=()=>{for(const e of opts.children)e.classList.remove("correct","wrong");b.classList.add(i===l.quiz[2]?"correct":"wrong");feedback.textContent=i===l.quiz[2]?"回答正确！"+l.quiz[3]:"暂未答对，请再思考。";feedback.className=i===l.quiz[2]?"feedback":"feedback error";};opts.append(b);}q.append(opts,feedback);box.append(q);
 box.append(paragraph(card("排错 · 如果没得到预期结果","trouble"),l.trouble));
 const notes=card("我的学习笔记");const area=el("textarea");area.setAttribute("aria-label","本章笔记");area.placeholder="记录 SQL、问题、真实验收结果（勿填账号密码）";area.value=state.notes[l.id]||"";area.oninput=()=>{state.notes[l.id]=area.value.slice(0,20000);save();};notes.append(area);box.append(notes);
 if(l.refs.length){const refs=card("官方文档参考");const links=el("div",undefined,"refs");for(const url of l.refs){const a=el("a",url);a.href=url;a.target="_blank";a.rel="noopener";links.append(a);}refs.append(links);box.append(refs);}
 $("prev").disabled=current===0;$("next").disabled=current===course.length-1;$("complete").textContent=state.done.includes(l.id)?"取消完成标记":"标记本章完成";renderNav();}
 function go(i,scroll=true){if(i<0||i>=course.length)return;current=i;state.last=course[i].id;save();if(location.hash!=="#"+state.last)location.hash=state.last;render();if(scroll){root.scrollTo(0,0);$("main").focus({preventScroll:true});}}
 $("track").onchange=renderNav;$("search").oninput=renderNav;$("prev").onclick=()=>go(current-1);$("next").onclick=()=>go(current+1);$("complete").onclick=()=>{const id=course[current].id;state.done=state.done.includes(id)?state.done.filter(x=>x!==id):[...state.done,id];save();$("status").textContent=state.done.includes(id)?"已标记完成":"尚未完成";$("complete").textContent=state.done.includes(id)?"取消完成标记":"标记本章完成";renderNav();notify("学习进度已更新；完成标记为自评，不代表已验收。");};
 $("agent").onclick=()=>copy("加载 https://github.com/PacOcean-Dongze/FineReport.git，读取 AGENTS.md、SKILL.md 和 lessons/"+course[current].id+".md，开始学习 "+course[current].id+" "+course[current].title+"。使用 DBeaver Community、MySQL Server、FineReport 11.5.17 本地设计器，结合实际界面和练习数据库逐步教学；先给操作步骤，再按真实结果验收。");
 $("export").onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="finereport-progress.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);notify("已生成进度文件");};
 $("import").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>2000000)throw new Error("文件过大");const imported=normalize(JSON.parse(await f.text()));if(root.confirm("导入会替换本浏览器的学习记录，确定继续？")){state=imported;save();go(course.findIndex(l=>l.id===state.last));notify("已导入学习记录");}}catch(err){notify("导入失败："+err.message);}finally{e.target.value="";}};
 root.addEventListener("hashchange",()=>{const i=course.findIndex(l=>l.id===location.hash.slice(1));if(i>=0&&i!==current)go(i);});
 const initial=course.findIndex(l=>l.id===location.hash.slice(1));go(initial>=0?initial:Math.max(0,course.findIndex(l=>l.id===state.last)),false);
})(typeof window==="undefined"?globalThis:window);
