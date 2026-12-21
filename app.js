(()=>{"use strict";
const $=s=>document.querySelector(s),canvas=$("#scene"),ctx=canvas.getContext("2d",{alpha:false}),buf=document.createElement("canvas"),bctx=buf.getContext("2d",{alpha:false});
const TAU=Math.PI*2,WHITE=[255,242,248],PINK=[250,98,168],DEEP=[214,14,100],ROSE=[244,150,150],ROSED=[128,34,52],CREAM=[250,230,188],LEAF=[104,158,74],LEAFD=[16,46,26],PAPER=[246,164,184],PAPERD=[150,62,92],RIBBON=[255,236,226],BLUE=[26,120,246],ICE=[120,222,255];
let W=0,H=0,cols=0,rows=0,cw=7,ch=9,pts=[],wings=[],paused=false,start=performance.now(),frameNo=0;
const rand=(()=>{let s=4;return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})();
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),norm=v=>{let n=Math.hypot(...v)||1;return v.map(x=>x/n)},add=(p,m,c,s=0)=>pts.push({p,m,c,s});
const dir=(p,a)=>[Math.sin(p)*Math.sin(a),Math.cos(p),Math.sin(p)*Math.cos(a)];
function frame(axis){let ref=Math.abs(axis[1])>.9?[0,0,1]:[0,1,0],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],side=norm(cross(ref,axis));return[side,axis,cross(side,axis)]}
function put(local,f,o){return[0,1,2].map(i=>o[i]+local[0]*f[0][i]+local[1]*f[1][i]+local[2]*f[2][i])}
function lily(axis){
 const f=frame(axis),o=[axis[0]*1.8,-.45+axis[1]*1.8,axis[2]*1.8],phase=rand()*6.28;
 for(let k=0;k<6;k++){let width=k%2?.22:.33;
  for(let i=0;i<24;i++)for(let j=0;j<9;j++){let s=i/23,v=j/8*2-1,shape=Math.max(0,Math.sin(Math.PI*(.07+.93*s)))**.8,theta=(24+134*s)*Math.PI/180,r=.05+s*1.22*Math.sin(theta),y=s*1.22*Math.cos(theta)+.13*v*v*shape;
   let a=TAU*k/6+phase,across=v*shape*width,p=put([r*Math.cos(a)-across*Math.sin(a),y,r*Math.sin(a)+across*Math.cos(a)],f,o);
   let blush=sm(.84,.24,Math.abs(v))*(.25+.75*sm(1,.6,s)),c=mix(WHITE,PINK,blush);c=mix(c,DEEP,.8*Math.exp(-((v/(.46-.22*s))**2))*sm(1,.5,s));if(s<.24)c=mix(c,[190,216,84],.3);
   add(p,0,c,s);
  }
 }
 for(let k=0;k<7;k++){let a=TAU*k/6;for(let i=0;i<13;i++){let t=i/12;add([o[0]+Math.cos(a)*t*.4,o[1]+t*(k===6?.9:.72),o[2]+Math.sin(a)*t*.4],1,[224,226,172],t)}}
}
function rose(axis,cream){let f=frame(axis),o=[axis[0]*1.6,-.45+axis[1]*1.6,axis[2]*1.6],spin=rand()*TAU;
 for(let k=0;k<14;k++){let q=k/13,reach=.43*(.95+.22*q),lean=(3+62*q**1.15)*Math.PI/180;
  for(let i=0;i<9;i++)for(let j=0;j<8;j++){let s=.25+.75*i/8,u=-1+2*j/7,edge=1-.2*Math.abs(u)**2.6,angle=1.618*k+u*(1.35-.5*q)+spin,r=.035+.11*q+reach*s*edge*Math.sin(lean)*.8+.03*u*(1-.4*q),y=reach*s*edge*Math.cos(lean)*(1-.12*q)+.06*(1-q),p=put([r*Math.cos(angle),y,r*Math.sin(angle)],f,o),tone=sm(.62,1,s)*(.85+.15*q)+.08*Math.sin(k*2.1);
   add(p,2,mix(cream?[146,98,56]:ROSED,cream?CREAM:ROSE,clamp(tone)),s);
  }
 }
}
function leaves(){
 for(let i=0;i<850;i++){let y=1-2*(i+.5)/850,a=2.4*i,r=Math.sqrt(1-y*y),d=[r*Math.sin(a),y,r*Math.cos(a)];if(y<-.37)continue;add([d[0]*1.56,d[1]*1.56-.45,d[2]*1.56],3,mix(LEAFD,LEAF,.35+.25*Math.sin(a*4)))}
 for(let k=0;k<18;k++){let a=TAU*k/18,axis=dir((60+rand()*25)*Math.PI/180,a),side=norm([axis[2],0,-axis[0]]);for(let i=0;i<13;i++)for(let j=0;j<5;j++){let t=i/12,v=j/4*2-1,w=.17*Math.sin(Math.PI*t),p=[axis[0]*(1.45+t*1.1)+side[0]*w*v,-.45+axis[1]*(1.45+t*1.1)+side[1]*w*v,axis[2]*(1.45+t*1.1)+side[2]*w*v];add(p,3,mix(LEAFD,LEAF,.3+.5*t))}}
}
function wrap(){
 for(let l=0;l<2;l++)for(let i=0;i<55;i++)for(let j=0;j<16;j++){let a=TAU*j/16,t=i/54,r=.4+2.55*t+l*.09+.1*Math.sin(a*(l?18:15)),y=-4.5+4.4*t;add([r*Math.sin(a),y,r*Math.cos(a)],4,mix(PAPERD,PAPER,clamp(.6+.2*Math.sin(a*5)+.2*t)))}
 for(let i=0;i<600;i++){let a=TAU*i/600;add([.44*Math.sin(a),-4.22,.44*Math.cos(a)],5,RIBBON)}
 for(let sign of [-1,1])for(let i=0;i<100;i++){let t=i/99;add([sign*(.9*Math.sin(Math.PI*t)+.18*t),-4.2+.65*Math.sin(Math.PI*t)-.8*t,.58],5,mix(RIBBON,[176,120,124],t*.5))}
}
function build(){
 let lilies=[...Array(3)].map((_,k)=>dir(27*Math.PI/180,TAU*k/3+.2)).concat([...Array(6)].map((_,k)=>dir(70*Math.PI/180,TAU*k/6)));
 lilies.forEach(lily);
 for(let i=0;i<22;i++){let d=dir(.45+rand()*1.7,rand()*TAU);if(lilies.some(x=>x[0]*d[0]+x[1]*d[1]+x[2]*d[2]>.92))continue;rose(d,rand()<.4)}
 leaves();wrap();
 for(let side of [-1,1])for(let i=0;i<300;i++){let a=rand()*TAU,r=Math.sqrt(rand()),x=side*r*(.4+.55*Math.sin(a/2)),z=r*.9*Math.cos(a);wings.push({x:x*.68,z:z*.68,c:mix(ICE,BLUE,r)})}
}
function resize(){let d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;canvas.width=W*d;canvas.height=H*d;canvas.style.width=W+"px";canvas.style.height=H+"px";ctx.setTransform(d,0,0,d,0,0);let fs=Math.max(7,Math.min(10,Math.round(W/105)));cw=fs*.62;ch=fs*.98;cols=Math.ceil(W/cw);rows=Math.ceil(H/ch);buf.width=Math.ceil(cols*cw);buf.height=Math.ceil(rows*ch)}
function project(p,yaw,zoom,pan){let x=p[0]*Math.cos(yaw)+p[2]*Math.sin(yaw),z=-p[0]*Math.sin(yaw)+p[2]*Math.cos(yaw),y=p[1],tilt=Math.PI/6,yy=y*Math.cos(tilt)-z*Math.sin(tilt),zz=y*Math.sin(tilt)+z*Math.cos(tilt),depth=17-zz,scale=Math.min(W,H)*.78/(6.7*depth)*zoom;return{x:W/2+(x-pan[0])*scale,y:H*.52-(yy-pan[1])*scale,z:depth}}
function draw(now){
 requestAnimationFrame(draw);if(paused)return;let sec=(now-start)/1000,phase=TAU*((sec-4)/11%1),intro=clamp(sec/4),yaw=phase+.05*Math.sin(phase)+Math.PI/6,close=sec>4?sm(.16,.42,phase/TAU)*(1-sm(.62,.88,phase/TAU)):0,zoom=1+1.3*close,pan=[0,-.3-close*.7],bloom=sm(.52,1,intro)*(.96+.04*Math.sin(phase*2)),n=cols*rows,depth=new Float32Array(n);depth.fill(1e9);let chars=new Array(n).fill(" "),colors=new Array(n).fill("#050505");
 for(let o of pts){let p=o.p;if(o.m===0){let s=o.s,r=.45+.55*bloom;p=[p[0]*(.45+.55*bloom*s),p[1]*(.35+.65*bloom),p[2]*(.45+.55*bloom*s)]}let q=project(p,yaw,zoom,pan);if(q.x<0||q.x>=W||q.y<0||q.y>=H||q.z<=0)continue;let x=Math.floor(q.x/cw),y=Math.floor(q.y/ch),id=y*cols+x;if(q.z>=depth[id])continue;depth[id]=q.z;let light=clamp(1.2-q.z/24,.35,1.1),c=o.c.map(v=>Math.round(Math.min(255,v*light))),lum=(c[0]*.3+c[1]*.59+c[2]*.11)/255;let sets=[["~;","lily()","bloom{}"],["i;","ij","01"],["(;)","rose()","rose(){}"],[";,","leaf;","leaf()"],[":;","wrap=","paper[]="],["=-","bow()","ribbon[]"]][o.m],ix=lum>.66?2:lum>.3?1:0;chars[id]=sets[ix];colors[id]="rgb("+c+")"}
 let bx=2.3*Math.sin(phase)-.5,by=2.15+.28*Math.sin(2*phase+.6),bz=1.9*Math.cos(phase),flap=Math.sin(30*phase)*.22;
 for(let b of wings){let q=project([bx+b.x*(1+flap),by+b.z,bz],yaw,zoom,pan);if(q.x<0||q.x>=W||q.y<0||q.y>=H)continue;let id=Math.floor(q.y/ch)*cols+Math.floor(q.x/cw);if(q.z<depth[id]){depth[id]=q.z;chars[id]="\\/";colors[id]="rgb("+b.c+")"}}
 let reveal=clamp((sec-.2)/3.2);bctx.fillStyle="#050505";bctx.fillRect(0,0,cols,rows);bctx.font="bold "+Math.max(7,Math.round(ch*.82))+"px monospace";bctx.textBaseline="top";
 for(let i=0;i<n;i++){if(sec<4&&(i*.6180339887%1)>reveal)continue;if(chars[i]!==" "){bctx.fillStyle=colors[i];bctx.fillText(chars[i],(i%cols)*cw,Math.floor(i/cols)*ch)}}
 ctx.fillStyle="#050505";ctx.fillRect(0,0,W,H);ctx.imageSmoothingEnabled=false;ctx.drawImage(buf,0,0,buf.width,buf.height,0,0,W,H);
 if(sec<4){for(let i=0;i<65;i++){ctx.fillStyle="rgba(150,226,255,.55)";ctx.fillRect((i*83+sec*190)%W,(i*137+sec*310)%H,1.5,1.5)}}
 $("#hud").innerHTML='<b>halilcolak.dev</b><span>rotation '+((yaw*180/Math.PI)%360).toFixed(2)+'° &nbsp; bloom '+Math.round(bloom*100)+'%</span><span>ASCII FLOWER STUDY / '+n.toLocaleString()+' CELLS</span>';
 $("#status").textContent=sec<4?"ASSEMBLING · PARTICLE INTRO":"LIVE · BLOOMING";
}
build();resize();addEventListener("resize",resize);requestAnimationFrame(draw);
$("#pause").onclick=()=>{paused=!paused;$("#pause").textContent=paused?"RESUME":"PAUSE"};
$("#restart").onclick=()=>{start=performance.now();paused=false;$("#pause").textContent="PAUSE"};
$("#fullscreen").onclick=()=>document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();
$("#save").onclick=()=>{let a=document.createElement("a");a.download="ascii-flower-bouquet.png";a.href=canvas.toDataURL("image/png");a.click()};
})();