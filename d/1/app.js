const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$("nav"),menu=$("#menu");menu.onclick=()=>{const o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o);menu.textContent=o?"Close":"Menu"};
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&nav.classList.contains("open")){menu.click();menu.focus()}});

/* The path. It leaves the lawn in the first photo and runs the whole page as x(y), so every photo and ground can be cut to its bank. */
const NS="http://www.w3.org/2000/svg",land=$("#land"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches,OFF=20;
const svg=document.createElementNS(NS,"svg");svg.id="walk";svg.setAttribute("aria-hidden","true");land.append(svg);
const HALF=(y,y0,w0,w1)=>w0+(w1-w0)*Math.min(1,Math.max(0,(y-y0)/600));
let C=[],drawn=0,parts=[];
// one-direction-safe curve through the points: never overshoots a bank
function curve(P,m0){const n=P.length,h=[],d=[],m=[];for(let i=0;i<n-1;i++){h[i]=P[i+1][1]-P[i][1];d[i]=(P[i+1][0]-P[i][0])/h[i]}
m[0]=m0;m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(()=>{const a=2*h[i]+h[i-1],b=h[i]+2*h[i-1];return(a+b)/(a/d[i-1]+b/d[i])})();
let i=0;return y=>{if(y<=P[0][1])return P[0][0]+(y-P[0][1])*m0;if(y>=P[n-1][1])return P[n-1][0];while(i&&P[i][1]>y)i--;while(P[i+1][1]<y)i++;const t=(y-P[i][1])/h[i],u=1-t;return P[i][0]*(1+2*t)*u*u+P[i+1][0]*(3-2*t)*t*t+h[i]*m[i]*t*u*u-h[i]*m[i+1]*t*t*u}}
function lay(){
const W=land.clientWidth,wide=innerWidth>820,T=land.getBoundingClientRect().top,box=e=>{const b=e.getBoundingClientRect();return{t:b.top-T,l:b.left,w:b.width,h:b.height}},L=-OFF/100*W,R=W-L,cross=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cross"));
const H=box($(".house")),w0=.0265*H.w,w1=wide?Math.min(58,W*.037):27,P=[[H.l+.4365*H.w,H.t+.962*H.h]],y0=P[0][1],put=(x,y)=>{if(y>P[P.length-1][1]+4)P.push([x,y])};
const bay=(e,s,ap,n)=>{const b=box(e),E=s=="r"?R:L,A=ap/100*W;for(let k=0;k<=24;k++){const t=k/24,v=Math.pow(1-Math.pow(Math.abs(2*t-1),n),1/n);put(E+(A-E)*v,b.t+t*b.h)}if(!wide&&s=="l"&&e.closest(".stop"))put(E,b.t+b.h+64)};
const cr=(y,h,a,z)=>{put(a,y);put(a+(z-a)*.5,y+h*.5);put(z,y+h)};
const s=box($(".say")),bh=box($(".build>h2"));
if(wide){put(W*.62,H.t+H.h+130)}else{put(W*.915,s.t+80);put(W*.935,s.t+s.h*.6);put(W*.9,s.t+s.h-20)}
const bays=[];
const add=(e,s,ap,n=2)=>{bay(e,s,ap,n);bays.push([e,s])};
all(".stop").forEach((e,i)=>add($(".land",e),e.classList.contains("r")?"r":"l",wide?[43,58,42,55][i]:[7,93,5,91][i]));
add($(".ba"),"l",112,3.4);
const F=box($(".films"));cr(F.t+F.h*(wide?.4:.7),F.h*(wide?.6:.27),L,R);
all(".job .land").forEach(e=>{const b=box(e);cr(b.t,cross,R,L);cr(b.t+b.h-cross,cross,L,R);bays.push([e,"r"])});
const g=all(".part .land");add(g[0],"r",wide?50:8);add(g[1],"r",-OFF,3);add(g[2],"l",wide?57:92);
const v=box($(".rev"));cr(v.t,cross,L,R);const rb=$(".rev .bay");add(rb,"r",wide?58:6);cr(v.t+v.h-cross,cross,R,L);bays.push([$(".rev .ground"),"l"],[$(".est .ground"),"r"]);
const k=box($(".lake"));cr(k.t,cross,L,R);bays.push([$(".lake .land"),"l"]);
fixed(P,L,R);
const f=curve(P,1.24),end=k.t+cross;C=[];
for(let y=y0;y<=end;y+=4)C.push([f(y),y]);
// cut each photo and ground to the bank
bays.forEach(([e,s])=>{const b=box(e),E=s=="r"?b.w+2:-2,q=[];for(let y=0;y<=b.h;y+=6)q.push((f(b.t+y)-b.l).toFixed(1)+" "+y);q.push((f(b.t+b.h)-b.l).toFixed(1)+" "+b.h);e.style.clipPath=`path("M${E} 0L${q.join("L")}L${E} ${b.h}Z")`});
// resample evenly along its length, then find both banks
const Q=[C[0]];let acc=0;for(let i=1;i<C.length;i++){let a=C[i-1],b=C[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);const n=Math.ceil(d/6);for(let j=1;j<=n;j++)Q.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}
C=Q.map((p,i)=>{const a=Q[Math.max(0,i-4)],b=Q[Math.min(Q.length-1,i+4)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,h=HALF(p[1],y0,w0,w1),nx=(b[1]-a[1])/l*h,ny=-(b[0]-a[0])/l*h;return{x:p[0],y:p[1],a:[(p[0]+nx).toFixed(1),(p[1]+ny).toFixed(1)],b:[(p[0]-nx).toFixed(1),(p[1]-ny).toFixed(1)]}});
svg.setAttribute("width",W);svg.setAttribute("height",land.clientHeight);
const S=wide?300:190;svg.innerHTML=`<defs><pattern id="slab" width="${S}" height="${S*216/168}" patternUnits="userSpaceOnUse"><image href="path.webp" width="${S}" height="${S*216/168}" preserveAspectRatio="none"/></pattern><linearGradient id="sun" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${y0}" y2="${y0+380}"><stop offset=".12" stop-color="#e6ddcf"/><stop offset="1" stop-color="#e6ddcf" stop-opacity="0"/></linearGradient></defs>`;
parts=[];for(let i=0;i<C.length-1;i+=150){const mk=(fill,st)=>{const p=document.createElementNS(NS,"path");p.setAttribute("fill",fill);if(st)for(const a in st)p.setAttribute(a,st[a]);svg.append(p);return p};
parts.push({i,z:Math.min(C.length-1,i+151),n:-1,p:[mk("url(#slab)"),...(C[i].y<y0+400?[mk("url(#sun)")]:[])],e:mk("none",{stroke:"#6b5a3f","stroke-opacity":".45","stroke-width":"1.3"})})}
drawn=calm?1e9:Math.max(drawn,0);pour()}
function fixed(P,L,R){for(const p of P)p[0]=Math.max(L,Math.min(R,p[0]))}
// the path is laid just ahead of the reader, and stays laid
function pour(){if(!C.length)return;const y=calm?1e9:scrollY+innerHeight*.86-(land.getBoundingClientRect().top+scrollY);drawn=Math.max(drawn,y);const gap=innerWidth>820?22:14;
for(const s of parts){let n=s.z;if(C[s.i].y>drawn)n=s.i;else if(C[s.z].y>drawn){n=s.i;while(n<s.z&&C[n].y<drawn)n++}if(n==s.n)continue;s.n=n;if(n-s.i<1){s.p.forEach(p=>p.setAttribute("d",""));s.e.setAttribute("d","");continue}
const c=C.slice(s.i,n+1),A=c.map(q=>q.a.join(" ")).join("L"),B=c.map(q=>q.b.join(" "));let j="";for(let i=Math.ceil((s.i-6)/gap)*gap+6;i<n;i+=gap)if(i>=s.i&&C[i].x>0&&C[i].x<land.clientWidth)j+=`M${C[i].a.join(" ")}L${C[i].b.join(" ")}`;
const d="M"+A+"L"+B.slice().reverse().join("L")+"Z";s.p.forEach(p=>p.setAttribute("d",d));s.e.setAttribute("d","M"+A+"M"+B.join("L")+j)}}
let tick=0;addEventListener("scroll",()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;pour()})},{passive:true});
let was="";new ResizeObserver(()=>{const n=land.clientWidth+"x"+land.clientHeight;if(n!=was){was=n;lay()}}).observe(land);document.fonts&&document.fonts.ready.then(lay);

all(".ba").forEach(b=>{const r=$("input",b);r.oninput=()=>b.style.setProperty("--x",r.value+"%")});
const box=$("#box"),shut=()=>{all("video",box).forEach(v=>{v.pause();v.removeAttribute("src");v.load()});$("#media").innerHTML="";if(box.open)box.close()};
box.addEventListener("cancel",e=>{e.preventDefault();shut()});$(".x",box).onclick=shut;box.onclick=e=>{if(e.target==box||e.target.id=="media")shut()};
all(".film").forEach(f=>f.onclick=()=>{const v=document.createElement("video");v.src=f.dataset.v;v.controls=v.playsInline=v.autoplay=true;$("#media").replaceChildren(v);box.showModal();v.play().catch(()=>{})});
const q=$("#quote");q.onsubmit=e=>{e.preventDefault();q.reset();$("#sent").textContent="This is a concept, so nothing was sent. On the live site this goes to the Lucas office."};
