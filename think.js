/* Thinking extras, shared by the Times Tables, Fraction and Clock apps:
   - "Think it through": story problems with more than one step, hints, then
     "how did you work it out?", one way to solve it, and "is there another way?"
   - "Brain Challenge": 8 hard puzzles, one picked each week. A star for trying,
     hints one at a time, the full solution after 3 tries, and a badge for sticking with it.
   The questions come from window.THINK (think-data.js). Everything is saved on this device only. */
(function(){
'use strict';
const css=`
.th .th-intro{display:flex;gap:12px;align-items:center;background:#fff;border:3px solid var(--c);border-radius:22px;padding:10px 14px;margin:6px 0 10px}
.th .th-intro p{margin:0;font-size:18px;line-height:1.35}
.th-big{font-size:46px;line-height:1;flex:none}
.th-h{font-size:22px;margin:20px 0 8px}
.th-note{color:#5d6585;font-size:15px;margin:6px 2px}
.th-sum{font-weight:800;font-size:19px;margin:4px 2px 8px}
.th-row{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border:3px solid var(--c);border-radius:20px;padding:10px 12px;min-height:72px;margin:0 0 10px;font:inherit;color:inherit;cursor:pointer}
.th-row .e{font-size:34px;line-height:1;flex:none}
.th-row .t{flex:1}
.th-row b{display:block;font-size:20px;line-height:1.15}
.th-row .t span{display:block;color:#5d6585;font-size:15px}
.th-row .ic{font-size:20px;flex:none;color:#1f9d55;font-weight:800;white-space:nowrap}
.th-row.lock{border-style:dashed;border-color:#cfd3e2;color:#9aa1b8;cursor:default;background:transparent}
.th-row.hot{border-width:4px;box-shadow:0 0 0 5px #ffc53155;background:#fffaf0}
.th-q{background:#fff;border:3px solid var(--c);border-radius:22px;padding:14px;font-size:21px;line-height:1.45;overflow:hidden}
.th-q small{display:block;color:#5d6585;font-size:15px}
.th-q.th-small{font-size:17px;border-width:2px}
.th-who{float:left;font-size:44px;line-height:1;margin:2px 10px 2px 0}
.th-pic{clear:both;text-align:center;margin-top:8px}
.th-pic svg{max-width:100%;height:auto}
.th-hint{background:#fff8dc;border:2px solid #ffd966;border-radius:16px;padding:8px 12px;margin-top:10px;font-size:18px;line-height:1.45;animation:thpop .3s both}
.th-hint b{color:#9a6b00;margin-right:4px}
@keyframes thpop{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.th-ans{display:flex;align-items:center;justify-content:center;gap:8px;margin:16px 0 4px;font-size:44px;font-weight:800;flex-wrap:wrap}
.th-box{display:inline-flex;align-items:center;justify-content:center;min-width:2.6em;min-height:1.5em;border-bottom:6px solid var(--c);color:var(--c);padding:0 6px}
.th-ph{color:#c8cde0}
.th-unit{font-size:32px;color:#1d2340}
.th-unit.sm{font-size:22px;color:#5d6585;font-weight:700}
.th-fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;font-weight:800;margin:0 .08em}
.th-fr>span:first-child{border-bottom:.08em solid currentColor;padding:0 .12em .05em}
.th-fr>span:last-child{padding:.05em .12em 0}
.th-box .th-fr{font-size:.72em}
.th-msg{margin:8px 0;border-radius:18px;font-size:19px;line-height:1.35;text-align:center}
.th-msg:empty{display:none}
.th-msg.try{background:#fff1e8;border:3px solid #ffd2bd;color:#9c3b17;padding:10px 12px}
.th-msg.ok{background:#e3f6ea;border:3px solid #9fd8b4;color:#156b3a;padding:10px 12px;font-weight:700}
.th-msg.info{background:#eef2fb;color:#3c4566;padding:8px 12px}
.th-you{display:block;font-size:15px;opacity:.8;font-weight:500}
.th-prize{margin-top:8px;font-weight:800;font-size:19px;color:#7a5000;background:#fff3c4;border-radius:14px;padding:6px 10px}
.th-keys{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px}
.th-key{min-height:62px;border-radius:18px;border:3px solid #dfe3ef;background:#fff;font:inherit;font-size:30px;font-weight:800;color:#1d2340;box-shadow:0 4px 0 #dfe3ef;cursor:pointer;touch-action:manipulation}
.th-key:active{transform:translateY(3px);box-shadow:none}
.th-key.go{grid-column:1/-1;background:#1f9d55;border-color:#1f9d55;color:#fff;box-shadow:0 4px 0 #157a40}
.th-tools .btn{margin-top:12px}
.th .btn:disabled{opacity:.5;cursor:default}
.th-ok{background:#e3f6ea;border:3px solid #9fd8b4;color:#156b3a;border-radius:20px;padding:12px 14px;font-size:21px;font-weight:800;margin:6px 0 12px;text-align:center}
.th-card2{background:#fff;border:2px solid #e2e4ee;border-radius:20px;padding:12px 14px;margin:12px 0}
.th-card2 h4{margin:0 0 6px;font-size:21px;color:var(--c);line-height:1.2}
.th-card2 p{margin:6px 0}
.th-card2.mine{border:3px solid var(--c)}
.th-card2.ask{background:#f6f2ff;border-color:#d9cdf6}
.th-card2.w2{background:#eefaf3;border-color:#bfe6cf;animation:thpop .3s both}
.th-steps{margin:4px 0;padding-left:26px;font-size:19px;line-height:1.45}
.th-steps li{margin:5px 0}
.th-ta{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:19px;line-height:1.4;border:3px solid #dfe3ef;border-radius:16px;padding:10px 12px;margin:6px 0;resize:vertical;background:#fcfcff;color:#1d2340}
.th-ta:focus{outline:none;border-color:var(--c)}
.th-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.th-chip{border:2px solid var(--c);background:#fff;color:var(--c);border-radius:999px;padding:4px 12px;min-height:42px;font:inherit;font-size:16px;font-weight:700;cursor:pointer}
.th-pre{white-space:pre-wrap;background:#fafbff;border-radius:12px;padding:8px 10px;margin:4px 0;font-size:18px}
.th-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}
.th-stats span{background:#fff;border:2px solid #e2e4ee;border-radius:16px;text-align:center;font-size:26px;font-weight:800;padding:6px 4px;line-height:1.1}
.th-stats small{display:block;font-size:13px;color:#5d6585;font-weight:600}
.th-rules{margin:0;padding:0;list-style:none;font-size:17px;line-height:1.4}
.th-rules li{margin:6px 0}
.th-tag{display:inline-block;background:#ffc531;color:#5a3d00;font-weight:800;border-radius:999px;padding:2px 12px;margin:4px 0 8px;font-size:16px}
.th-status{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}
.th-status:empty{display:none}
.th-status span{background:#fff;border:2px solid #e2e4ee;border-radius:999px;padding:2px 10px;font-size:15px;font-weight:700}
.th-card{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border:3px solid var(--k);border-radius:22px;padding:12px 14px;min-height:84px;margin:0 0 10px;font:inherit;color:inherit;cursor:pointer}
.th-card .e{font-size:40px;line-height:1;flex:none}
.th-card .t{flex:1}
.th-card b{display:block;font-size:21px;line-height:1.1}
.th-card .t span{display:block;color:#5d6585;font-size:15px;line-height:1.25}
.th-card .pill{flex:none;background:#ffc531;color:#5a3d00;border-radius:999px;font-size:13px;font-weight:800;padding:2px 8px}
`;
const tag=document.createElement('style');tag.textContent=css;document.head.appendChild(tag);

const cfg=()=>window.THINK;
let D=null,cur=null;
function data(){if(D)return D;try{D=JSON.parse(localStorage.getItem(cfg().key))}catch(e){}if(!D||D.v!==1)D={v:1,r:{},c:{}};return D}
function save(){try{localStorage.setItem(cfg().key,JSON.stringify(D))}catch(e){}}
const $=id=>document.getElementById(id);
function show(h){$('app').innerHTML=h;scrollTo(0,0)}
const snd=(f,d)=>{try{if(window.tone)window.tone(f,d)}catch(e){}};
const ding=()=>snd([660,880],.12),boop=()=>snd([330,262],.14),yay=()=>snd([523,659,784,1047],.13);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fr=(n,d)=>`<span class="th-fr"><span>${n}</span><span>${d}</span></span>`;
const head=(t,back)=>`<div class="bar"><button class="back" onclick="${back}" aria-label="Back">‹</button><h3>${esc(t)}</h3></div>`;
const page=(inner,col)=>`<main class="wrap th" style="--c:${col||cfg().color}">${inner}</main>`;
const steps=a=>`<ol class="th-steps">${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const pre=p=>p.pre?`<span class="th-unit">${esc(p.pre)}</span>`:'';
const post=p=>p.post?`<span class="th-unit sm">${esc(p.post)}</span>`:'';
const isT=p=>!!p.ans&&p.ans.m!==undefined; // the answer is a time, like 3:45
function ansHtml(p){const a=p.ans,v=typeof a==='number'?String(a):isT(p)?`${a.h}:${String(a.m).padStart(2,'0')}`:fr(a.n,a.d);return `<b>${p.pre?esc(p.pre)+(p.pre.length>1?' ':''):''}${v}${p.post?' '+esc(p.post):''}</b>`}
function typed(s){return s.includes('/')?fr(esc(s.split('/')[0]||'?'),esc(s.split('/')[1]||'?')):esc(s)}

// answers: whole numbers, or fractions typed like 3/8 (equal fractions count too)
function parse(s){if(!s)return null;if(s.includes('/')){const[a,b]=s.split('/');if(a===''||b===''||+b===0)return null;return{n:+a,d:+b}}return{n:+s,d:1}}
function parseT(s){const m=/^(\d{1,2}):(\d\d)$/.exec(s)||/^(\d{1,2})(\d\d)$/.exec(s)||/^(\d{1,2})$/.exec(s);if(!m)return null;const h=+m[1],n=+(m[2]||0);return h>23||n>59?null:{h,m:n}}
function check(inp,ans){if(ans.m!==undefined){const v=parseT(inp);return v===null?null:v.h%12===ans.h%12&&v.m===ans.m?2:0}const v=parse(inp);if(!v)return null;const a=typeof ans==='number'?{n:ans,d:1}:ans;if(v.n*a.d!==a.n*v.d)return 0;return(v.n===a.n&&v.d===a.d)||a.d===1?2:1}

// number pad
function pad(){const k=['1','2','3','4','5','6','7','8','9',isT(curP())?':':cfg().slash?'/':'','0','⌫'];return `<div class="th-keys">${k.map(x=>x?`<button class="th-key" data-k="${x}" aria-label="${x==='⌫'?'delete':x}">${x}</button>`:'<span></span>').join('')}<button class="th-key go" data-k="ok">Check ✔</button></div>`}
function key(k){if(!cur)return;if(k==='ok')return cur.ok();if(k==='⌫')cur.inp=cur.inp.slice(0,-1);else if(k==='/'||k===':'){if(!cur.inp||cur.inp.includes(k))return;cur.inp+=k}else{if(cur.inp.length>=6)return;cur.inp+=k}drawBox()}
function bindPad(fn){cur.ok=fn;const p=$('th-pad');if(p)p.onclick=e=>{const b=e.target.closest('[data-k]');if(b)key(b.dataset.k)}}
document.addEventListener('keydown',e=>{if(!cur||!$('th-pad')||/TEXTAREA|INPUT/.test((document.activeElement||{}).tagName||''))return;
 if(/^[0-9]$/.test(e.key))key(e.key);else if(e.key==='/'&&cfg().slash)key('/');else if(e.key===':'&&isT(curP()))key(':');else if(e.key==='Backspace')key('⌫');else if(e.key==='Enter')key('ok');else return;e.preventDefault()});
function drawBox(){const b=$('th-box');if(b)b.innerHTML=cur.inp?typed(cur.inp):'<span class="th-ph">?</span>'}
function msg(h,cls){const m=$('th-msg');if(!m)return;m.className='th-msg '+cls;m.innerHTML=h}
const curP=()=>cur.kind==='r'?cfg().reason[cur.i]:cfg().puzzles[cur.i];

const need=p=>!cur.inp?'Type your answer first, then press Check.':isT(p)?'Type a time like 3:45. Use the : key.':'Finish your fraction: type the bottom number too.';

// hints, one at a time
function hint(){const p=curP();if(cur.kind==='c'){const s=cst(p.id);if(!s.tries)return;if(s.hints<p.hints.length){s.hints++;save()}cur.hints=s.hints}else if(cur.hints<p.hints.length)cur.hints++;
 drawHints();hintBtn();const last=$('th-hints').lastElementChild;if(last)last.scrollIntoView({block:'center',behavior:'smooth'})}
function drawHints(){const p=curP(),el=$('th-hints');if(el)el.innerHTML=p.hints.slice(0,cur.hints).map((h,j)=>`<div class="th-hint"><b>💡 Hint ${j+1}</b>${h}</div>`).join('')}
function hintBtn(){const p=curP(),b=$('th-hint');if(!b)return;const left=p.hints.length-cur.hints;
 if(cur.kind==='c'&&!cst(p.id).tries){b.disabled=true;b.textContent='💡 Hints open after your first try';return}
 b.disabled=left<=0;b.textContent=left<=0?'💡 No more hints':`💡 Hint ${cur.hints+1} of ${p.hints.length}`}

/* ---------- Think it through ---------- */
const solved=id=>!!(data().r[id]&&data().r[id].ok);
function lvlOpen(l){if(l===1)return true;const prev=cfg().reason.filter(p=>p.lvl===l-1);return prev.filter(p=>solved(p.id)).length>=Math.min(3,prev.length)}
function nextOpen(after){const R=cfg().reason;for(let k=1;k<=R.length;k++){const j=(after+k)%R.length;if(!solved(R[j].id)&&lvlOpen(R[j].lvl))return j}return -1}
function rList(){data();const R=cfg().reason,L=cfg().levels||['Two steps','More steps','Think backwards'],n=R.filter(p=>solved(p.id)).length,nx=nextOpen(-1);
 let h=head('Think it through','home()')+`<div class="th-intro"><span class="th-big">🧩</span><p>Story problems with <b>more than one step</b>. Stuck? Use a 💡 hint. When you get it right, you can write <b>how you worked it out</b>.</p></div><p class="th-sum">✔ ${n} of ${R.length} solved</p>`;
 if(nx>=0)h+=`<button class="btn" onclick="TH.rOpen(${nx})">▶ Next: ${esc(R[nx].title)}</button>`;
 [1,2,3].forEach(l=>{const ps=R.map((p,i)=>[p,i]).filter(x=>x[0].lvl===l);if(!ps.length)return;const op=lvlOpen(l);
  h+=`<h2 class="th-h">Level ${l}: ${L[l-1]}</h2>`+(op?'':`<p class="th-note">🔒 Solve 3 problems in Level ${l-1} to open this level.</p>`);
  ps.forEach(([p,i])=>{const s=data().r[p.id]||{};
   h+=`<button class="th-row ${op?'':'lock'}" ${op?`onclick="TH.rOpen(${i})"`:'disabled'}><span class="e">${op?p.e:'🔒'}</span><span class="t"><b>${esc(p.title)}</b><span>${s.ok?(s.other?'Solved · 2 ways':'Solved'):s.seen?'You saw one way. Try it again!':'Not tried yet'}</span></span><span class="ic">${s.ok?'✔':''}</span></button>`})});
 const nb=R.filter(p=>data().r[p.id]&&data().r[p.id].mine).length;
 h+=`<button class="btn alt" onclick="TH.book()">📓 My thinking book (${nb})</button>`;
 cur=null;show(page(h))}
function rOpen(i){const p=cfg().reason[i];cur={kind:'r',i,inp:'',hints:0,wrong:0};
 show(page(head(p.title,'TH.rList()')+`<div class="th-q"><span class="th-who">${p.e}</span>${p.q}</div><div id="th-hints"></div>
 <div class="th-ans">${pre(p)}<span class="th-box" id="th-box"></span>${post(p)}</div><div id="th-msg" class="th-msg"></div><div id="th-pad">${pad()}</div>
 <div class="th-tools"><button class="btn alt" id="th-hint" onclick="TH.hint()"></button><div id="th-way"></div></div>`));
 drawBox();bindPad(rCheck);hintBtn()}
function rCheck(){const p=curP(),r=check(cur.inp,p.ans);if(r===null)return msg(need(p),'info');
 const s=data().r[p.id]||(data().r[p.id]={});s.tries=(s.tries||0)+1;
 if(r){s.ok=1;s.d=today();save();ding();return rExplain(r===1)}
 cur.wrong++;save();boop();const was=cur.inp;cur.inp='';drawBox();
 const t=['Not yet. Check each step again.','Not quite. Which step could you check?','Keep going, you can do it!'][Math.min(cur.wrong-1,2)];
 msg(`${t}${cur.hints<p.hints.length?' Tap 💡 for a hint.':''}<span class="th-you">You tried ${typed(was)}</span>`,'try');
 if(cur.wrong>=3)$('th-way').innerHTML=`<button class="btn alt" onclick="TH.rShow()">👀 Show me one way</button>`}
const STARTS=['First I','Then I','I knew that','So the answer is'];
function rExplain(eq){const p=curP();
 show(page(head(p.title,'TH.rList()')+`<div class="th-ok">🎉 Yes! The answer is ${ansHtml(p)}.${eq?'<br><small>You wrote it a different way, which is fine too!</small>':''}</div>
 <div class="th-q th-small"><span class="th-who">${p.e}</span>${p.q}</div>
 <div class="th-card2"><h4>✏️ How did you work it out?</h4><p>Want to write the steps you used? There is no wrong way to explain. You can skip this too.</p>
 <div class="th-chips">${STARTS.map(x=>`<button class="th-chip" onclick="TH.start('${x}')">${x}…</button>`).join('')}</div>
 <textarea id="th-mine" class="th-ta" rows="5" placeholder="First I…"></textarea><div id="th-msg" class="th-msg"></div>
 <button class="btn" onclick="TH.saveMine()">Save my thinking ➜</button>
 <button class="btn alt" onclick="TH.saveMine(1)">Skip ➜</button></div>`))}
function start(x){const t=$('th-mine');if(!t)return;t.value+=(t.value&&!/\n$/.test(t.value)?'\n':'')+x+' ';t.focus();t.setSelectionRange(t.value.length,t.value.length)}
function saveMine(skip){const p=curP(),t=skip?'':$('th-mine').value.trim();
 if(t){data().r[p.id].mine=t;save()}rCompare()}
function rCompare(){const p=curP(),s=data().r[p.id];
 show(page(head(p.title,'TH.rList()')+`${s.mine?`<div class="th-card2 mine"><h4>🧒 Your way</h4><p class="th-pre">${esc(s.mine)}</p></div>`:''}
 <div class="th-card2"><h4>✅ One way to solve it</h4>${steps(p.way)}</div>
 <div class="th-card2 ask"><h4>🤔 Is there another way?</h4><p>${p.ask||'Could you draw it, count it, or do the steps in a different order?'}</p>
 <textarea id="th-other" class="th-ta" rows="3" placeholder="Another way could be…">${esc(s.other||'')}</textarea>
 <button class="btn alt" id="th-w2b" onclick="TH.another()">Show me another way</button><div id="th-w2"></div></div>
 <button class="btn" onclick="TH.rNext()">Next problem ➜</button>`))}
function keepOther(){const p=curP(),o=$('th-other');if(o&&o.value.trim()){data().r[p.id].other=o.value.trim();save()}}
function another(){const p=curP();keepOther();$('th-w2b').remove();
 $('th-w2').innerHTML=`<div class="th-card2 w2"><h4>💡 ${p.way2name}</h4>${steps(p.way2)}<p class="th-note">Was your way like one of these, or different? Every way that works is a good way!</p></div>`;
 $('th-w2').scrollIntoView({block:'nearest',behavior:'smooth'})}
function rNext(){keepOther();const j=nextOpen(cur.i);if(j>=0)rOpen(j);else rList()}
function rShow(){const p=curP(),s=data().r[p.id]||(data().r[p.id]={});s.seen=1;save();
 show(page(head(p.title,'TH.rList()')+`<div class="th-q th-small"><span class="th-who">${p.e}</span>${p.q}</div>
 <div class="th-card2"><h4>✅ One way to solve it</h4>${steps(p.way)}<p>The answer is ${ansHtml(p)}.</p></div>
 <div class="th-card2 w2"><h4>💡 ${p.way2name}</h4>${steps(p.way2)}</div>
 <p class="th-note">Well done for sticking with it. Come back and try this one again later: it will still be waiting!</p>
 <button class="btn" onclick="TH.rNext()">Next problem ➜</button>`))}
function book(){const R=cfg().reason,items=R.filter(p=>data().r[p.id]&&data().r[p.id].mine);
 let h=head('My thinking book','TH.rList()')+`<p class="th-note">Everything here was written by you. It is saved on this device only.</p>`;
 if(!items.length)h+=`<div class="th-card2"><p>Solve a problem in “Think it through” and your explanations will appear here.</p></div>`;
 items.forEach(p=>{const s=data().r[p.id];h+=`<div class="th-card2"><h4>${p.e} ${esc(p.title)}</h4><div class="th-q th-small">${p.q}</div><p><b>My way:</b></p><p class="th-pre">${esc(s.mine)}</p>${s.other?`<p><b>Another way:</b></p><p class="th-pre">${esc(s.other)}</p>`:''}<p class="th-note">${s.d||''}</p></div>`});
 cur=null;show(page(h))}

/* ---------- Brain Challenge ---------- */
const EPOCH=new Date(2026,11,14).getTime(); // Monday 14 December 2026: puzzle 1's week
function hot(){const n=cfg().puzzles.length,w=Math.floor((Date.now()-EPOCH)/(7*864e5));return((w%n)+n)%n}
function cst(id){const c=data().c;return c[id]||(c[id]={tries:0,wrong:0,hints:0,days:[]})}
const cget=id=>data().c[id]||{};
function pRow(p,i,isHot){const s=cget(p.id),st=s.solved?'Solved!':s.shown?'Solution seen':s.tries?`${s.tries} ${s.tries===1?'try':'tries'} so far`:'Not tried yet';
 return `<button class="th-row ${isHot?'hot':''}" onclick="TH.cOpen(${i})"><span class="e">${p.e}</span><span class="t"><b>${esc(p.title)}</b><span>${st}</span></span><span class="ic">${s.tries?'⭐':''}${s.badge?'🏅':''}${s.solved?'✔':''}</span></button>`}
function cHome(){data();const P=cfg().puzzles,h0=hot(),all=P.map(p=>cget(p.id));
 const tried=all.filter(s=>s.tries).length,badges=all.filter(s=>s.badge).length,done=all.filter(s=>s.solved).length;
 let h=head('Brain Challenge','home()')+`<div class="th-intro"><span class="th-big">🧠</span><p>Really hard puzzles to stretch your brain. You don't have to get them straight away. <b>Sticking with it is what counts!</b></p></div>
 <div class="th-stats"><span>⭐ ${tried}<small>for trying</small></span><span>🏅 ${badges}<small>badges</small></span><span>✔ ${done}<small>solved</small></span></div>
 <h2 class="th-h">This week's puzzle</h2>${pRow(P[h0],h0,true)}<p class="th-note">A new puzzle is picked every Monday.</p>
 <div class="th-card2"><h4>How it works</h4><ul class="th-rules"><li>⭐ You get a star just for having a go.</li><li>💡 Hints come one at a time, after your first try.</li><li>👀 After 3 tries you can see the full solution, but see if you can get there first!</li><li>🏅 Keep trying (3 tries, or come back on another day) to earn a <b>Sticking-with-it badge</b>.</li></ul></div>
 <h2 class="th-h">All puzzles</h2>`+P.map((p,i)=>i===h0?'':pRow(p,i,false)).join('');
 cur=null;show(page(h,cfg().challengeColor))}
function cOpen(i){const p=cfg().puzzles[i],s=cst(p.id),done=s.solved||s.shown;cur={kind:'c',i,inp:'',hints:s.hints||0};
 show(page(head(p.title,'TH.cHome()')+(i===hot()?`<div class="th-tag">⭐ This week's puzzle</div>`:'')+
 `<div class="th-q"><span class="th-who">${p.e}</span>${p.q}${p.pic?`<div class="th-pic">${p.pic}</div>`:''}</div><div class="th-status" id="th-status"></div><div id="th-hints"></div>
 ${done?'':`<div id="th-play"><div class="th-ans">${pre(p)}<span class="th-box" id="th-box"></span>${post(p)}</div><div id="th-msg" class="th-msg"></div><div id="th-pad">${pad()}</div></div>`}
 <div class="th-tools">${done?'':`<button class="btn alt" id="th-hint" onclick="TH.hint()"></button>`}<div id="th-way"></div></div><div id="th-sol"></div>
 <button class="btn alt" onclick="TH.cHome()">Back to all puzzles</button>`,cfg().challengeColor));
 drawHints();status();if(done)drawSol();else{drawBox();bindPad(cCheck);hintBtn();solBtn()}}
