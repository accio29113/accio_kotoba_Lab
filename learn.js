/* Guided visual activities; generic concept models, not a runtime emulator. */
(()=>{
const prev=render, q=s=>document.querySelector(s);
function panel(title,html){let old=q('#content .visual-panel');old.innerHTML=`<div class="visual-kicker">みて わかる</div><h3>${title}</h3>${html}`;return old}
const label=(t,v)=>`<div class="namedbox"><span>${t}</span><strong>${v}</strong></div>`;
function repeat(){
const p=panel('1かいずつ すすもう',`<p>1かいで 1ぽ。かいすうを かえると、すすむ きょりも かわるよ。</p><div class="vblock orange"><span id="lp-count">3</span> ${mode==='scratch'?'回繰り返す':'回くりかえす'}<div id="lp-block" class="vchild">1ぽ うごく</div></div><div class="pathwrap"><div class="fixedpath" id="lp-path"><div class="pathmarks">${Array.from({length:21},(_,i)=>`<span>${i}</span>`).join('')}</div><div id="lp-walker" class="walker">${ic('rabbit')}</div></div></div><p id="lp-msg" aria-live="polite"></p><div class="row"><button id="lp-next" class="action">つぎへ</button><button id="lp-reset" class="action alt">はじめにもどす</button></div><p>したの「くりかえす かいすう」で かずを えらんでね。</p>`);
let n=0,max=0;const count=q('#count');const draw=()=>{q('#lp-count').textContent=max;q('#lp-walker').style.left=`${n*48}px`;q('#lp-next').disabled=n>=max;q('#lp-block').classList.toggle('current',n>0);q('#lp-msg').textContent=n===0?`スタート。${max}かい くりかえすよ。`:`${n}かいめ：1ぽ うごいたよ。いま ${n}ぽ。${n===max?'おわり！':''}`};const reset=()=>{n=0;max=Math.max(0,Math.min(20,Math.floor(Number(count.value)||0)));draw()};q('#lp-next').onclick=()=>{if(n<max)n++;draw()};q('#lp-reset').onclick=reset;count.addEventListener('input',reset);q('#again').addEventListener('click',reset);reset();
}
function variable(){
const p=panel('なまえの ついた はこ',`<p>「とくてん」の はこを ふたつ よういしたよ。おなじ かずから くらべよう。</p><div class="row"><button id="box-set" class="action">にする を えらぶ</button><button id="box-add" class="action">ずつかえる を えらぶ</button><button id="box-next" class="action alt" disabled>つぎへ</button><button id="box-reset" class="action alt">はじめにもどす</button></div><div id="box-block" class="vblock blue">ブロックを えらんでね</div><div class="pairbox" id="boxes"></div><div id="box-message" class="note" aria-live="polite"></div><p>かずは したの「はじめの とくてん」「つかう 数字」で かえられるよ。</p><details class="scope"><summary>もっと みる：みんなの はこ・じぶんの はこ</summary><p>これは はこの つかいかたを くらべる れんしゅうだよ。</p><p>みんなの はこ（グローバル）は ふたりで おなじ はこを つかう。じぶんの はこ（ローカル）は それぞれ べつの はこを つかうよ。</p><div class="row"><button id="scope-global" class="soft">みんなの はこ</button><button id="scope-local" class="soft">じぶんの はこ</button></div><div id="scope-display" class="scopegrid" aria-live="polite"></div><div class="row"><button id="scope-a" class="action">ねこが 1ふやす</button><button id="scope-b" class="action">いぬが 1ふやす</button><button id="scope-reset" class="action alt">もどす</button></div><p>この ちがいは しくみの れいだよ。きょうざいごとの はこの はんいは、かくにんが ひつようです。</p></details>`);
let a=val('start'),b=a,kind=null,step=0,before=0,amount=0;function draw(){q('#boxes').innerHTML=`<div><b>① にする</b>${label('とくてん',a)}</div><div><b>② ずつかえる</b>${label('とくてん',b)}</div>`;q('#box-next').disabled=!kind||step>=2;}
function reset(){a=b=val('start');kind=null;step=0;q('#box-block').textContent='ブロックを えらんでね';q('#box-message').textContent=`どちらも ${a} から はじめるよ。`;draw()}
function choose(k){kind=k;step=0;before=k==='set'?a:b;amount=val('amount');q('#box-block').textContent=`とくてん を ${amount} ${k==='set'?'にする':'ずつかえる'}`;q('#box-message').textContent=`${k==='set'?'にする':'ずつかえる'} を えらんだよ。はこの なかは ${before}。つぎへ を おしてね。`;draw()}
q('#box-set').onclick=()=>choose('set');q('#box-add').onclick=()=>choose('add');q('#box-next').onclick=()=>{if(!kind||step>=2)return;step++;if(step===1){q('#box-message').textContent=kind==='set'?`${before} を だして、${amount} を いれるよ。`:`${before} に ${amount} を たすよ。`;q('#boxes').insertAdjacentHTML('beforeend',`<div class="middlebox">${kind==='set'?`${before} を だす → ${amount} を いれる`:`${before} ＋ (${amount})`}</div>`)}else{if(kind==='set')a=amount;else b=before+amount;q('#box-message').textContent=`${before} → ${kind==='set'?`${amount} にする`:`${amount} ずつかえる`} → ${kind==='set'?a:b}！`;draw()}};q('#box-reset').onclick=reset;q('#reset').addEventListener('click',reset);q('#start').addEventListener('change',reset);reset();
let share=true,shared=0,cat=0,dog=0;function scopeDraw(){q('#scope-display').innerHTML=share?`<div>${ic('cat')} ねこ</div>${label('みんなの とくてん',shared)}<div>${ic('dog')} いぬ</div><p>ねこも いぬも <b>${shared}</b> が みえるよ。</p>`:`<div>${ic('cat')} ねこ ${label('ねこの とくてん',cat)}</div><div>${ic('dog')} いぬ ${label('いぬの とくてん',dog)}</div><p>べつべつの はこだよ。</p>`;q('#scope-global').setAttribute('aria-pressed',share);q('#scope-local').setAttribute('aria-pressed',!share)}q('#scope-global').onclick=()=>{share=true;scopeDraw()};q('#scope-local').onclick=()=>{share=false;scopeDraw()};q('#scope-a').onclick=()=>{share?shared++:cat++;scopeDraw()};q('#scope-b').onclick=()=>{share?shared++:dog++;scopeDraw()};q('#scope-reset').onclick=()=>{shared=cat=dog=0;scopeDraw()};scopeDraw();
}
function list(){
const p=panel('ばんごうの ついた たな',`<p>まず 2こ ならんでいるよ。ついか や けす を えらび、つぎへ を おしてね。</p><div class="vblock orange" id="shelf-block">リストの うごきを えらんでね</div><div class="shelf" id="shelf"></div><p id="shelf-msg" class="note" aria-live="polite"></p><div class="row"><button id="shelf-add" class="action">バナナを ついか</button><button id="shelf-delete" class="action">1ばんを けす</button><button id="shelf-next" class="action alt" disabled>つぎへ</button><button id="shelf-reset" class="action alt">はじめにもどす</button></div><p>これは しくみの れんしゅう。したの リストには すきな ことばを いれられるよ。</p>`);
let arr=[],pending=null;const draw=()=>{q('#shelf').innerHTML=arr.map((x,i)=>`<div class="shelfitem"><b>${i+1}ばん</b><strong>${x}</strong></div>`).join('')||'からっぽ';q('#shelf-next').disabled=!pending};function reset(){arr=['りんご','みかん'];pending=null;q('#shelf-block').textContent='リストの うごきを えらんでね';q('#shelf-msg').textContent='1ばんは りんご。2ばんは みかん。';draw()}q('#shelf-add').onclick=()=>{pending='add';q('#shelf-block').textContent='リストに バナナを ついかする';q('#shelf-msg').textContent=`いまは ${arr.length}こ。つぎへ を おすと バナナが はいるよ。`;draw()};q('#shelf-delete').onclick=()=>{if(!arr.length){q('#shelf-msg').textContent='けすものが ないよ。';return}pending='delete';q('#shelf-block').textContent='リストの 1ばんめを けす';q('#shelf-msg').textContent=`1ばんの ${arr[0]} が きえるよ。つぎへ を おしてね。`;draw();q('#shelf .shelfitem')?.classList.add('current')};q('#shelf-next').onclick=()=>{if(pending==='add'){arr.push('バナナ');q('#shelf-msg').textContent=`${arr.length}ばんに バナナが はいったよ。`}else if(pending==='delete'){let old=arr.shift();q('#shelf-msg').textContent=`${old} が きえたよ。のこった ものは まえに つめて、ばんごうも かわるよ。`}pending=null;draw()};q('#shelf-reset').onclick=reset;reset();
}
function func(){
const p=panel('つくる ばしょと、つかう ばしょ',`
<p>「あいさつ」の <strong>なまえ</strong>を たよりに、まとまった うごきを よびだすよ。</p>
<div class="fn-guide">①で つくって、②で つかう。おなじ なまえを さがしてね。</div>
<div class="fn-places">
<section class="fn-place" id="def-place"><h4>① つくる ばしょ</h4><div class="fn-header">「あいさつ」を <ruby>定義<rt>ていぎ</rt></ruby>（きめる）</div><div class="fn-stack"><div id="def-one" class="fstep"></div><div id="def-two" class="fstep">こんにちは と いう</div></div><div id="def-status" class="fn-status">まっているよ</div><label for="fn-choice">さいしょの うごき</label><select id="fn-choice"><option value="wave">てをふる</option><option value="jump">ジャンプする</option></select></section>
<section class="fn-place" id="run-place"><h4>② つかう ばしょ</h4><div class="fn-header">はじめから うごかす</div><div class="fn-stack"><div id="run-one" class="fstep">1ぽ うごく</div><div id="run-call" class="fstep fn-name">あいさつ</div><div id="run-two" class="fstep">1ぽ うごく</div></div><div id="run-status" class="fn-status">まっているよ</div></section></div>
<p class="fn-guide">②の「あいさつ」が、①の「あいさつ」を よぶよ。おわると、②の つづきに もどるよ。</p>
<div class="fn-path"><span>スタート</span><div id="fn-char" class="fn-cat" aria-label="ねこ">${ic('cat')}</div><span>1ぽ</span><span>2ほ</span></div>
<div class="note" id="fn-message" aria-live="polite"></div><div class="row"><button id="fn-next" class="action">つぎへ</button><button id="fn-reset" class="action alt">はじめにもどす</button></div><div id="fn-times" class="fn-count"></div>
<p>これは しくみを しるための れんしゅうだよ。いつも つかっている ブロックとは、うごきが ちがう ところも あるよ。</p>`);
for(const child of [...p.parentElement.children])if(child!==p)child.remove();
let step=0,count=0,action='wave';
const names=['run-one','run-call','def-one','def-two','run-two'];
function draw(){
 const first=action==='wave'?'てをふる':'ジャンプする';
 const texts={'run-one':'1ぽ うごく','run-call':'あいさつ','def-one':first,'def-two':'こんにちは と いう','run-two':'1ぽ うごく'};
 names.forEach((id,i)=>{let el=q('#'+id);let current=step===i+1;el.classList.toggle('current',current);el.textContent=texts[id]+(current?'　◀ いま ここ':'')});
 q('#def-place').classList.toggle('fn-linked',step===3||step===4);q('#run-place').classList.toggle('fn-linked',step===1||step===2||step===5);
 q('#def-status').textContent=step===3||step===4?'▶ いま ここを うごかしているよ':'まっているよ';q('#run-status').textContent=step===1||step===2||step===5?'▶ いま ここを うごかしているよ':step===3||step===4?'あいさつが おわるのを まっているよ':'まっているよ';
 q('#fn-char').style.left=step===0?'0%':step===5?'80%':'40%';q('#fn-char').classList.toggle('jump',step===3&&action==='jump');q('#fn-char').innerHTML=step===3&&action==='wave'?ic('cat')+'👋':step===4?ic('cat')+'💬':ic('cat');
 const messages=['「つぎへ」を おすと、②の はじめから うごくよ。','②の 1ぽめ。ねこが 1ぽ すすむよ。','②で「あいさつ」を よぶよ。①の なかみへ いくよ。',`①の なかみ。さいしょに ${first}。`,'①の なかみ。つぎに「こんにちは！」','①が おわったよ。②の つづきに もどり、もう 1ぽ すすむよ。'];
 q('#fn-message').textContent=messages[step];q('#fn-times').textContent=`あいさつを よんだ かいすう：${count} かい`;q('#fn-next').disabled=step===5;q('#fn-choice').disabled=step>0&&step<5;
}
q('#fn-next').onclick=()=>{if(step<5){step++;if(step===2)count++;draw()}};q('#fn-reset').onclick=()=>{step=0;draw()};q('#fn-choice').onchange=e=>{action=e.target.value;step=0;draw()};draw();
}
render=function(){prev();({repeat,variable,list,function:func}[active]||(()=>{}))()};render();
})();
