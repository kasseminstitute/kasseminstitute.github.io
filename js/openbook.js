(()=>{const R=document.querySelector('.ob');if(!R)return;const B=window.KMW_OB||JSON.parse(R.querySelector('script').textContent),st=R.querySelector('.ob-st'),bk=R.querySelector('.ob-bk'),ti=R.querySelector('.ob-ti'),[pv,nx]=R.querySelectorAll('.ob-ar'),zm=R.querySelector('.ob-zm'),ages=[...R.querySelectorAll('.ob-ag button')],dl=R.querySelector('dialog');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,N=9,rad=Math.PI/180,lerp=(a,b,k)=>a+(b-a)*k;
let lv=R.dataset.l,one=false,pw=0,ph=0,S=[],at=0,fly=null,touched=false,run=0,tx=0,ty=0;
const src=(l,i)=>i<0?`/img/books/KMW-01-${l}/cover.webp`:`/img/openbook/${l}-${i+1}.webp`,END='/img/openbook/endpaper.webp',BL='';
const pic=(i,l=lv)=>({u:src(l,i),i,t:i<0?'Words and Worlds, age '+B[l].age:B[l].pages[i],cv:i<0});
const spreads=()=>{const p=[0,1,2,3,4,5].map(i=>pic(i)),c=pic(-1),e={end:1,t:'The rest of the year is waiting'},x={u:END,t:''},b={u:BL,t:''};
 return one?[{r:c},...p.map((q,i)=>({l:i?b:x,r:q})),{l:b,r:e}]:[{r:c},{l:x,r:p[0]},{l:p[1],r:p[2]},{l:p[3],r:p[4]},{l:p[5],r:e}]};
const el=(c,p)=>{const d=document.createElement('div');d.className=c;(p||bk).append(d);return d};
const load=u=>{if(u){const i=new Image;i.src=u}};
let L,Rr,bl,br;
const face=(d,p)=>{if(!d)return;d.classList.toggle('cv',!!(p&&p.cv));d.style.visibility=p?'visible':'hidden';d.style.backgroundImage=p&&p.u?`url("${p.u}")`:'none';const o=d.querySelector('.ob-end');if(o)o.remove();
 if(p&&p.end){const b=B[lv],q=el('ob-end',d);q.innerHTML=`<strong>The rest of the year is waiting</strong><span>${b.n} colour pages of games, stories and words to say, for age ${b.age}.</span><a href="${b.url}">See the whole book</a><a href="${b.sample}" target="_blank" rel="noopener">Print eight free pages</a>`}};
const slide=k=>{bk.style.transform=`translateX(${(one?-pw*1.5:lerp(-pw*1.5,-pw,k))}px) rotateX(${14+ty}deg) rotateY(${tx}deg)`};
const opened=()=>at>0?1:0;
const draw=()=>{const s=S[at];face(L,s.l);face(Rr,s.r);bl.style.opacity=at?1:0;slide(opened());pv.disabled=at===0;nx.disabled=at===S.length-1;
 const t=[s.l&&s.l.i>=0&&s.l.t,s.r&&s.r.t].filter(Boolean).join(' · ');ti.textContent=t;zm.disabled=![s.l,s.r].some(p=>p&&p.i!=null);[at+1,at+2].forEach(i=>S[i]&&[S[i].l,S[i].r].forEach(p=>p&&load(p.u)))};
const size=()=>{const w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;const o=innerWidth<=900;one=o;ph=Math.min(h*(o?.93:.67),(o?w*.66:(w-34)/2)*1.294);pw=Math.floor(ph/1.294/N)*N;ph=Math.round(pw*1.294);
 bk.style.width=pw*2+'px';bk.style.height=ph+'px';R.style.setProperty('--pw',pw+'px')};
const build=()=>{run++;bk.textContent='';fly=null;size();S=spreads();at=Math.min(at,S.length-1);const sh=el('ob-sh');if(one)sh.style.left='46%';bl=el('ob-bd l');br=el('ob-bd r');L=el('ob-pg l');Rr=el('ob-pg r');[L,Rr].forEach(d=>d.append(document.createElement('i')));draw()};
/* the sheet in the air: fwd leaves the right side of spread a and lands as the left side of spread a+1 */
const lift=a=>{const f=S[a].r,b=S[a+1].l||{},hard=f.cv,n=hard?1:N,sw=pw/n,box=el('ob-fl'),parts=[];let p=box;for(let i=0;i<n;i++){const d=document.createElement('div');d.style.width=sw+'px';if(i)d.style.left=sw+'px';
 const F=document.createElement('b'),K=document.createElement('b');for(const[x,o,u]of[[F,-i*sw,f.u],[K,-(n-1-i)*sw,b.u]]){x.style.backgroundImage=u?`url("${u}")`:'none';x.style.backgroundSize=`${pw}px ${ph}px`;x.style.backgroundPosition=`${o}px 0`}d.append(F,K);p.append(d);p=d;parts.push(d)}
 face(Rr,S[a+1].r);face(L,S[a].l);return{a,box,parts,hard,p:0}};
const pose=(F,p)=>{F.p=p;const n=F.parts.length,c=F.hard?0:-74*Math.sin(2*Math.PI*p)*(1-.25*p),d=c/n,a0=-180*p-(F.hard?0:c*.42);let A=0;
 F.parts.forEach((x,i)=>{const r=i?d:Math.max(-180,Math.min(0,a0));A+=r;x.style.transform=`rotateY(${r}deg)`;x.style.setProperty('--s',(.42*(1-Math.abs(Math.cos(A*rad)))).toFixed(3))});
 const s=Math.sin(Math.PI*p);Rr.lastElementChild.style.opacity=L.lastElementChild.style.opacity=0;Rr.querySelector('i').style.opacity=.26*s*(p<.5?1:.4);L.querySelector('i').style.opacity=.26*s*(p>.5?1:.3);
 if(F.a===0){bl.style.opacity=p>.5?1:0;slide(p)}};
const drop=F=>{F.box.remove();fly=null;L.querySelector('i').style.opacity=Rr.querySelector('i').style.opacity=0;draw()};
const glide=(F,to,done)=>{const id=++run,from=F.p,D=Math.max(260,(F.hard?1050:860)*Math.abs(to-from)),t0=performance.now();const f=t=>{if(id!==run)return;const k=Math.min(1,(t-t0)/D),q=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;pose(F,lerp(from,to,q));k<1?requestAnimationFrame(f):done()};requestAnimationFrame(f)};
const settle=(F,fwd)=>{F.to=fwd?F.a+1:F.a;glide(F,fwd?1:0,()=>{at=F.to;drop(F)})};
const finish=()=>{if(fly){run++;const F=fly;at=F.to!=null?F.to:F.p>.5?F.a+1:F.a;drop(F)}};
const go=d=>{finish();const to=at+d;if(to<0||to>=S.length)return;if(still){at=to;draw();return}fly=lift(d>0?at:to);pose(fly,d>0?0:1);settle(fly,d>0)};
const mine=()=>{touched=true};
nx.addEventListener('click',()=>{mine();go(1)});pv.addEventListener('click',()=>{mine();go(-1)});
ages.forEach(b=>b.addEventListener('click',()=>{mine();if(b.dataset.l===lv)return;finish();lv=b.dataset.l;ages.forEach(x=>x.setAttribute('aria-pressed',x===b));const put=()=>{at=still?1:0;build();if(!still){bk.animate([{opacity:0,translate:'0 -46px'},{opacity:1,translate:'0 0'}],{duration:420,easing:'cubic-bezier(.2,.8,.3,1)'});setTimeout(()=>{if(at===0&&!fly)go(1)},620)}};
 if(still)return put();bk.animate([{opacity:1},{opacity:0,translate:'0 40px'}],{duration:220,easing:'ease-in',fill:'none'}).onfinish=put}));
/* drag a page, or tap a side */
let g=null;st.addEventListener('pointerdown',v=>{if(v.button||v.target.closest('a'))return;finish();g={x:v.clientX,t:v.timeStamp,d:0,id:v.pointerId}});
addEventListener('pointermove',v=>{if(g&&v.pointerId===g.id){const x=v.clientX-g.x;if(!g.d){if(Math.abs(x)<7||still)return;const d=x<0?1:-1,to=at+d;if(to<0||to>=S.length){g=null;return}mine();try{st.setPointerCapture(g.id)}catch(_){}run++;g.d=d;fly=lift(d>0?at:to);pose(fly,d>0?0:1)}
 const k=Math.max(0,Math.min(1,Math.abs(x)*(Math.sign(x)===-g.d?1:0)/(pw*1.5)));pose(fly,g.d>0?k:1-k);g.k=k;return}
 if(!fly&&!still&&v.pointerType==='mouse'&&!one&&st.matches(':hover')){const r=st.getBoundingClientRect();tx=((v.clientX-r.left)/r.width-.5)*7;ty=-((v.clientY-r.top)/r.height-.5)*4;slide(opened())}});
const up=v=>{if(!g||v.pointerId!==g.id)return;const q=g;g=null;if(q.d){const quick=v.timeStamp-q.t<320&&q.k>.05;if(fly)settle(fly,(q.k>.28||quick)===(q.d>0));return}if(v.type==='pointercancel')return;const r=bk.getBoundingClientRect();mine();const m=one?r.right-pw*.62:r.left+r.width/2;go(at===0||v.clientX>m?1:-1)};
addEventListener('pointerup',up);addEventListener('pointercancel',up);st.addEventListener('dragstart',v=>v.preventDefault());
R.addEventListener('keydown',v=>{if(dl.open)return;if(v.key==='ArrowRight'){mine();go(1)}else if(v.key==='ArrowLeft'){mine();go(-1)}});
zm.addEventListener('click',()=>{mine();finish();const s=S[at],box=dl.querySelector('div');box.textContent='';[s.l,s.r].forEach(p=>{if(p&&p.i!=null){const i=new Image;i.src=p.u;i.alt=p.cv?'The cover of Words and Worlds':'Page: '+p.t;i.width=1000;i.height=1294;box.append(i)}});dl.showModal()});
dl.addEventListener('click',v=>{if(v.target===dl||v.target.closest('button'))dl.close()});
let W=0;new ResizeObserver(()=>{const k=st.clientWidth+'x'+(innerWidth<=900)+st.clientHeight;if(k!==W){const was=one;W=k;const keep=at;finish();size();if(one!==was)at=keep?1:0;build()}}).observe(st);
build();W=st.clientWidth+'x'+(innerWidth<=900)+st.clientHeight;const z=R.querySelector('.ob-0');if(z)z.remove();R.classList.add('on');
if(still){at=1;draw();return}
/* it opens by itself once, then lifts a corner now and then until someone turns a page */
const ready=u=>new Promise(r=>{const i=new Image;i.onload=i.onerror=r;i.src=u});
Promise.all([ready(src(lv,-1)),ready(src(lv,0)),ready(END)]).then(()=>setTimeout(()=>{if(!touched&&at===0&&!fly)go(1)},800));
let seen=true;new IntersectionObserver(x=>{seen=x[0].isIntersecting}).observe(st);let n=0;const nudge=setInterval(()=>{if(touched||n>3)return clearInterval(nudge);if(!seen||fly||g||document.hidden||at<1||at>=S.length-1)return;n++;const F=fly=lift(at);pose(F,0);glide(F,.075,()=>glide(F,0,()=>drop(F)))},5200)})();
