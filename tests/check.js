const assert=require("node:assert/strict");
const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const root=path.resolve(__dirname,".."),ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,"course.js"),"utf8"),ctx);
const course=ctx.window.FINEREPORT_COURSE;
assert.equal(course.length,24);
assert.equal(new Set(course.map(l=>l.id)).size,24);
for(const l of course){for(const f of ["id","title","goal","concept","expected","exercise","answer","trouble"])assert.ok(l[f],l.id+" missing "+f);assert.ok(l.steps.length>=5);assert.ok(l.quiz[2]>=0&&l.quiz[2]<l.quiz[1].length);assert.ok(fs.existsSync(path.join(root,"lessons",l.id+".md")));}
const {ROWS,queryRows,totals}=require("../app.js");
assert.equal(ROWS.length,9);
assert.deepEqual(totals(ROWS),{sales:6000,target:6400,rate:0.9375});
const z=queryRows("2026-10-01","2026-10-03","郑州",["S001","S002"]);
assert.equal(z.length,6);assert.equal(totals(z).sales,5000);
assert.equal(queryRows("2026-10-01","2026-10-03","洛阳",["S001"]).length,0);
assert.equal(queryRows("2026-10-01","2026-10-03","郑州",[]).length,0);
assert.equal(queryRows("2026-10-03","2026-10-01","",["S001"]).length,0);
assert.equal(totals(queryRows("2026-10-03","2026-10-03","洛阳",["S003"])).rate,null);
assert.equal(totals(queryRows("2026-10-02","2026-10-03","郑州",["S002"])).sales,1400);
console.log("OK: 24 chapters, unique IDs, lesson files, simulator totals, multi-select, empty and invalid-date cases.");

// Ensure all learning surfaces use the selected client.
const a02=course.find(l=>l.id==='A02');
assert.match(a02.title,/DBeaver/);
assert.ok(a02.steps.some(s=>s.includes('Alt+X')&&s.includes('Ctrl+Enter')));
assert.ok(a02.steps.some(s=>s.includes('Test Connection')));
for(const p of ['README.md','AGENTS.md','COURSE_INDEX.md','index.html','app.js','course.js',...course.map(l=>'lessons/'+l.id+'.md')])assert.ok(!/Navicat/i.test(fs.readFileSync(path.join(root,p),'utf8')),p+' contains outdated client');

// Version-specific course regression checks
assert.match(fs.readFileSync(path.join(root,'README.md'),'utf8'),/11\.5\.17/);
assert.ok(fs.existsSync(path.join(root,'VERSION_11.5.17.md')));
const d02=course.find(l=>l.id==='D02');
assert.match(d02.title,/FVS/);
assert.ok(d02.steps.some(s=>s.includes('新建可视化看板')));
assert.ok(d02.steps.some(s=>s.includes('D02_dashboard.cpt')));
assert.ok(!course.some(l=>l.steps.some(s=>s.includes('文件 → 新建决策报表'))));

assert.ok(course.some(l=>l.id==='G07'));
assert.match(fs.readFileSync(path.join(root,'app.js'),'utf8'),/track/);
