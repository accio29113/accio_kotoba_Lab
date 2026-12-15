/* Visual explanations supplement the existing activities. */
(() => {
  const originalRender = render;
  let repeatSteps = 0, repeatGoal = 0, functionStep = 0;
  const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const box = (title, value, extra='') => `<div class="vbox"><span class="vlabel">${title}</span><strong>${esc(value)}</strong>${extra}</div>`;
  const arrow = '<span class="vnext" aria-hidden="true">→</span>';
  const stage = (before, block, after) => `<div class="vflow">${box('まえ',before)}${arrow}<div class="vblock">${block}</div>${arrow}${box('あと',after)}</div>`;
  function addPanel(title, body) {
    const lab=document.querySelector('#content .lab');
    const panel=document.createElement('section'); panel.className='visual-panel';
    panel.innerHTML=`<div class="visual-kicker">みて わかる</div><h3>${title}</h3>${body}`;
    lab.prepend(panel);return panel;
  }
  function compare(){
    const panel=addPanel('ブロックの なかを みてみよう', '<div class="visual-result" aria-live="polite"></div>');
    function update(){const a=val('a'),b=val('b'),op=document.querySelector('#op').value, yes=op==='>'?a>b:op==='<'?a<b:a===b; const left=document.querySelector('#left').value==='x'?'いまの x<ruby>座標<rt>ざひょう</rt></ruby>':'ひだりの <ruby>数字<rt>すうじ</rt></ruby>';panel.querySelector('.visual-result').innerHTML=`<div class="visual-inputs">${box(left,a)}${arrow}<div class="vblock comparison"><span>${a}</span> ${esc(op)} <span>${b}</span></div>${arrow}${box('こたえ',yes?'はい ○':'いいえ ×')}</div><p>いまの <ruby>数字<rt>すうじ</rt></ruby>に いれかえて、くらべるよ。</p>`;}
    ['a','b','op','left'].forEach(id=>document.getElementById(id).addEventListener('input',update));update();
  }
  function variable(){
    const panel=addPanel('おなじ <ruby>数字<rt>すうじ</rt></ruby>から くらべよう','<p>ふたつとも おなじ はじめの とくてん。<br>ボタンを おすたびに、くらべられるよ。</p><div class="row"><button type="button" class="action" id="vset">にする を ためす</button><button type="button" class="action" id="vchange">ずつかえる を ためす</button><button type="button" class="action alt" id="vreset">ふたつを はじめにもどす</button></div><div class="vlanes" aria-live="polite"></div>');
    let setScore=val('start'),changeScore=setScore,setBefore=setScore,changeBefore=setScore;
    let setAction=false,changeAction=false;
    function draw(){let n=val('amount');let w=mode==='scratch'?'変える':'かえる';panel.querySelector('.vlanes').innerHTML=`<div class="vlane"><b>① にする</b>${stage(setBefore,`<ruby>変数<rt>へんすう</rt></ruby>を <span>${n}</span> にする`,setScore)}<small>${setAction?'あたらしい 数字に いれかえたよ。':'ボタンを おしてね。'}</small></div><div class="vlane"><b>② ずつかえる</b>${stage(changeBefore,`<ruby>変数<rt>へんすう</rt></ruby>を <span>${n}</span> ずつ${w}`,changeScore)}<small>${changeAction?`${changeBefore} に ${n} を たしたよ。`:'ボタンを おしてね。'}</small></div>`}
    function reset(){setScore=changeScore=val('start');setBefore=changeBefore=setScore;setAction=changeAction=false;draw()}
    document.querySelector('#vset').onclick=()=>{setBefore=setScore;setScore=val('amount');setAction=true;draw()};document.querySelector('#vchange').onclick=()=>{changeBefore=changeScore;changeScore+=val('amount');changeAction=true;draw()};document.querySelector('#vreset').onclick=reset;document.querySelector('#reset').addEventListener('click',reset);document.querySelector('#start').addEventListener('change',reset);document.querySelector('#amount').addEventListener('input',draw);draw();
  }
  function repeat(){
    const panel=addPanel('1<ruby>回<rt>かい</rt></ruby>ずつ うごかしてみよう','<p>「つぎへ」を おすと、1ぽずつ すすむよ。</p><div class="vblock orange"> <span id="vgoal">3</span> 回くりかえす<br><div class="vchild">1ぽ すすむ</div></div><div class="vtrack"><span id="walker">'+ic('rabbit')+'</span><span class="startmark">スタート</span><span class="endmark">ゴール</span></div><div class="step-label" id="vprogress" aria-live="polite"></div><div class="row"><button class="action" id="vstep">つぎへ</button><button class="action alt" id="vrepreset">はじめにもどす</button></div><div class="steps" id="vsteps"></div>');
    function reset(){repeatSteps=0;repeatGoal=Math.max(0,Math.min(20,Math.floor(val('count'))));draw()}
    function draw(){panel.querySelector('#vgoal').textContent=repeatGoal;panel.querySelector('#vprogress').textContent=repeatSteps===repeatGoal?`${repeatSteps} / ${repeatGoal} 回 おわり！`:`${repeatSteps} / ${repeatGoal} 回 おわったよ`;panel.querySelector('#walker').style.left=(3+(repeatGoal?repeatSteps/repeatGoal:0)*88)+'%';panel.querySelector('#vstep').disabled=repeatSteps>=repeatGoal;let steps=panel.querySelector('#vsteps');steps.replaceChildren();for(let i=1;i<=repeatGoal;i++){const span=document.createElement('span');span.className='step-dot'+(i<=repeatSteps?' done':'');span.textContent=i;steps.append(span)}}
    panel.querySelector('#vstep').onclick=()=>{if(repeatSteps<repeatGoal)repeatSteps++;draw()};panel.querySelector('#vrepreset').onclick=reset;document.querySelector('#count').addEventListener('input',reset);document.querySelector('#again').addEventListener('click',reset);reset();
  }
  function list(){
    const panel=addPanel('リストの なかみを みてみよう','<div class="vblock orange"><span id="vlistblock">リスト に</span> <span id="vitem">りんご</span> <span id="vlistend">をついかする</span></div><div class="vlistwrap"><div class="vlabel">いまの リスト</div><div id="vcards" class="vcards"></div></div><div id="vlistchange" class="vlistchange" aria-live="polite">ことばを 入れて「ついかする」を おしてね。</div>');
    panel.querySelector('#vlistblock').textContent=mode==='scratch'?'リストに':'リスト に'; panel.querySelector('#vlistend').textContent=mode==='scratch'?'を追加する':'をついかする'; let arr=[];const input=document.querySelector('#entry');const draw=()=>{let cards=panel.querySelector('#vcards');cards.replaceChildren();if(!arr.length){cards.textContent='からっぽ';return}arr.forEach((s,i)=>{let card=document.createElement('span');card.className='vcard';card.textContent=`${i+1}ばん：${s}`;cards.append(card)})};input.addEventListener('input',()=>panel.querySelector('#vitem').textContent=input.value||'ことば');
    document.querySelector('#add').addEventListener('click',()=>{const s=input.value.trim();if(s){let before=arr.length;arr.push(s);draw();panel.querySelector('#vlistchange').textContent=`${before}こ →「${s}」を ついか → ${arr.length}こ`}});
    document.querySelector('#clearlist').addEventListener('click',()=>{let n=arr.length;arr=[];draw();panel.querySelector('#vlistchange').textContent=`${n}こ → ぜんぶ けす → 0こ`});
    document.querySelector('#listout').addEventListener('click',e=>{if(e.target.tagName!=='BUTTON')return;const row=e.target.parentElement;let match=row.querySelector('span')?.textContent.match(/^(\d+)ばんめ：/);if(!match)return;let i=Number(match[1])-1, old=arr[i],n=arr.length;arr.splice(i,1);draw();panel.querySelector('#vlistchange').textContent=`${n}こ →「${old}」を けす → ${arr.length}こ`},true);draw();
  }
  function func(){
    const panel=addPanel('ひとまとめにした うごき','<div class="vblock green">あいさつ を よぶ</div><div class="vgroup"><div class="vlabel">なかに 入っている うごき</div><div id="f1" class="fstep">① 手をふる <span>👋</span></div><div id="f2" class="fstep">② こんにちは と言う <span>💬</span></div></div><p id="fout" aria-live="polite">「よぶ」を おしてから、「つぎへ」を おしてね。</p><div class="row"><button class="action" id="fcall">よぶ</button><button class="action alt" id="fnext" disabled>つぎへ</button><button class="action alt" id="freset">はじめにもどす</button></div><p>これは しくみを 見るための、オリジナルの れいだよ。</p>');
    const draw=()=>{panel.querySelector('#f1').classList.toggle('current',functionStep===1);panel.querySelector('#f2').classList.toggle('current',functionStep===2);panel.querySelector('#fnext').disabled=functionStep<0||functionStep>=2;panel.querySelector('#fout').textContent=functionStep<0?'「よぶ」を おしてから、「つぎへ」を おしてね。':functionStep===0?'よびだしたよ。つぎへ を おしてね。':functionStep===1?'① 手をふったよ。':'② こんにちは！ ぜんぶ おわったよ。'};
    functionStep=-1;panel.querySelector('#fcall').onclick=()=>{functionStep=0;draw()};panel.querySelector('#fnext').onclick=()=>{if(functionStep<2)functionStep++;draw()};panel.querySelector('#freset').onclick=()=>{functionStep=-1;draw()};document.querySelector('#call').addEventListener('click',()=>{functionStep=0;draw()});document.querySelector('#clearcall').addEventListener('click',()=>{functionStep=-1;draw()});draw();
  }
  render = function(){originalRender();if(active==='compare')compare();else addPanel('', '');};render();
})();