function status(){const p=curP(),s=cst(p.id),el=$('th-status');if(!el)return;
 el.innerHTML=s.tries?`<span>Tries: ${s.tries}</span><span>⭐ Star for trying</span>${s.badge?'<span>🏅 Sticking-with-it badge</span>':''}${s.solved?'<span>✔ Solved</span>':''}`:''}
function solBtn(){const p=curP(),s=cst(p.id),el=$('th-way');if(!el||s.solved||s.shown)return;
 el.innerHTML=s.wrong>=3?`<button class="btn alt" onclick="TH.cSol()">👀 Show the full solution</button>`:`<p class="th-note" style="text-align:center">The full solution opens after ${3-s.wrong} more ${3-s.wrong===1?'try':'tries'}.</p>`}
const KEEP=['Not yet, but every try teaches your brain something.','Good thinking! Have another go.','Hard puzzles take time. Keep going!','Mistakes help you learn. Want the next hint?','You are sticking with it. That is brilliant!'];
function cCheck(){const p=curP(),s=cst(p.id),r=check(cur.inp,p.ans);if(r===null)return msg(need(p),'info');
 const first=!s.tries;s.tries++;const d=today();if(!s.days.includes(d))s.days.push(d);
 let extra=first?`<div class="th-prize">⭐ You earned a star just for trying!</div>`:'';
 if(r)s.solved=1;else s.wrong++;
 if(!s.badge&&(s.tries>=3||s.days.length>=2||(s.solved&&s.wrong>=1))){s.badge=1;extra+=`<div class="th-prize">🏅 Sticking-with-it badge! You kept going when it was hard.</div>`}
 save();const was=cur.inp;cur.inp='';
 if(r){yay();$('th-play').innerHTML=`<div id="th-msg" class="th-msg"></div>`;const hb=$('th-hint');if(hb)hb.remove();$('th-way').innerHTML='';
  msg(`🎉 You solved it! The answer is ${ansHtml(p)}.<br>${s.wrong?`You didn't give up, and you got there. That's what real mathematicians do!`:`Wow, first time! Read the solution and see if your thinking matched.`}${extra}`,'ok');drawSol();status();return}
 boop();drawBox();msg(`${KEEP[Math.min(s.wrong-1,KEEP.length-1)]}<span class="th-you">You tried ${typed(was)}</span>${extra}`,'try');hintBtn();solBtn();status()}
