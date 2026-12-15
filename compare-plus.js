/* Visual comparisons: constrained teaching model, not a full editor. */
(()=>{
const old=render,$=s=>document.querySelector(s);
function setup(){
 const select=$('#left'),a=$('#a'),b=$('#b'),op=$('#op');
 select.innerHTML='<option value="number">すうじ</option><option value="x">xざひょう</option><option value="y">yざひょう</option><option value="direction">むき</option><option value="size">おおきさ</option>';
 const container=$('#content .visual-result'); const note=document.createElement('div');note.className='compare-controls';note.innerHTML=`<div id="c-stage" class="c-stage" aria-label="ざひょうの れんしゅう"><div class="c-plot"></div><div id="c-region" class="c-region" aria-hidden="true"></div><div class="axis-h"></div><div class="axis-v"></div><div id="c-marker" class="c-marker"></div><div id="c-marker-label" class="c-marker-label"></div><div id="c-character" class="c-character">${ic('cat')}</div><span class="stage-label">0</span><span class="axis-right">みぎ +</span><span class="axis-up">うえ +</span></div><div class="row" id="c-move"><button type="button" class="soft" data-d="-1">ひだり・した</button><button type="button" class="soft" data-d="1">みぎ・うえ</button></div><div id="c-directions" class="comparison-pair" hidden><div class="sample"><strong>いまの むき</strong><div id="c-arrow" class="direction-arrow">➤</div><div id="c-angle"></div></div><div class="sample reference"><strong>くらべる むき</strong><div id="c-arrow-target" class="direction-arrow outline">➤</div><div id="c-angle-target"></div></div></div><div id="c-sizes" class="comparison-pair" hidden><div class="sample"><strong>いまの おおきさ</strong><div class="size-area"><div id="c-size-current">${ic('cat')}</div></div><div id="c-size-value"></div></div><div class="sample reference"><strong>くらべる おおきさ</strong><div class="size-area"><div id="c-size-target">${ic('cat')}</div></div><div id="c-size-target-value"></div></div></div><p id="c-note" class="sub"></p>`;container.after(note);
 let kind='number';const names={number:'すうじ',x:'xざひょう',y:'yざひょう',direction:'むき',size:'おおきさ'};
 function upd(){
 const n=Number(a.value),target=Number(b.value);if(a.value.trim()===''||b.value.trim()===''||!Number.isFinite(n)||!Number.isFinite(target)){container.textContent='ふたつの すうじを いれてね。';$('#cmpout').textContent='すうじを いれてね。';return}
 const s=op.value,ok=s==='>'?n>target:s==='<'?n<target:n===target,name=names[kind],sym=s==='<'?'&lt;':s==='>'?'&gt;':'=',word=s==='>'?'より おおきい':s==='<'?'より ちいさい':'と おなじ';
 container.innerHTML=`<p class="compare-expression"><strong>${name} ${sym} ${target}</strong></p><div class="visual-inputs"><div class="vbox"><span class="vlabel">いまの ${name}</span><strong>${n}</strong></div><span class="vnext">→</span><div class="vblock comparison"><span>${n}</span> ${sym} <span>${target}</span></div><span class="vnext">→</span><div class="vbox"><span class="vlabel">こたえ</span><strong>${ok?'はい ○':'いいえ ×'}</strong></div></div><p>「${name}」を いまの <ruby>数字<rt>すうじ</rt></ruby> ${n} に かえて くらべるよ。</p>`;
 $('#cmpout').innerHTML=`<span class="big">${n} ${sym} ${target}</span>　${n} は ${target} ${word}？<br><strong class="${ok?'yes':'no'}">${ok?'はい ○':'いいえ ×'}</strong>`;
 $('#boundary').textContent=`${target} と ${target} は おなじ。「より おおきい」「より ちいさい」は いいえ。「おなじ」は はい。`;
 const stage=$('#c-stage'),cat=$('#c-character'),marker=$('#c-marker'),markerLabel=$('#c-marker-label'),move=$('#c-move'),help=$('#c-note');stage.hidden=kind!=='x'&&kind!=='y';move.hidden=stage.hidden;$('#c-directions').hidden=kind!=='direction';$('#c-sizes').hidden=kind!=='size';cat.style.left='50%';cat.style.top='50%';
 if(kind==='x'||kind==='y'){
 const inRange=v=>v>=-10&&v<=10, bound=v=>Math.max(-10,Math.min(10,v)),boundary=50+bound(target)*4, region=$('#c-region');
 cat.hidden=!inRange(n);marker.hidden=!inRange(target);marker.className='c-marker '+(kind==='x'?'vertical':'horizontal')+(s==='='?' inclusive':'');region.hidden=s==='=';
 region.style.left='10%';region.style.top='10%';region.style.width='80%';region.style.height='80%';
 if(kind==='x'){cat.style.left=(50+bound(n)*4)+'%';marker.style.left=boundary+'%';marker.style.top='10%';if(s==='>'){region.style.left=boundary+'%';region.style.width=(90-boundary)+'%'}if(s==='<'){region.style.width=(boundary-10)+'%'}}
 else{cat.style.top=(50-bound(n)*4)+'%';let y=50-bound(target)*4;marker.style.top=y+'%';marker.style.left='10%';if(s==='>')region.style.height=(y-10)+'%';if(s==='<'){region.style.top=y+'%';region.style.height=(90-y)+'%'}}
 markerLabel.textContent=`さかいめ ${kind}＝${target}`;
 let axis=kind==='x'?(s==='>'?'みぎがわ':s==='<'?'ひだりがわ':'せんの うえ'):(s==='>'?'うえがわ':s==='<'?'したがわ':'せんの うえ');
 help.textContent=`${axis}が あう ばしょ。${s==='='?'じっせんの うえだけが あうよ。':'てんせんの うえは はいらないよ。'}${!inRange(target)?' さかいめは えの そとだよ。':''}${!inRange(n)?' ねこは えの そとだよ。':''} えは −10〜10。`;
 }

 else if(kind==='size'){const size=v=>Math.max(20,Math.min(200,v))*.4;$('#c-size-current').style.fontSize=size(n)+'px';$('#c-size-target').style.fontSize=size(target)+'px';$('#c-size-value').textContent=String(n);$('#c-size-target-value').textContent=String(target);help.textContent='100を もとの おおきさとする れんしゅうだよ。えの はんいは 20〜200。それより おおきい・ちいさい ときは、はしの おおきさで みせるよ。';}
 else if(kind==='direction'){const arr=$('#c-arrow'),ref=$('#c-arrow-target');$('#c-angle').textContent=n+'ど';$('#c-angle-target').textContent=target+'ど';const paint=(el,value)=>{el.textContent='➤';el.style.transform=`rotate(${mode==='scratch'?value-90:-value}deg)`;};paint(arr,n);paint(ref,target);help.textContent=mode==='scratch'?'むきの すうじを くらべるよ。ねこの はなが むいている ほうを みてね。0どは うえ、90どは みぎ。':'ねこの はなが むいている ほうを みてね。0どは みぎ、90どは うえ、180どは ひだり、270どは した。ななめは れんしゅうの えだよ。じっさいの きょうざいは かくにんちゅう。';;}
 else help.textContent='';
 }
 select.addEventListener('change',()=>{kind=select.value;a.value=kind==='size'?100:kind==='direction'?(mode==='scratch'?90:0):3;upd()});[a,b,op].forEach(x=>x.addEventListener('input',upd));note.querySelectorAll('[data-d]').forEach(btn=>btn.addEventListener('click',()=>{let n=Number(a.value)||0;a.value=Math.max(-10,Math.min(10,n+Number(btn.dataset.d)));upd()}));upd();
}
render=function(){old();if(active==='compare')setup()};render();
})();
