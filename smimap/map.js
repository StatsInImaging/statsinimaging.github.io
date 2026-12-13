"use strict";
const byId = id => document.getElementById(id);
const map = byId("map"), pins = byId("markers");
const meetings = hosts.flatMap(place => place.meetings.map(m => ({...m, place})))
  .sort((a,b) => b.year-a.year);
const svg = (tag, attrs, parent) => {
  const el = document.createElementNS(map.namespaceURI, tag);
  for (const [key,val] of Object.entries(attrs)) el.setAttribute(key,val);
  parent.append(el);
  return el;
};
let selected = meetings[0], cx, cy, scale, minimum, fit, drag;
const clamp = (x,lo,hi) => Math.max(lo, Math.min(hi,x));

for (const place of hosts) {
  const upcoming = place.meetings[0].year === 2027;
  const pin = svg("g",{class:upcoming?"pin upcoming":"pin","aria-hidden":"true"},pins);
  place.pin = pin;
  svg("title",{},pin).textContent = place.city+" · "+place.meetings.map(m=>m.year).join(" / ");
  const label = svg("g",{},pin);
  place.label = label;
  const [dx,dy] = place.offset;
  place.leader = svg("line",{x2:dx-Math.sign(dx)*5,y2:dy},label);
  place.caption = svg("text",{x:dx,y:dy+5,"text-anchor":dx<0?"end":"start"},label);
  place.caption.textContent = place.city.split(",")[0];
  svg("circle",{r:15,class:"halo"},pin);
  if (upcoming) svg("path",{d:"M0 -10L10 0 0 10 -10 0Z",class:"point"},pin);
  else svg("circle",{r:7,class:"point"},pin);
  // Two Ann Arbor meetings share a pin. Selecting it again switches editions.
  pin.addEventListener("click", () => {
    if (drag?.moved) return;
    const index = place.meetings.findIndex(m=>m.year===selected.year);
    choose(meetings.find(m=>m.year===place.meetings[(index+1)%place.meetings.length].year));
  });
}
for (const m of meetings) {
  const button = document.createElement("button");
  button.textContent = m.year;
  button.setAttribute("aria-label","SMI "+m.year+", "+m.place.city);
  button.addEventListener("click",()=>choose(m,true));
  byId("years").append(button);
  m.button = button;
}

function draw() {
  const w=map.clientWidth/scale, h=map.clientHeight/scale;
  // Constrain the viewport to the North American artwork, centering any letterboxing.
  cx=w>=2050?375:clamp(cx,-650+w/2,1400-w/2);
  cy=h>=2120?240:clamp(cy,-820+h/2,1300-h/2);
  map.setAttribute("viewBox",[cx-w/2,cy-h/2,w,h].join(" "));
  for (const p of hosts) {
    const active=p===selected.place;
    p.pin.classList.toggle("selected",active);
    const size=clamp(scale/0.8,0.55,1);
    p.pin.setAttribute("transform","translate("+p.x+" "+p.y+") scale("+size/scale+")");
    const compact=scale<0.72;
    const visible=!compact || active;
    p.label.setAttribute("display",visible?"inline":"none");
    if(visible) {
      const [dx,dy]=p.offset;
      const small=compact && size<0.9;
      const left=(p.x-cx)*scale+map.clientWidth/2;
      const flip=small && left>map.clientWidth/2;
      const x=small?(flip?-30:30):dx, y=small?55:dy;
      p.caption.setAttribute("text-anchor",x<0?"end":"start");
      p.caption.setAttribute("x",x);
      p.caption.setAttribute("y",y+5);
      p.caption.setAttribute("font-size",small?22:14);
      p.leader.setAttribute("x2",x-Math.sign(x)*5);
      p.leader.setAttribute("y2",y);
    }
  }
  pins.append(selected.place.pin);
  byId("minus").disabled=scale<=minimum;
  byId("plus").disabled=scale>=3;
}
function reset() {
  minimum=Math.min(map.clientWidth/2050,map.clientHeight/2120);
  fit=Math.min(map.clientWidth/1060,map.clientHeight/555);
  cx=550;cy=290;scale=fit;
  draw();
}
function choose(m,focus=false) {
  selected=m;
  for(const entry of meetings) entry.button.setAttribute("aria-pressed",String(entry===m));
  byId("edition").textContent="SMI "+m.year+(m.note?" · "+m.note:"");
  byId("city").textContent=m.place.city;
  byId("host").textContent=m.place.host+(m.place.meetings.length>1?" · Hosted in 2015 and 2026":"");
  const link=byId("visit");
  link.hidden=!m.url;
  if(m.url) link.href=m.url; else link.removeAttribute("href");
  if(focus && (scale!==fit || scale<0.72)) {
    scale=Math.max(scale,0.85);
    cx=m.place.x;cy=m.place.y;
  }
  draw();
}
function zoom(factor) {
  scale=clamp(scale*factor,minimum,3);
  draw();
}
byId("reset").onclick=reset;
byId("plus").onclick=()=>zoom(1.45);
byId("minus").onclick=()=>zoom(1/1.45);
byId("overview").onclick=()=>{scale=minimum;cx=375;cy=240;draw();};
map.addEventListener("keydown",e=>{
  switch(e.key) {
    case "ArrowLeft": cx-=60/scale;break;
    case "ArrowRight": cx+=60/scale;break;
    case "ArrowUp": cy-=60/scale;break;
    case "ArrowDown": cy+=60/scale;break;
    case "+": case "=": zoom(1.45);break;
    case "-": zoom(1/1.45);break;
    case "Home": reset();break;
    default:return;
  }
  e.preventDefault();
  draw();
});
map.addEventListener("pointerdown",e=>{
  if(!e.isPrimary || e.button!==0) return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx,cy,moved:false};
});
map.addEventListener("pointermove",e=>{
  if(drag?.id!==e.pointerId || !e.buttons) return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved && Math.hypot(dx,dy)<5) return;
  drag.moved=true;
  map.setPointerCapture(e.pointerId);
  cx=drag.cx-dx/scale;cy=drag.cy-dy/scale;
  draw();
});
map.addEventListener("pointercancel",()=>{drag=null;});
window.addEventListener("resize",reset);
reset();
choose(selected);
