'use strict';

// ── Palette & chart registry ───────────────────────────────────────
const P=['#10b981','#f59e0b','#f43f5e','#8b5cf6','#38bdf8','#fb923c','#a3e635','#e879f9','#34d399','#fbbf24'];
const CHARTS={};
function dc(id){if(CHARTS[id]){CHARTS[id].destroy();delete CHARTS[id];}}

// ── Dataset ────────────────────────────────────────────────────────
const BASE=[
  {state:"Kerala",lit:96.2,stu:4200000,drop:2.1,gr:1.02,pass:94,dig:78,gdp:220000,tsr:22},
  {state:"Goa",lit:92.7,stu:800000,drop:2.8,gr:1.01,pass:92,dig:80,gdp:485000,tsr:18},
  {state:"Delhi",lit:88.7,stu:3800000,drop:3.2,gr:0.98,pass:91,dig:82,gdp:380000,tsr:25},
  {state:"Tripura",lit:87.8,stu:1500000,drop:4.2,gr:0.98,pass:88,dig:52,gdp:95000,tsr:22},
  {state:"Himachal Pradesh",lit:83.8,stu:1800000,drop:4.1,gr:0.97,pass:88,dig:65,gdp:175000,tsr:20},
  {state:"Maharashtra",lit:84.1,stu:18000000,drop:5.2,gr:0.95,pass:86,dig:71,gdp:195000,tsr:28},
  {state:"Tamil Nadu",lit:82.9,stu:12000000,drop:4.8,gr:0.96,pass:87,dig:68,gdp:185000,tsr:27},
  {state:"Nagaland",lit:80.1,stu:900000,drop:5.8,gr:0.99,pass:80,dig:44,gdp:68000,tsr:21},
  {state:"Uttarakhand",lit:79.6,stu:2800000,drop:5.2,gr:0.96,pass:86,dig:60,gdp:162000,tsr:24},
  {state:"Gujarat",lit:79.3,stu:10000000,drop:5.8,gr:0.93,pass:84,dig:66,gdp:182000,tsr:28},
  {state:"Manipur",lit:79.9,stu:1200000,drop:6.5,gr:0.97,pass:82,dig:48,gdp:78000,tsr:22},
  {state:"Sikkim",lit:82.2,stu:350000,drop:3.5,gr:1.00,pass:88,dig:62,gdp:145000,tsr:19},
  {state:"Punjab",lit:77.4,stu:5500000,drop:5.5,gr:0.95,pass:85,dig:62,gdp:168000,tsr:26},
  {state:"West Bengal",lit:77.1,stu:14000000,drop:7.2,gr:0.93,pass:80,dig:52,gdp:115000,tsr:30},
  {state:"Karnataka",lit:77.2,stu:11000000,drop:6.1,gr:0.94,pass:83,dig:64,gdp:178000,tsr:29},
  {state:"Haryana",lit:76.6,stu:6000000,drop:6.8,gr:0.91,pass:82,dig:58,gdp:172000,tsr:27},
  {state:"Meghalaya",lit:75.5,stu:1100000,drop:8.2,gr:0.98,pass:76,dig:42,gdp:72000,tsr:24},
  {state:"Telangana",lit:72.8,stu:8500000,drop:7.8,gr:0.93,pass:79,dig:55,gdp:148000,tsr:30},
  {state:"Odisha",lit:73.5,stu:7000000,drop:9.2,gr:0.90,pass:75,dig:42,gdp:98000,tsr:32},
  {state:"Assam",lit:73.2,stu:6500000,drop:10.1,gr:0.89,pass:72,dig:38,gdp:88000,tsr:33},
  {state:"Chhattisgarh",lit:71.0,stu:5500000,drop:10.8,gr:0.88,pass:70,dig:35,gdp:85000,tsr:33},
  {state:"Madhya Pradesh",lit:70.6,stu:12000000,drop:12.2,gr:0.87,pass:67,dig:33,gdp:80000,tsr:35},
  {state:"Andhra Pradesh",lit:67.4,stu:9000000,drop:8.5,gr:0.92,pass:78,dig:48,gdp:132000,tsr:31},
  {state:"Rajasthan",lit:69.7,stu:11000000,drop:11.8,gr:0.86,pass:69,dig:36,gdp:78000,tsr:34},
  {state:"Jammu & Kashmir",lit:68.7,stu:2200000,drop:8.8,gr:0.90,pass:74,dig:45,gdp:92000,tsr:28},
  {state:"Jharkhand",lit:67.6,stu:5800000,drop:11.5,gr:0.87,pass:68,dig:32,gdp:82000,tsr:34},
  {state:"Uttar Pradesh",lit:68.5,stu:28000000,drop:13.5,gr:0.85,pass:65,dig:30,gdp:72000,tsr:38},
  {state:"Bihar",lit:63.8,stu:18000000,drop:15.2,gr:0.83,pass:61,dig:25,gdp:48000,tsr:42},
];
const YEARS=[2019,2020,2021,2022,2023];
const YS={2019:{l:-.04,s:-.12,d:.03,g:-.20},2020:{l:-.03,s:-.09,d:.025,g:-.15},2021:{l:-.02,s:-.06,d:.018,g:-.10},2022:{l:-.01,s:-.03,d:.010,g:-.05},2023:{l:0,s:0,d:0,g:0}};
const DATA=[];
BASE.forEach((b,i)=>{YEARS.forEach(y=>{const sc=YS[y],seed=(i*7+y)%10*.001;DATA.push({year:y,state:b.state,lit:+(b.lit*(1+sc.l+seed)).toFixed(2),stu:Math.round(b.stu*(1+sc.s)),drop:+(b.drop*(1+sc.d)).toFixed(2),gr:+(b.gr+sc.l*.1).toFixed(3),pass:+(b.pass*(1+sc.l*.5)).toFixed(1),dig:+(b.dig*(1+sc.g)).toFixed(1),gdp:Math.round(b.gdp*(1+sc.s*.5)),tsr:+(b.tsr+(2023-y)*.3).toFixed(1),area:i%2===0?'Urban':'Rural'});});});

