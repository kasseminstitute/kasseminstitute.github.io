/* The Philosopher's Stone in liquid metal: a drop of lead that melts, turns to gold and becomes the seal (circle, triangle, square, circle, K).
   One small WebGL picture. It draws only while it is on screen; people who ask for less motion, and browsers without WebGL, keep the still picture. */
(()=>{const C=[...document.querySelectorAll('.hg')];if(!C.length)return;const q=s=>matchMedia(s).matches,still=q('(prefers-reduced-motion:reduce)');
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',F=`precision highp float;uniform vec2 R;uniform float T,G;uniform vec2 M;
float cap(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float wire(float d,float z,float r){return length(vec2(d,z))-r;}
float seal(vec3 p){vec2 c=p.xy;float d=wire(length(c)-1.,p.z,.05);
 vec2 A=vec2(0.,1.),B=vec2(-.866,-.5),D=vec2(.866,-.5);float t=min(min(cap(c,A,B),cap(c,B,D)),cap(c,D,A));d=sm(d,wire(t,p.z,.036),.07);
 vec2 s=abs(c-vec2(0.,-.098))-.402;float b=abs(length(max(s,0.))+min(max(s.x,s.y),0.));d=sm(d,wire(b,p.z,.03),.05);
 vec2 k=c-vec2(0.,-.098);d=sm(d,wire(length(k)-.372,p.z,.026),.04);
 float l=min(cap(k,vec2(-.115,-.2),vec2(-.115,.2)),min(cap(k,vec2(-.1,-.015),vec2(.15,.2)),cap(k,vec2(-.035,.045),vec2(.17,-.2))));return min(d,wire(l,p.z,.04));}
float blob(vec3 p){float d=length(p)-.5;for(int i=0;i<5;i++){float f=float(i);vec3 o=vec3(sin(T*.53+f*2.1),cos(T*.41+f*1.7),sin(T*.37+f*2.9)*.5)*(.42+.1*sin(T*.3+f));d=sm(d,length(p-o)-(.23+.05*sin(f*3.)),.42);}return d;}
float map(vec3 p){float g=smoothstep(.12,.92,G);float w=sin(p.x*4.+T)*sin(p.y*4.3-T*.8)*sin(p.z*4.+T*.6)*.03*(1.-g);
 if(g>.995)return seal(p);float a=blob(p)+w+g*1.35;if(g<.04)return a;
 /* the wires run outward from the drop, with a swollen bead at the front */
 float l=length(p.xy),x=g*1.75-.12-l,v=smoothstep(0.,.3,x);float b=seal(p)+(1.-v)*.16-.05*exp(-x*x*22.)*v-.03*(1.-g)*v;return sm(a,b,.3*(1.-g)+.002);}
vec3 nor(vec3 p){vec2 e=vec2(.0022,0.);float d=map(p);return normalize(vec3(map(p+e.xyy),map(p+e.yxy),map(p+e.yyx))-d);}
float box(vec3 r,vec3 c,float a,float b){return smoothstep(b,a,length(r-normalize(c)));}
vec3 env(vec3 r){float h=r.y*.5+.5;vec3 c=mix(vec3(.012),vec3(.16),smoothstep(.2,.95,h));
 c+=1.9*box(r,vec3(-.5+M.x*.5,.9,.6),.22,.62);c+=1.1*box(r,vec3(.95,.25+M.y*.4,.55),.1,.36);c+=.55*box(r,vec3(-1.,-.15,.3),.1,.5);
 c+=.5*smoothstep(.17,0.,abs(r.y+.12+.05*sin(r.x*3.+T*.2)))*(.6+.4*r.z);c+=.42*pow(.5+.5*sin(r.y*6.5+1.6*sin(r.x*2.6+T*.25)+r.z*2.),4.)*(1.-.45*G);return c;}
void main(){vec2 u=(gl_FragCoord.xy*2.-R)/min(R.x,R.y)*1.22;float a=.32*sin(T*.32)*(1.-.35*G)+M.x*.35,b=.14*sin(T*.27)-M.y*.25;
 mat2 X=mat2(cos(a),-sin(a),sin(a),cos(a)),Y=mat2(cos(b),-sin(b),sin(b),cos(b));vec3 o=vec3(0.,0.,4.2),d=normalize(vec3(u,-4.2));
 o.xz*=X;d.xz*=X;o.yz*=Y;d.yz*=Y;float t=2.6,m=9.;bool hit=false;for(int i=0;i<72;i++){float s=map(o+d*t);m=min(m,s);if(s<.0016){hit=true;break;}t+=s*.8;if(t>6.2)break;}
 vec3 gold=vec3(1.,.735,.33),lead=vec3(.74,.77,.83);float g=smoothstep(.1,.8,G);vec4 c=vec4(0.);
 if(hit){vec3 p=o+d*t,n=nor(p),r=reflect(d,n);float f=pow(1.-max(dot(n,-d),0.),5.);float k=smoothstep(-.35,.35,g*2.4-1.2+p.y*.6+.25*sin(p.x*5.+T));k=mix(k,1.,smoothstep(.8,1.,g));k*=step(.001,g);
  vec3 F=mix(lead,gold,k);vec3 e=env(r);vec3 l=e*mix(F,vec3(1.),f)+F*F*.055;l=l/(1.+l*.32);c=vec4(pow(l*1.12,vec3(.4545)),1.);}
 else{float h=exp(-m*7.)*.16*g*smoothstep(1.21,1.06,length(u));c=vec4(gold*h,h);}
 gl_FragColor=c;}`;
C.forEach(H=>{const cv=H.querySelector('canvas'),mode=H.dataset.m||'';let gl;const fix=+H.dataset.g;
 if(still)return;try{gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:!window.KMW_SOFT})}catch(_){}if(!gl)return;
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,V));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(P,n),uR=U('R'),uT=U('T'),uG=U('G'),uM=U('M');let on=false,raf=0,g=isNaN(fix)?0:fix,mx=0,my=0,tx=0,ty=0,t0=performance.now(),last=0,slow=0,k=1,born=0;
 const size=()=>{const w=Math.min(H.clientWidth*Math.min(devicePixelRatio||1,1.6),innerWidth<900?560:820)*k|0;if(w&&cv.width!==w){cv.width=cv.height=w;gl.viewport(0,0,w,w)}};
 const want=()=>{if(!isNaN(fix))return fix;if(mode==='scroll'){const s=H.closest('[data-hg-scene]').getBoundingClientRect(),l=s.height-innerHeight;return Math.min(1,Math.max(0,-s.top/(l||1)*1.12))}
  /* on its own: lead for a moment, then gold, and it stays gold */const s=(performance.now()-born)/1000;return Math.min(1,Math.max(0,(s-.7)/3.4))};
 const fr=n=>{raf=0;if(!on)return;const dt=n-last;last=n;if(dt>45&&dt<400){if(++slow>14&&k>.45){k*=.75;slow=0;size()}}else slow=Math.max(0,slow-1);
  g+=(want()-g)*.09;mx+=(tx-mx)*.05;my+=(ty-my)*.05;gl.uniform2f(uR,cv.width,cv.height);gl.uniform1f(uT,(n-t0)/1000+4);gl.uniform1f(uG,g);gl.uniform2f(uM,mx,my);gl.drawArrays(gl.TRIANGLES,0,3);if(!H.classList.contains('live'))H.classList.add('live');raf=requestAnimationFrame(fr)};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=false;H.classList.remove('live')});
 addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=1-e.clientY/innerHeight*2},{passive:true});
 new IntersectionObserver(es=>{on=es[es.length-1].isIntersecting&&!document.hidden;if(on){if(!born)born=performance.now();size();if(!raf)raf=requestAnimationFrame(fr)}}).observe(H);
 document.addEventListener('visibilitychange',()=>{const r=H.getBoundingClientRect();on=!document.hidden&&r.bottom>0&&r.top<innerHeight;if(on&&!raf)raf=requestAnimationFrame(fr)});new ResizeObserver(size).observe(H)})})();
