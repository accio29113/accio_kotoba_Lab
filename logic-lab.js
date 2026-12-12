(()=>{
const previous=render;
items.push({id:'logic',title:'かつ・または',keys:'条件 じょうけん かつ または 論理 AND OR くらべる 組み合わせ'});
const q=s=>document.querySelector(s);
function logicLab(){
 tabs();
 q('#content').innerHTML=head('かつ・または','ふたつの じょうけんを つなげて、たしかめよう。','じょうけん①　かつ／または　じょうけん②','green')+`<div class="logic-explain"><p><strong>かつ</strong>：ふたつとも あっていたら「せいかい」！</p><p><strong>または</strong>：ひとつでも あっていたら「せいかい」！<br>ふたつとも あっていても「せいかい」だよ。</p></div><section class="lab logic-lab"><h3>すうじで ためそう</h3><fieldset><legend>れいを えらぼう</legend><label><input type="radio" name="logic-example" value="inside" checked> ３より おおきい・７より ちいさい</label><label><input type="radio" name="logic-example" value="outside"> ３より ちいさい・７より おおきい</label></fieldset><div class="row"><label for="logic-number">ためす すうじ</label><input type="number" id="logic-number" value="5" min="-2" max="12" step="1" inputmode="numeric"><span>−2 から 12 の せいすう</span></div><p class="logic-error" id="logic-error" role="alert"></p><fieldset class="logic-switch"><legend>つなぎかたを えらぼう</legend><label><input type="radio" name="logic-op" value="and" checked> かつ</label><label><input type="radio" name="logic-op" value="or"> または</label></fieldset><div class="logic-block" id="logic-block"></div><p class="note">「３より おおきい」「３より ちいさい」に ３は はいらないよ。<br>「７より おおきい」「７より ちいさい」に ７は はいらないよ。</p><div class="logic-steps" aria-live="polite"><div id="logic-step0"></div><div id="logic-step1"></div><div id="logic-step2"></div><div id="logic-step3"></div></div><div class="row"><button class="action" id="logic-next">つぎへ</button><button class="action alt" id="logic-reset">はじめから</button></div><div class="logic-graph"><h3>はんいを みてみよう</h3><p>○の ばしょ（３と７）は、その じょうけんに はいらないよ。<br>せんの はしの 矢印は、はんいが もっと つづく しるしだよ。</p><div id="logic-lines"></div></div></section>`;
 q('#fav').onclick=()=>{favs=favs.includes(active)?favs.filter(x=>x!==active):[...favs,active];save('accio-favs',favs);render()};
 let step=0; const num=q('#logic-number');
 const labelResult=b=>b?'○ あっている':'× あっていない';
 function paint(){
  const n=Number(num.value), valid=num.value.trim()!==''&&Number.isInteger(n)&&n>=-2&&n<=12;
  const inside=q('input[name="logic-example"]:checked').value==='inside', and=q('input[name="logic-op"]:checked').value==='and';
  const a=inside?n>3:n<3,b=inside?n<7:n>7,result=and?a&&b:a||b;
  const c1=inside?'３より おおきい':'３より ちいさい',c2=inside?'７より ちいさい':'７より おおきい';
  q('#logic-block').innerHTML=`<span>① ${c1}</span><strong>${and?'かつ':'または'}</strong><span>② ${c2}</span>`;
  q('#logic-error').textContent=valid?'':'−2 から 12 の せいすうを いれてね。';q('#logic-next').disabled=!valid||step>=3;
  const messages=valid?[`いまの すうじは <strong>${n}</strong>`,`じょうけん①：${n} は ${c1}？ <strong>${labelResult(a)}</strong>`,`じょうけん②：${n} は ${c2}？ <strong>${labelResult(b)}</strong>`,`① ${a?'○':'×'} ${and?'かつ':'または'} ② ${b?'○':'×'} → <strong>${result?'○ せいかい！':'× せいかいではない'}</strong><br><small>${and?'ふたつとも あっていると せいかい。':'ひとつでも あっていると せいかい。ふたつとも あっていても せいかい。'}</small>`]:['すうじを いれてね。','','',''];
  for(let i=0;i<4;i++){let e=q('#logic-step'+i);e.innerHTML=i<=step?messages[i]:'？ つぎへ を おしてね';e.className=(i===step?'logic-current ':'')+(i>step?'logic-wait':'');}
  if(!valid){q('#logic-lines').innerHTML='';return}
  const x=v=>38+(v+2)*22, left=x(-2),right=x(12),p3=x(3),p7=x(7),nx=x(n);
  const line=(y,start,end,klass,arrows='')=>`<line x1="${start}" y1="${y}" x2="${end}" y2="${y}" class="${klass}"/>${arrows.includes('l')?`<path d="M ${start+7} ${y-5} L ${start} ${y} L ${start+7} ${y+5}" class="${klass}"/>`:''}${arrows.includes('r')?`<path d="M ${end-7} ${y-5} L ${end} ${y} L ${end-7} ${y+5}" class="${klass}"/>`:''}`;
  const circle=(x,y,k)=>`<circle cx="${x}" cy="${y}" r="5" class="${k}"/>`;
  let marks='';for(let v=-2;v<=12;v++){let xx=x(v);marks+=`<line x1="${xx}" x2="${xx}" y1="148" y2="156" class="axis"/><text x="${xx}" y="173" text-anchor="middle">${v}</text>`;}
  let one=inside?line(35,p3,right,'one','r')+circle(p3,35,'open-one'):line(35,left,p3,'one','l')+circle(p3,35,'open-one');
  let two=inside?line(75,left,p7,'two','l')+circle(p7,75,'open-two'):line(75,p7,right,'two','r')+circle(p7,75,'open-two');
  let final='';
  if(inside&&and)final=line(115,p3,p7,'combined')+circle(p3,115,'open-final')+circle(p7,115,'open-final');
  if(inside&&!and)final=line(115,left,right,'combined','lr');
  if(!inside&&and)final=`<text x="${x(5)}" y="120" text-anchor="middle">かさなる はんいは ないよ</text>`;
  if(!inside&&!and)final=line(115,left,p3,'combined','l')+circle(p3,115,'open-final')+line(115,p7,right,'combined','r')+circle(p7,115,'open-final');
  q('#logic-lines').innerHTML=`<div class="logic-key">① ${c1}：じっせん<br>② ${c2}：てんせん<br>${and?'かつ':'または'}：ふとい せん ${step>=3?'（'+(result?'○ せいかい':'× せいかいではない')+'）':'（さいごに わかるよ）'}</div><div class="logic-svg"><svg viewBox="0 0 384 185" role="img" aria-label="じょうけん①、②と${step>=3?(and?'かつ':'または')+'のはんい':'さいごのはんい'}。いまのすうじは${n}"><text x="8" y="40">①</text>${one}<text x="8" y="80">②</text>${two}${step>=3?`<text x="8" y="120">答</text>${final}`:''}<line x1="${left}" y1="152" x2="${right}" y2="152" class="axis"/>${marks}<line x1="${nx}" y1="20" x2="${nx}" y2="152" class="cursor"/><path d="M ${nx-5} 15 L ${nx+5} 15 L ${nx} 23 Z" class="cursor-fill"/></svg></div><p>▲ いまの すうじ：<strong>${n}</strong>${step>=3?`　${result?'○ せいかい':'× せいかいではない'}`:''}</p>`;
 }
 num.oninput=()=>{step=0;paint()};document.querySelectorAll('input[name="logic-example"]').forEach(e=>e.onchange=()=>{step=0;paint()});document.querySelectorAll('input[name="logic-op"]').forEach(e=>e.onchange=paint);q('#logic-next').onclick=()=>{step=Math.min(3,step+1);paint()};q('#logic-reset').onclick=()=>{step=0;paint()};paint();
}
render=function(){if(active==='logic')logicLab();else previous()};tabs();
})();