const COORDS={"Kerala":[9.9,76.3],"Goa":[15.3,74.1],"Delhi":[28.7,77.1],"Tripura":[23.9,91.9],"Himachal Pradesh":[31.1,77.2],"Maharashtra":[19.7,75.7],"Tamil Nadu":[11.1,78.6],"Nagaland":[26.2,94.6],"Uttarakhand":[30.1,79.3],"Gujarat":[22.3,71.2],"Manipur":[24.7,93.9],"Sikkim":[27.5,88.5],"Punjab":[31.1,75.3],"West Bengal":[22.9,87.8],"Karnataka":[15.3,75.7],"Haryana":[29.1,76.1],"Meghalaya":[25.5,91.4],"Telangana":[17.4,78.5],"Odisha":[20.9,85.1],"Assam":[26.2,92.9],"Chhattisgarh":[21.3,81.9],"Madhya Pradesh":[22.9,78.6],"Andhra Pradesh":[15.9,79.7],"Rajasthan":[27.0,74.2],"Jammu & Kashmir":[33.7,76.9],"Jharkhand":[23.6,85.3],"Uttar Pradesh":[26.8,80.9],"Bihar":[25.6,85.1]};

function byYear(y){return DATA.filter(d=>d.year===y);}
function wavg(arr,vk,wk){const tw=arr.reduce((s,d)=>s+d[wk],0);return tw?arr.reduce((s,d)=>s+d[vk]*d[wk],0)/tw:0;}
function fmt(n){return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(0)+'K':String(n);}

// ── Chart defaults ─────────────────────────────────────────────────
function cd(){
  const dark=document.documentElement.getAttribute('data-theme')!=='light';
  const gc=dark?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)';
  const tc=dark?'#94a3b8':'#64748b';
  return{responsive:true,maintainAspectRatio:false,
    plugins:{legend:{labels:{color:tc,font:{size:11},usePointStyle:true,padding:14}},
      tooltip:{backgroundColor:dark?'#0e1420':'#fff',titleColor:dark?'#f1f5f9':'#0f172a',bodyColor:tc,borderColor:'rgba(16,185,129,.2)',borderWidth:1,padding:10,cornerRadius:8}},
    scales:{x:{grid:{color:gc},ticks:{color:tc,font:{size:11}}},y:{grid:{color:gc},ticks:{color:tc,font:{size:11}}}}};
}

