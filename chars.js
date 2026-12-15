'use strict';
/* わくわくパソコンと同じ かわいいキャラクター（ねこ・いぬ・うさぎ） */
(function(){
const n=v=>+v.toFixed(1);
const B=(t,a,c,s='')=>`<${t} ${a} fill="${c}" ${s}/><${t} ${a} fill="url(#gl)"/><${t} ${a} fill="url(#sd)"/>`;
const E=(x,y,rx,ry,c)=>B('ellipse',`cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`,c);
const R=(x,y,w,h,r,c)=>B('rect',`x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"`,c);
const P=(d,c,s=0)=>B('path',`d="${d}"`,c,s?`stroke="${c}" stroke-width="9" stroke-linejoin="round"`:'');
const T=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* かお：め・ほっぺ・くち */
const F=(x,y,k=1,m=1,ec='#3b2a2a')=>{
  const e=d=>`<ellipse cx="${n(x+d*k)}" cy="${y}" rx="${n(4*k)}" ry="${n(5*k)}" fill="${ec}"/><circle cx="${n(x+d*k-1.3*k)}" cy="${n(y-1.8*k)}" r="${n(1.5*k)}" fill="#fff"/>`;
  const c=d=>`<ellipse cx="${n(x+d*k)}" cy="${n(y+9*k)}" rx="${n(5.5*k)}" ry="${n(3.6*k)}" fill="#f4979f" opacity=".55"/>`;
  return e(-12)+e(12)+c(-20)+c(20)+(m?`<path d="M${n(x-5*k)} ${n(y+7*k)}Q${x} ${n(y+15*k)} ${n(x+5*k)} ${n(y+7*k)}Z" fill="#c4505c"/>`:'');
};
/* はな＋ω のくち */
const N=(x,y,c='#4a3329')=>E(x,y,4.8,3.4,c)+T(`M${x} ${y+3}v3M${x-5} ${y+9}Q${x} ${y+4} ${x+5} ${y+9}`,c,2);
const K=(t,fs=26)=>R(16,24,68,64,16,'#c9bde8')+R(20,16,60,58,14,'#f7f2ff')+
  `<text x="50" y="42" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#6a5aa8" font-family="'Yusei Magic',sans-serif">${t}</text>`+F(50,58,.55);

const ART={
  rabbit:E(36,24,9,22,'#f8eee6')+E(36,26,4.5,15,'#f6b7c2')+E(64,24,9,22,'#f8eee6')+E(64,26,4.5,15,'#f6b7c2')+E(50,62,32,28,'#f8eee6')+E(50,66,2.6,1.9,'#e88f9f')+F(50,60),
  cat:P('M18 46L20 12L46 28Z','#c8996e',1)+P('M82 46L80 12L54 28Z','#c8996e',1)+P('M25 38L26 22L38 30Z','#f4a9b8')+P('M75 38L74 22L62 30Z','#f4a9b8')+E(50,60,34,28,'#c8996e')+E(50,70,19,12,'#f6e9dc')+
    T('M40 38v8M50 36v9M60 38v8','#a5764f',3.5)+T('M10 62h13M11 71l12-4M90 62H77M89 71l-12-4','#8a6a55',1.6)+E(50,64,2.8,2,'#e88f9f')+F(50,57),
  dog:E(19,54,10,21,'#b9835a')+E(81,54,10,21,'#b9835a')+E(50,56,31,29,'#f0d3a8')+E(67,44,11,11,'#d9ad7e')+E(50,69,15,11,'#f8e9d0')+F(50,55,1,0)+N(50,62)+P('M30 86L70 86L50 99Z','#8fb2d0',1)
};

/* うえから見た ねこ（はなが むいている ほうを しらべる れんしゅう用） */
const catTop=cls=>`<svg class="${cls}" viewBox="0 0 120 90" role="img" aria-label="はなが むいている ほうを みてね、ねこ">`+
  T('M28 50C8 64 4 38 16 33','#a5764f',9)+E(38,45,27,23,'#c8996e')+
  P('M48 30L50 8L70 22Z','#c8996e',1)+P('M48 60L50 82L70 68Z','#c8996e',1)+
  P('M53 24L54 15L63 22Z','#f4a9b8')+P('M53 66L54 75L63 68Z','#f4a9b8')+
  E(70,45,26,25,'#c8996e')+T('M56 37v5M56 45v0M56 49v5','#a5764f',3)+E(90,45,9,8,'#f6e9dc')+
  `<circle cx="77" cy="33" r="4.2" fill="#3b2a2a"/><circle cx="76" cy="31.6" r="1.4" fill="#fff"/><circle cx="77" cy="57" r="4.2" fill="#3b2a2a"/><circle cx="76" cy="55.6" r="1.4" fill="#fff"/>`+
  `<ellipse cx="86" cy="25" rx="5" ry="3.2" fill="#f4979f" opacity=".55"/><ellipse cx="86" cy="65" rx="5" ry="3.2" fill="#f4979f" opacity=".55"/>`+
  `<path d="M95 41L100 45L95 49Z" fill="#e88f9f"/>`+T('M86 38L102 31M86 52L102 59','#8a6a55',1.8)+
  T('M104 45H114M110 41L115 45L110 49','#7d6bc4',3)+`</svg>`;

window.ic=name=>`<svg class="ico" viewBox="0 0 100 100" aria-hidden="true">${ART[name]||''}</svg>`;
window.catTop=catTop;
document.body.insertAdjacentHTML('afterbegin',
  '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>'+
  '<radialGradient id="gl" cx=".3" cy=".25" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
  '<radialGradient id="sd" cx=".35" cy=".3" r=".85"><stop offset=".55" stop-color="#5a3320" stop-opacity="0"/><stop offset="1" stop-color="#5a3320" stop-opacity=".26"/></radialGradient>'+
  '</defs></svg>');
})();
