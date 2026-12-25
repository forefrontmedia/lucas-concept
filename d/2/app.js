const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$("#nav"),menu=$("#menu");
menu.onclick=()=>{const o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o);menu.textContent=o?"Close":"Menu"};
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&nav.classList.contains("open")){menu.click();menu.focus()}});
// June slowly becomes November once, when the photo has been on screen a moment. The two buttons go back and forth.
const same=$("#same"),month=$("#month");
const set=m=>{same.classList.toggle("later",m=="nov");all("button",month).forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==m))};
same.classList.add("one");month.hidden=false;let touched=false;
month.onclick=e=>{const b=e.target.closest("button");if(b){touched=true;set(b.dataset.m)}};
if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&"IntersectionObserver"in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();Promise.all(all("img",same).map(i=>i.complete?1:new Promise(r=>i.onload=i.onerror=r))).then(()=>setTimeout(()=>{if(!touched)set("nov")},1400))}},{threshold:.5});io.observe(same)}
// the two full videos
const box=$("#box"),v=$("video",box);let from=null;
all(".film").forEach(f=>f.onclick=()=>{from=f;v.style.aspectRatio=f.dataset.r;v.src=f.dataset.v;box.showModal();v.play().catch(()=>{})});
const shut=()=>{v.pause();v.removeAttribute("src");v.load();if(box.open)box.close();if(from)from.focus({preventScroll:true})};
$(".x",box).onclick=shut;box.oncancel=e=>{e.preventDefault();shut()};box.onclick=e=>{if(e.target==box)shut()};
$("#quote").onsubmit=e=>{e.preventDefault();e.target.reset();$("#sent").textContent="This is a concept, so nothing was sent. On the live site this goes to the Lucas office."};