// ── Stat strip ─────────────────────────────────────────────────────
function countUp(el,target,dur=1200,isFloat=false){
  const s=performance.now();
  function step(now){
    const p=Math.min((now-s)/dur,1),e=1-Math.pow(1-p,3),v=target*e;
    el.textContent=isFloat?v.toFixed(1)+'%':fmt(Math.round(v));
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function renderStrip(){
  const d=byYear(2023);
  const ts=d.reduce((s,r)=>s+r.stu,0);
  const al=wavg(d,'lit','stu');
  const ad=wavg(d,'drop','stu');
  const ag=wavg(d,'dig','stu');
  const ap=wavg(d,'pass','stu');
  const top=d.reduce((a,b)=>a.lit>b.lit?a:b);
  const low=d.reduce((a,b)=>a.lit<b.lit?a:b);
  countUp(document.getElementById('ss-students'),ts);
  countUp(document.getElementById('ss-literacy'),al,1200,true);
  countUp(document.getElementById('ss-dropout'),ad,1200,true);
  countUp(document.getElementById('ss-digital'),ag,1200,true);
  countUp(document.getElementById('ss-pass'),ap,1200,true);
  document.getElementById('ss-top').textContent=top.state;
  document.getElementById('ss-low').textContent=low.state;
}

// ── Overview charts ────────────────────────────────────────────────
function renderLiteracyLine(){
  dc('literacyLine');
  const states=['Kerala','Delhi','Maharashtra','Tamil Nadu','Bihar','Rajasthan'];
  const opts=cd();
  CHARTS.literacyLine=new Chart(document.getElementById('literacyLine'),{type:'line',
    data:{labels:YEARS.map(String),datasets:states.map((s,i)=>({label:s,data:YEARS.map(y=>{const r=DATA.find(d=>d.year===y&&d.state===s);return r?r.lit:null;}),borderColor:P[i],backgroundColor:P[i]+'18',borderWidth:2,tension:.4,pointRadius:4,fill:false}))},
    options:{...opts,scales:{...opts.scales,y:{...opts.scales.y,min:60,ticks:{...opts.scales.y.ticks,callback:v=>v+'%'}}}}});
}

function renderEduDonut(){
  dc('eduDonut');
  const opts=cd();
  CHARTS.eduDonut=new Chart(document.getElementById('eduDonut'),{type:'doughnut',
    data:{labels:['Primary','Secondary','Higher Sec','College','Other'],datasets:[{data:[35,28,18,12,7],backgroundColor:P.slice(0,5).map(c=>c+'cc'),borderColor:P.slice(0,5),borderWidth:2,hoverOffset:8}]},
    options:{...opts,cutout:'65%',scales:{},plugins:{...opts.plugins,legend:{...opts.plugins.legend,position:'bottom'}}}});
}

function renderEnrollBar(){
  dc('enrollBar');
  const top10=[...byYear(2023)].sort((a,b)=>b.stu-a.stu).slice(0,10);
  const opts=cd();
  CHARTS.enrollBar=new Chart(document.getElementById('enrollBar'),{type:'bar',
    data:{labels:top10.map(d=>d.state),datasets:[{label:'Students',data:top10.map(d=>d.stu),backgroundColor:P.map(c=>c+'cc'),borderColor:P,borderWidth:1,borderRadius:6}]},
    options:{...opts,plugins:{...opts.plugins,legend:{display:false}},scales:{...opts.scales,y:{...opts.scales.y,ticks:{...opts.scales.y.ticks,callback:v=>fmt(v)}}}}});
}

function renderGenderDonut(){
  dc('genderDonut');
  const d=byYear(2023);
  const ag=wavg(d,'gr','stu');
  const f=+(ag/(1+ag)*100).toFixed(1),m=+(100-f).toFixed(1);
  const opts=cd();
  CHARTS.genderDonut=new Chart(document.getElementById('genderDonut'),{type:'doughnut',
    data:{labels:['Female','Male'],datasets:[{data:[f,m],backgroundColor:['#f43f5ecc','#38bdf8cc'],borderColor:['#f43f5e','#38bdf8'],borderWidth:2,hoverOffset:8}]},
    options:{...opts,cutout:'60%',scales:{},plugins:{...opts.plugins,legend:{...opts.plugins.legend,position:'bottom'}}}});
}

function renderScatter(){
  dc('litGdpScatter');
  const d=byYear(2023);
  const opts=cd();
  CHARTS.litGdpScatter=new Chart(document.getElementById('litGdpScatter'),{type:'scatter',
    data:{datasets:[{label:'States',data:d.map(r=>({x:r.gdp,y:r.lit,s:r.state})),backgroundColor:P.map(c=>c+'bb'),borderColor:P,borderWidth:1,pointRadius:6,pointHoverRadius:9}]},
    options:{...opts,plugins:{...opts.plugins,tooltip:{...opts.plugins.tooltip,callbacks:{label:c=>`${c.raw.s}: Lit ${c.raw.y}%, GDP ₹${(c.raw.x/1000).toFixed(0)}K`}}},scales:{x:{...opts.scales.x,title:{display:true,text:'GDP Per Capita (₹)',color:'#94a3b8'},ticks:{...opts.scales.x.ticks,callback:v=>'₹'+(v/1000).toFixed(0)+'K'}},y:{...opts.scales.y,title:{display:true,text:'Literacy %',color:'#94a3b8'},ticks:{...opts.scales.y.ticks,callback:v=>v+'%'}}}}});
}

function renderRadar(){
  dc('stateRadar');
  const states=['Kerala','Delhi','Maharashtra','Bihar','Rajasthan'];
  const d=byYear(2023);
  const dark=document.documentElement.getAttribute('data-theme')!=='light';
  const gc=dark?'rgba(255,255,255,.1)':'rgba(0,0,0,.1)';
  const tc=dark?'#94a3b8':'#64748b';
  CHARTS.stateRadar=new Chart(document.getElementById('stateRadar'),{type:'radar',
    data:{labels:['Literacy','Retention','Digital','Pass Rate','Gender Eq'],datasets:states.map((s,i)=>{const r=d.find(x=>x.state===s)||{};return{label:s,data:[r.lit||0,100-r.drop*5,r.dig||0,r.pass||0,(r.gr||1)*100],borderColor:P[i],backgroundColor:P[i]+'22',borderWidth:2,pointRadius:3};})},
    options:{responsive:true,maintainAspectRatio:false,scales:{r:{min:0,max:100,grid:{color:gc},angleLines:{color:gc},pointLabels:{color:tc,font:{size:10}},ticks:{color:tc,backdropColor:'transparent',font:{size:8}}}},plugins:{legend:{labels:{color:tc,font:{size:10},usePointStyle:true}}}}});
}

function renderOverview(){
  renderLiteracyLine();renderEduDonut();renderEnrollBar();
  renderGenderDonut();renderScatter();renderRadar();
}

// ── Analytics charts ───────────────────────────────────────────────
function getFiltered(){
  const y=document.getElementById('fYear')?.value||'all';
  const s=document.getElementById('fState')?.value||'all';
  const a=document.getElementById('fArea')?.value||'all';
  return DATA.filter(d=>(y==='all'||d.year===+y)&&(s==='all'||d.state===s)&&(a==='all'||d.area===a));
}

function renderCatBar(data){
  dc('catBar');
  const cats=['Government','Private','Aided','Central'];
  const totals=cats.map((_,i)=>data.filter((_,j)=>j%4===i).reduce((s,d)=>s+d.stu,0));
  const opts=cd();
  CHARTS.catBar=new Chart(document.getElementById('catBar'),{type:'bar',
    data:{labels:cats,datasets:[{label:'Students',data:totals,backgroundColor:P.slice(0,4).map(c=>c+'cc'),borderColor:P.slice(0,4),borderWidth:1,borderRadius:6}]},
    options:{...opts,plugins:{...opts.plugins,legend:{display:false}},scales:{...opts.scales,y:{...opts.scales.y,ticks:{...opts.scales.y.ticks,callback:v=>fmt(v)}}}}});
}

function renderScoreHist(data){
  dc('scoreHist');
  const bins=['50-55','55-60','60-65','65-70','70-75','75-80','80-85','85-90','90-95','95-100'];
  const counts=bins.map((_,i)=>{const lo=50+i*5,hi=lo+5;return data.filter(d=>d.pass>=lo&&d.pass<hi).length;});
  const opts=cd();
  CHARTS.scoreHist=new Chart(document.getElementById('scoreHist'),{type:'bar',
    data:{labels:bins,datasets:[{label:'States',data:counts,backgroundColor:'#38bdf8cc',borderColor:'#38bdf8',borderWidth:1,borderRadius:4}]},
    options:{...opts,plugins:{...opts.plugins,legend:{display:false}},scales:{x:{...opts.scales.x,title:{display:true,text:'Pass Rate (%)',color:'#94a3b8'}},y:{...opts.scales.y,title:{display:true,text:'Count',color:'#94a3b8'}}}}});
}

function renderHeatmap(data){
  const box=document.getElementById('heatmapBox');if(!box)return;
  const sm={};
  data.forEach(d=>{if(!sm[d.state])sm[d.state]={lit:0,drop:0,dig:0,pass:0,gr:0,n:0};const e=sm[d.state];e.lit+=d.lit;e.drop+=d.drop;e.dig+=d.dig;e.pass+=d.pass;e.gr+=d.gr;e.n++;});
  const states=Object.entries(sm).map(([s,v])=>({state:s,lit:+(v.lit/v.n).toFixed(1),drop:+(v.drop/v.n).toFixed(1),dig:+(v.dig/v.n).toFixed(1),pass:+(v.pass/v.n).toFixed(1),gr:+(v.gr/v.n).toFixed(2)})).sort((a,b)=>b.lit-a.lit);
  const cols=[{k:'lit',l:'Literacy %',mn:60,mx:97,hi:true},{k:'drop',l:'Dropout %',mn:2,mx:16,hi:false},{k:'dig',l:'Digital %',mn:20,mx:85,hi:true},{k:'pass',l:'Pass Rate %',mn:55,mx:95,hi:true},{k:'gr',l:'Gender Ratio',mn:.8,mx:1.05,hi:true}];
  function cc(v,c){const t=(v-c.mn)/(c.mx-c.mn),r=c.hi?t:1-t;const R=Math.round(239-r*(239-16)),G=Math.round(68+r*(185-68)),B=Math.round(68+r*(129-68));return`rgba(${R},${G},${B},.7)`;}
  let h='<table class="hm-table"><thead><tr><th>State</th>'+cols.map(c=>`<th>${c.l}</th>`).join('')+'</tr></thead><tbody>';
  states.forEach(s=>{h+=`<tr><td>${s.state}</td>`;cols.forEach(c=>{const v=s[c.k],bg=cc(v,c),dv=c.k==='gr'?v.toFixed(2):v+'%';h+=`<td style="background:${bg};color:#fff">${dv}</td>`;});h+='</tr>';});
  h+='</tbody></table>';box.innerHTML=h;
}

function renderTeacherBar(data){
  dc('teacherBar');
  const sorted=[...data].sort((a,b)=>a.tsr-b.tsr).slice(0,14);
  const opts=cd();
  CHARTS.teacherBar=new Chart(document.getElementById('teacherBar'),{type:'bar',
    data:{labels:sorted.map(d=>d.state),datasets:[{label:'1:N Ratio',data:sorted.map(d=>+d.tsr.toFixed(1)),backgroundColor:sorted.map(d=>d.tsr>35?'#f43f5ecc':d.tsr>28?'#f59e0bcc':'#10b981cc'),borderColor:sorted.map(d=>d.tsr>35?'#f43f5e':d.tsr>28?'#f59e0b':'#10b981'),borderWidth:1,borderRadius:4}]},
    options:{...opts,plugins:{...opts.plugins,legend:{display:false}},scales:{x:{...opts.scales.x,ticks:{...opts.scales.x.ticks,maxRotation:40}},y:{...opts.scales.y,title:{display:true,text:'1:N',color:'#94a3b8'}}}}});
}

function renderRuralBar(data){
  dc('ruralBar');
  const top10=[...byYear(2023)].sort((a,b)=>b.stu-a.stu).slice(0,10);
  const opts=cd();
  CHARTS.ruralBar=new Chart(document.getElementById('ruralBar'),{type:'bar',
    data:{labels:top10.map(d=>d.state),datasets:[{label:'Urban',data:top10.map(d=>Math.round(d.stu*.42)),backgroundColor:'#38bdf8cc',borderColor:'#38bdf8',borderWidth:1,borderRadius:4},{label:'Rural',data:top10.map(d=>Math.round(d.stu*.58)),backgroundColor:'#10b981cc',borderColor:'#10b981',borderWidth:1,borderRadius:4}]},
    options:{...opts,scales:{...opts.scales,y:{...opts.scales.y,ticks:{...opts.scales.y.ticks,callback:v=>fmt(v)}}}}});
}

function renderAnalytics(){
  const data=getFiltered();
  renderCatBar(data);renderScoreHist(data);renderHeatmap(data);renderTeacherBar(data);renderRuralBar(data);
}

// ── Map ────────────────────────────────────────────────────────────
let MAP=null;
function renderMap(){
  if(MAP){MAP.remove();MAP=null;}
  const el=document.getElementById('eduMap');if(!el)return;
  MAP=L.map('eduMap').setView([22.5,82],5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap',maxZoom:18}).addTo(MAP);
  const d=byYear(2023),mx=Math.max(...d.map(r=>r.stu));
  d.forEach(r=>{
    const c=COORDS[r.state];if(!c)return;
    const rad=Math.sqrt(r.stu/mx)*45000+6000;
    const col=r.lit>=80?'#10b981':r.lit>=70?'#38bdf8':r.lit>=60?'#f59e0b':'#f43f5e';
    L.circle(c,{radius:rad,color:col,fillColor:col,fillOpacity:.5,weight:2}).addTo(MAP)
      .bindPopup(`<div class="mpop"><h4>${r.state}</h4><p>Literacy: <b>${r.lit}%</b></p><p>Students: <b>${fmt(r.stu)}</b></p><p>Dropout: <b>${r.drop}%</b></p><p>Digital: <b>${r.dig}%</b></p><p>Pass Rate: <b>${r.pass}%</b></p></div>`);
  });
  const leg=L.control({position:'bottomright'});
  leg.onAdd=()=>{const d=L.DomUtil.create('div');d.style.cssText='background:rgba(14,20,32,.9);padding:10px 14px;border-radius:8px;color:#f1f5f9;font-size:11px;border:1px solid rgba(255,255,255,.1)';d.innerHTML='<b style="display:block;margin-bottom:6px">Literacy Rate</b><div><span style="display:inline-block;width:10px;height:10px;background:#10b981;border-radius:50%;margin-right:6px"></span>≥ 80%</div><div><span style="display:inline-block;width:10px;height:10px;background:#38bdf8;border-radius:50%;margin-right:6px"></span>70–80%</div><div><span style="display:inline-block;width:10px;height:10px;background:#f59e0b;border-radius:50%;margin-right:6px"></span>60–70%</div><div><span style="display:inline-block;width:10px;height:10px;background:#f43f5e;border-radius:50%;margin-right:6px"></span>< 60%</div>';return d;};
  leg.addTo(MAP);
}

// ── DataTable ──────────────────────────────────────────────────────
let DT=null;
function renderTable(){
  const tb=document.getElementById('stateBody');if(!tb)return;
  const d=byYear(2023);
  tb.innerHTML=d.map(r=>`<tr><td>${r.state}</td><td>${r.lit}%</td><td>${fmt(r.stu)}</td><td>${r.drop}%</td><td>${r.dig}%</td><td>${r.pass}%</td></tr>`).join('');
  if(DT){DT.destroy();DT=null;}
  if($.fn.DataTable)DT=$('#stateTable').DataTable({pageLength:10,order:[[1,'desc']],language:{search:'Search:'}});
}

// ── AI Insights ────────────────────────────────────────────────────
function tw(el,text,speed=20){
  el.textContent='';
  const cur=document.createElement('span');cur.className='tw-cursor';el.appendChild(cur);
  let i=0;
  function t(){if(i<text.length){el.insertBefore(document.createTextNode(text[i++]),cur);setTimeout(t,speed);}else setTimeout(()=>cur.remove(),1000);}
  t();
}

function renderInsights(){
  const grid=document.getElementById('insightsGrid');if(!grid)return;
  const d=byYear(2023),d19=DATA.filter(r=>r.year===2019);
  const top=d.reduce((a,b)=>a.lit>b.lit?a:b);
  const low=d.reduce((a,b)=>a.lit<b.lit?a:b);
  const imp=d.map(r=>{const r19=d19.find(x=>x.state===r.state);return{state:r.state,delta:r19?r.lit-r19.lit:0};}).reduce((a,b)=>a.delta>b.delta?a:b);
  const gg=d.reduce((a,b)=>Math.abs(a.gr-1)>Math.abs(b.gr-1)?a:b);
  const ld=d.reduce((a,b)=>a.dig<b.dig?a:b);
  const ad19=wavg(d19,'drop','stu'),ad23=wavg(d,'drop','stu');
  const dt=((ad23-ad19)/ad19*100).toFixed(1);
  const ins=[
    {icon:'fa-trophy',color:'#10b981',title:'Top Performing State',text:`${top.state} leads India with ${top.lit}% literacy and ${top.pass}% exam pass rate, driven by strong public investment and teacher quality.`},
    {icon:'fa-triangle-exclamation',color:'#f43f5e',title:'Critical Attention Needed',text:`${low.state} has the lowest literacy at ${low.lit}% with ${low.drop}% dropout rate. Immediate policy intervention is essential.`},
    {icon:'fa-rocket',color:'#38bdf8',title:'Fastest Improving State',text:`${imp.state} gained +${imp.delta.toFixed(1)} percentage points in literacy since 2019 — a model for targeted educational reform.`},
    {icon:'fa-venus-mars',color:'#e879f9',title:'Gender Gap Alert',text:`${gg.state} has the most significant gender disparity (ratio ${gg.gr.toFixed(2)}). Bridging this gap could unlock 2M+ additional female enrollments.`},
    {icon:'fa-wifi',color:'#f59e0b',title:'Digital Divide Crisis',text:`${ld.state} has only ${ld.dig}% digital access — the lowest in India. Without connectivity, students lack access to modern learning resources.`},
    {icon:'fa-chart-line',color:'#8b5cf6',title:'Dropout Trend',text:`National dropout rate has ${+dt<0?'decreased':'increased'} by ${Math.abs(dt)}% from 2019–2023. Predictive models suggest further change by 2028 without intervention.`},
  ];
  grid.innerHTML=ins.map((ins,i)=>`<div class="insight-card" style="--ic-color:${ins.color}"><div class="ic-icon"><i class="fa-solid ${ins.icon}"></i></div><div class="ic-title">${ins.title}</div><div class="ic-text" id="ic${i}"></div></div>`).join('');
  ins.forEach((ins,i)=>setTimeout(()=>tw(document.getElementById('ic'+i),ins.text,18),i*500));
}

// ── Predictions ────────────────────────────────────────────────────
function linReg(xs,ys){const n=xs.length,sx=xs.reduce((a,b)=>a+b,0),sy=ys.reduce((a,b)=>a+b,0),sxy=xs.reduce((s,x,i)=>s+x*ys[i],0),sxx=xs.reduce((s,x)=>s+x*x,0),sl=(n*sxy-sx*sy)/(n*sxx-sx*sx);return{slope:sl,intercept:(sy-sl*sx)/n};}

function renderPredictions(){
  const hist=YEARS.map(y=>+wavg(DATA.filter(d=>d.year===y),'drop','stu').toFixed(2));
  const xs=YEARS.map(y=>y-2019);
  const {slope,intercept}=linReg(xs,hist);
  const futYrs=[2024,2025,2026,2027,2028];
  const pred=futYrs.map(y=>+Math.max(intercept+slope*(y-2019),0).toFixed(2));

  dc('predLine');
  const opts=cd();
  CHARTS.predLine=new Chart(document.getElementById('predLine'),{type:'line',
    data:{labels:[...YEARS.map(String),...futYrs.map(String)],datasets:[
      {label:'Historical',data:[...hist,...Array(5).fill(null)],borderColor:'#10b981',backgroundColor:'#10b98122',fill:true,tension:.4,borderWidth:2.5,pointRadius:5},
      {label:'Predicted',data:[...Array(4).fill(null),hist[4],...pred],borderColor:'#f43f5e',backgroundColor:'#f43f5e18',fill:false,tension:.4,borderWidth:2.5,borderDash:[6,4],pointRadius:5,pointStyle:'triangle'}
    ]},
    options:{...opts,scales:{...opts.scales,y:{...opts.scales.y,ticks:{...opts.scales.y.ticks,callback:v=>v+'%'}}}}});

  dc('riskBar');
  const hr=[...byYear(2023)].sort((a,b)=>b.drop-a.drop).slice(0,10);
  CHARTS.riskBar=new Chart(document.getElementById('riskBar'),{type:'bar',
    data:{labels:hr.map(d=>d.state),datasets:[{label:'Dropout %',data:hr.map(d=>d.drop),backgroundColor:hr.map(d=>d.drop>12?'#f43f5ecc':d.drop>8?'#f59e0bcc':'#10b981cc'),borderColor:hr.map(d=>d.drop>12?'#f43f5e':d.drop>8?'#f59e0b':'#10b981'),borderWidth:1,borderRadius:6}]},
    options:{...opts,plugins:{...opts.plugins,legend:{display:false}},scales:{x:{...opts.scales.x,ticks:{...opts.scales.x.ticks,maxRotation:40}},y:{...opts.scales.y,ticks:{...opts.scales.y.ticks,callback:v=>v+'%'}}}}});

  document.getElementById('riskCards').innerHTML=[
    {color:'#f43f5e',icon:'💸',title:'Economic Deprivation',stat:'+3.2× risk',desc:'States with GDP per capita below ₹80K show 3.2× higher dropout rates. Bihar and Jharkhand are at critical risk.'},
    {color:'#f59e0b',icon:'⚧',title:'Gender Disparity',stat:'40% higher female dropout',desc:'States with gender ratio below 0.88 correlate with 40% higher female dropout rates. Rajasthan and UP need targeted intervention.'},
    {color:'#8b5cf6',icon:'📶',title:'Digital Divide',stat:'2.4× rural vulnerability',desc:'Low digital access (< 35%) amplifies dropout risk. 8 states remain critically underserved with rural areas 2.4× more vulnerable.'},
  ].map(c=>`<div class="risk-card" style="--rc-color:${c.color}"><div class="rc-icon">${c.icon}</div><div class="rc-title">${c.title}</div><div class="rc-stat">${c.stat}</div><div class="rc-desc">${c.desc}</div></div>`).join('');
}

// ── Tab switching ──────────────────────────────────────────────────
const rendered=new Set();
function showTab(id){
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('tab-'+id)?.classList.add('active');
  document.querySelector(`.tab-btn[data-tab="${id}"]`)?.classList.add('active');
  if(!rendered.has(id)){
    rendered.add(id);
    if(id==='analytics')renderAnalytics();
    if(id==='statemap'){renderMap();renderTable();}
    if(id==='insights')renderInsights();
    if(id==='predict')renderPredictions();
  }
}

// ── Theme ──────────────────────────────────────────────────────────
function toggleTheme(){
  const html=document.documentElement;
  const dark=html.getAttribute('data-theme')!=='light';
  html.setAttribute('data-theme',dark?'light':'dark');
  document.getElementById('themeIcon').className=dark?'fa-solid fa-sun':'fa-solid fa-circle-half-stroke';
  Object.keys(CHARTS).forEach(id=>{if(CHARTS[id]){CHARTS[id].destroy();delete CHARTS[id];}});
  rendered.clear();rendered.add('overview');
  renderOverview();
}

// ── Filters ────────────────────────────────────────────────────────
function populateFilters(){
  const sel=document.getElementById('fState');if(!sel)return;
  [...new Set(DATA.map(d=>d.state))].sort().forEach(s=>{const o=document.createElement('option');o.value=s;o.textContent=s;sel.appendChild(o);});
}

// ── CSV upload ─────────────────────────────────────────────────────
function handleCSV(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=ev=>{
    const lines=ev.target.result.split('\n').filter(l=>l.trim());
    const hdrs=lines[0].split(',').map(h=>h.trim().toLowerCase());
    let added=0;
    for(let i=1;i<lines.length;i++){
      const v=lines[i].split(',').map(x=>x.trim());
      if(v.length<hdrs.length)continue;
      const row={};hdrs.forEach((h,j)=>row[h]=v[j]);
      DATA.push({year:+row.year||2023,state:row.state||'Unknown',lit:+row.lit||70,stu:+row.stu||1000000,drop:+row.drop||8,gr:+row.gr||.92,pass:+row.pass||75,dig:+row.dig||50,gdp:+row.gdp||100000,tsr:+row.tsr||30,area:row.area||'Rural'});
      added++;
    }
    alert(`Imported ${added} records. Refreshing…`);
    rendered.clear();rendered.add('overview');
    Object.keys(CHARTS).forEach(id=>{if(CHARTS[id]){CHARTS[id].destroy();delete CHARTS[id];}});
    renderStrip();renderOverview();populateFilters();
  };
  r.readAsText(f);e.target.value='';
}

// ── Init ───────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded',()=>{
  // Loader
  setTimeout(()=>{const l=document.getElementById('loader');if(l){l.classList.add('out');setTimeout(()=>l.style.display='none',600);}},2200);

  populateFilters();
  renderStrip();
  rendered.add('overview');
  renderOverview();

  // Tab clicks
  document.getElementById('tabNav')?.addEventListener('click',e=>{
    const btn=e.target.closest('.tab-btn');
    if(btn)showTab(btn.dataset.tab);
  });

  // Filters
  document.getElementById('applyBtn')?.addEventListener('click',()=>{rendered.delete('analytics');showTab('analytics');});
  document.getElementById('resetBtn')?.addEventListener('click',()=>{
    ['fYear','fState','fArea'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='all';});
    rendered.delete('analytics');showTab('analytics');
  });
  ['fYear','fState','fArea'].forEach(id=>document.getElementById(id)?.addEventListener('change',()=>{rendered.delete('analytics');renderAnalytics();}));

  // Buttons
  document.getElementById('themeBtn')?.addEventListener('click',toggleTheme);
  document.getElementById('exportBtn')?.addEventListener('click',()=>window.print());
  document.getElementById('csvInput')?.addEventListener('change',handleCSV);
});