function cSol(){const p=curP(),s=cst(p.id);if(!confirm('Are you sure? You can keep trying, or look at the full solution now.'))return;s.shown=1;save();cOpen(cur.i)}
function drawSol(){const p=curP(),s=cst(p.id),el=$('th-sol');if(!el)return;
 el.innerHTML=`<div class="th-card2 w2"><h4>🔑 Full solution</h4>${steps(p.sol)}<p>The answer is ${ansHtml(p)}.</p></div>`+(s.shown&&!s.solved?`<p class="th-note">Well done for sticking with it! Try explaining this solution to a grown-up in your own words.</p>`:'')}

/* ---------- home cards ---------- */
function cards(){const c=cfg();if(!c)return'';data();const R=c.reason,P=c.puzzles,n=R.filter(p=>solved(p.id)).length,h0=hot(),hs=cget(P[h0].id),badges=P.filter(p=>cget(p.id).badge).length;
 return `<h2>Thinking</h2><button class="th-card" style="--k:${c.color}" onclick="TH.rList()"><span class="e">🧩</span><span class="t"><b>Think it through</b><span>Story problems with more than one step. ${n} of ${R.length} solved</span></span></button>
 <button class="th-card" style="--k:${c.challengeColor}" onclick="TH.cHome()"><span class="e">🧠</span><span class="t"><b>Brain Challenge</b><span>This week: ${esc(P[h0].title)}${badges?` · 🏅 ${badges}`:''}</span></span>${hs.tries?'':'<span class="pill">NEW</span>'}</button>`}
function reset(){D={v:1,r:{},c:{}};save()}

window.TH={rList,rOpen,hint,rShow,start,saveMine,another,rNext,book,cHome,cOpen,cSol,reset,hot};
window.thinkCards=cards;
})();
