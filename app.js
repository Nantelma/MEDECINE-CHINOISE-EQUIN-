
const $=s=>document.querySelector(s);let curSym=null;
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe');
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{document.querySelectorAll('nav button').forEach(x=>x.classList.remove('on'));b.classList.add('on');['diag','pts','map'].forEach(t=>$('#'+t).hidden=t!==b.dataset.t)});
function matches(){const q=norm($('#q').value.trim());return Object.entries(DATA.symptoms).filter(([k,v])=>!q||[v[0],...v[2]].some(t=>norm(t).includes(q)||q.includes(norm(t))))}
function showSyms(){const out=matches();$('#symlist').innerHTML=out.length?out.map(([k,v])=>`<span class="chip" data-k="${k}">${v[0]}</span>`).join(''):'<p class="n">Aucun résultat. Essayez : fourbure, épaule, coude, carpe, tendon, hanche, jarret, œil.</p>';
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>pick(c.dataset.k))}
$('#q').oninput=showSyms;showSyms();
$('#f1').onsubmit=e=>{e.preventDefault();const m=matches();if(m.length===1)pick(m[0][0]);else showSyms()};
function pick(k){curSym=k;const ids=new Set();Object.keys(DATA.symSyn[k]).forEach(s=>Object.keys(DATA.synSign[s]).forEach(i=>ids.add(i)));
$('#symname').textContent=DATA.symptoms[k][0];
$('#signbox').innerHTML=[...ids].map(i=>`<label><input type="checkbox" value="${i}"><span>${DATA.signs[i][0]} <small class="n">(${DATA.signs[i][1]})</small></span></label>`).join('');
$('#signs').hidden=false;$('#res').hidden=true;$('#signs').scrollIntoView({behavior:'smooth'})}
$('#validate').onclick=()=>{calc();$('#res').hidden=false;$('#res').scrollIntoView({behavior:'smooth'})};
function calc(){const ch=new Set([...document.querySelectorAll('#signbox input:checked')].map(c=>c.value));
const r=Object.keys(DATA.symSyn[curSym]).map(s=>{const w=DATA.synSign[s];let p=0,m=0,why=[];for(const[i,v]of Object.entries(w)){if(v>0)m+=v;if(ch.has(i)){p+=v;why.push(DATA.signs[i][0])}}return{s,p,m,why}}).sort((a,b)=>b.p-a.p);
$('#synres').innerHTML=r.map(x=>{const pc=Math.max(0,Math.round(100*x.p/x.m));const sy=DATA.syndromes[x.s],pr=DATA.protocols[curSym+'|'+x.s];
return `<div class="card"><span class="pc">${pc}%</span><b>${sy[0]}</b><div class="bar"><i style="width:${pc}%"></i></div><p class="n">${sy[1]}. Principe : ${sy[2]}.</p><p class="n">Signes retenus : ${x.why.join(', ')||'aucun'}</p>
${pr?`<p><b>${pr[0]}</b></p><p>${pr[1].map(p=>`<span class="tag" onclick="fiche('${p}')">${p}</span>`).join('')}</p><p class="n">${pr[2]}</p>`:'<p class="n">Pas de protocole pour cette combinaison.</p>'}</div>`}).join('')}
function fiche(p){const d=DATA.points[p];$('#modal').hidden=false;$('#modal').innerHTML=`<div><h2>${p} · ${d[0]}</h2><p class="n"><i>${d[1]}</i></p><p><b>Méridien :</b> ${d[2]}</p><p><b>Localisation :</b> ${d[3]}</p><p><b>Action :</b> ${d[4]}</p>${d[5]?'<p class="warn">'+d[5]+'</p>':''}<button class="btn" onclick="$('#modal').hidden=true">Fermer</button></div>`}
$('#modal').onclick=e=>{if(e.target.id==='modal')e.target.hidden=true};
function plist(){const q=norm($('#pq').value);$('#plist').innerHTML=Object.entries(DATA.points).filter(([k,d])=>!q||norm(k+' '+d.join(' ')).includes(q)).map(([k,d])=>`<div class="card"><span class="tag" onclick="fiche('${k}')">${k}</span> <b>${d[0]}</b> · ${d[2]}<div class="n">${d[4]}</div></div>`).join('')}
$('#pq').oninput=plist;plist();
const pos={tête:[20,20],antérieur:[90,150],dos:[200,40],postérieur:[320,150]};const cnt={};
let svg='<svg viewBox="0 0 520 420" width="100%"><path d="M60 80 L110 40 L130 90 L190 100 L360 100 Q420 100 430 150 L420 260 L395 260 L385 170 L330 170 L320 260 L295 260 L290 170 L160 170 L150 260 L125 260 L120 150 Q90 130 60 110Z" fill="#efe3d0" stroke="#8a4f63" stroke-width="2"/>';
for(const[k,d]of Object.entries(DATA.points)){const r=d[6];const n=cnt[r]=(cnt[r]||0)+1;const b=pos[r];const x=b[0]+((n-1)%4)*42,y=b[1]+Math.floor((n-1)/4)*20;svg+=`<g onclick="fiche('${k}')" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="7" fill="#8a4f63"/><text x="${x+9}" y="${y+4}">${k}</text></g>`}
$('#mapbox').innerHTML=svg+'</svg>';
