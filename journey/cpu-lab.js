/* CPU117 branch-level model. See seven/rtl/predictor.sv, sim/test_program.hex,
   seven/test/vectors.py (alias) and seven/figures/data/exit.csv. */
(() => {
  'use strict';
  const root = document.querySelector('#play[data-lab="cpu"]');
  if (!root || root.querySelector('.cp-board')) return;
  const $ = selector => root.querySelector(selector);
  const addr = value => '0x' + value.toString(16).toUpperCase().padStart(4, '0');
  const tr = (zh, en) => document.documentElement.lang === 'en' ? en : zh;

  // Each step is one resolved branch, not one tick of the entire pipeline.
  const lookup = (table, pc) => {
    const index = (pc >>> 2) & 7;
    const tag = pc >>> 5;
    const prev = table[index];
    const match = !!prev && prev.tag === tag;
    const prediction = match && prev.bit ? prev.target : (pc + 4) >>> 0;
    return { index, tag, prev, match, prediction };
  };
  function apply(table, branch) {
    const { pc, target, taken } = branch;
    const query = lookup(table, pc);
    const actual = taken ? target : (pc + 4) >>> 0;
    const record = { tag: query.tag, bit: Number(taken), target: (target >>> 2) * 4 };
    table[query.index] = record;
    return { ...branch, ...query, actual, record, correct: query.prediction === actual };
  }

  // The loop starts with x2 = 12. Each BNE sees x3 = x2 + 1, then x2 = x3.
  const loop = Array.from({ length: 180 }, (_, i) =>
    ({ pc: 0x2060, target: 0x2058, taken: i + 13 !== 192, value: i + 13 }));
  const sections = [
    { pc: 0x200C, target: 0x2018 },
    { pc: 0x202C, target: 0x2008 },
    { pc: 0x2060, target: 0x2058 }
  ];
  // The first sixteen pairs in the alias test jump back. BNE #17 falls through.
  const clash = Array.from({ length: 33 }, (_, i) =>
    ({ ...sections[i % 2], taken: i < 32 }));
  const manual = [];
  const scenarios = [loop, clash, manual];
  let mode = 0, step = 1, source = 0;
  const style = document.createElement('style');
  style.textContent = `
#play[data-lab=cpu]{--cp-ink:#1b1b19;--cp-line:#dad9d3;--cp-note:#595a57;--cp-em:#914620;color:var(--cp-ink);font-variant-numeric:tabular-nums}
#play[data-lab=cpu] [hidden]{display:none!important}
#play[data-lab=cpu] h2{font:410 clamp(2rem,3.4vw,3rem)/1.14 var(--serif);letter-spacing:-.025em;margin:0 0 15px}
html[lang=zh-CN] #play[data-lab=cpu] h2{font:500 clamp(1.55rem,2.5vw,2.2rem)/1.36 var(--serif);letter-spacing:0}
#play[data-lab=cpu] button,#play[data-lab=cpu] select{min-height:38px;border-radius:3px;border:1px solid var(--cp-ink);background:transparent;color:var(--cp-ink);font:inherit;font-size:.9rem;padding:7px 14px;line-height:1.4;cursor:pointer}
#play[data-lab=cpu] button:hover{background:#f0efeb}
#play[data-lab=cpu] button:is([aria-pressed=true],.cp-primary){background:var(--cp-ink);color:#fff}
#play[data-lab=cpu] button:disabled{opacity:.32;cursor:default}
#play[data-lab=cpu] :is(button,input,select):focus-visible{outline:2px solid var(--cp-em);outline-offset:3px}
#play .cp-modes,#play .cp-buttons,#play .cp-head,#play .cp-manual{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
#play .cp-head{justify-content:space-between;margin-top:22px;gap:12px}
#play .cp-note,#play .cp-table caption,#play .cp-meta{font-size:.88rem;line-height:1.55;color:var(--cp-note);font-weight:400}
#play .cp-board{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);margin:17px 0 12px;border:1px solid var(--cp-line);background:#fff}
#play .cp-run{display:flex;min-width:0;flex-direction:column;justify-content:space-between;padding:clamp(15px,2.5vw,34px);gap:18px}
#play .cp-table{border-left:1px solid var(--cp-line);padding:clamp(15px,2.5vw,34px);min-width:0}
#play .cp-table table{border-collapse:collapse;width:100%;table-layout:fixed;margin:0;font-size:clamp(.83rem,1.15vw,.98rem);line-height:1.4;font-family:Consolas,monospace;color:var(--cp-ink)}
#play .cp-table caption,#play .cp-top{font-size:.99rem;text-align:left;color:var(--cp-ink);font-weight:550;line-height:1.4}
#play .cp-table caption{padding:0 0 10px}
#play .cp-table th,#play .cp-table td{text-align:center;vertical-align:middle;border:0;border-bottom:1px solid #e8e7e1;padding:5px 1px;white-space:nowrap}
#play .cp-table th{font:450 .82rem/1.4 var(--sans);color:var(--cp-note)}
#play .cp-table th:first-child{width:19%}
#play .cp-table th:nth-child(3){width:17%}
#play .cp-table tr:last-child td{border-bottom:0}
#play .cp-table tr.cp-active{background:#edece6;box-shadow:inset 3px 0 var(--cp-ink);font-weight:600}
#play .cp-top{display:flex;justify-content:space-between;align-items:baseline;gap:6px;flex-wrap:wrap}
#play .cp-result{color:var(--cp-em);font-weight:570}
#play .cp-result.cp-right{color:#285947}
#play .cp-number{font:450 .92rem/1.5 Consolas,monospace}
#play .cp-path{display:grid;grid-template-columns:repeat(2,1fr);border-block:1px solid var(--cp-line);margin-top:16px}
#play .cp-path>div{padding:15px 0}
#play .cp-path>div+div{border-left:1px solid var(--cp-line);padding-left:clamp(10px,1.8vw,22px)}
#play .cp-path strong{display:block;margin-top:7px;font:430 clamp(1.42rem,3.25vw,2.72rem)/1 var(--serif);letter-spacing:-.02em}
#play .cp-info{font-size:.96rem;line-height:1.6;min-height:3.2em;margin:11px 0 4px}
#play .cp-range{width:100%;margin:7px 0;display:block;accent-color:var(--cp-ink);cursor:ew-resize;min-height:24px;padding:0}
#play .cp-meter{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap}
#play .cp-manual select{width:100%;max-width:100%;font-family:Consolas,monospace;font-size:.9rem}
#play .cp-board .cp-buttons,#play .cp-manual{gap:7px}
#play .cp-board button{font-size:.86rem;padding:7px 11px}
#play .cp-foot{max-width:86ch}
@media(max-width:830px){
 #play .cp-board{grid-template-columns:1fr}
 #play .cp-table{border-left:none;border-top:1px solid var(--cp-line)}
 #play .cp-table table{font-size:.87rem}
 #play .cp-table th,#play .cp-table td{padding:4px 1px}
 #play .cp-path strong{font-size:clamp(1.5rem,6.5vw,2.24rem)}
 #play .cp-modes{gap:5px}
 #play[data-lab=cpu] .cp-modes button{font-size:.85rem;padding:7px 9px}
}
@media(max-width:390px){
 #play .cp-note,#play .cp-meta{font-size:.82rem}
 #play .cp-table table,#play .cp-table th{font-size:.77rem}
 #play .cp-board button{font-size:.82rem;padding:7px 8px}
 #play .cp-board .cp-buttons{gap:5px}
}
@media print{#play[data-lab=cpu]{display:none}}
`;
  document.head.appendChild(style);
  root.innerHTML = `
    <h2 id="cp-heading"></h2>
    <p id="cp-intro"></p>
    <div class="cp-head">
      <div class="cp-modes" role="group">
        <button type="button" data-mode="0"></button><button type="button" data-mode="1"></button><button type="button" data-mode="2"></button>
      </div>
      <div class="cp-note" id="cp-case"></div>
    </div>
    <div class="cp-board">
      <div class="cp-run">
        <div aria-live="polite" aria-atomic="true">
          <div class="cp-top"><span class="cp-number" id="cp-pc"></span><span class="cp-result"></span></div>
          <div class="cp-path">
            <div><span class="cp-note" id="cp-pred-label"></span><strong id="cp-pred"></strong></div>
            <div><span class="cp-note" id="cp-actual-label"></span><strong id="cp-actual"></strong></div>
          </div>
          <div class="cp-info"></div>
          <div class="cp-meta" id="cp-state"></div>
        </div>
        <div id="cp-scrub">
          <div class="cp-meter cp-meta"><span id="cp-step"></span><span id="cp-score"></span></div>
          <input type="range" class="cp-range" min="1" step="1">
          <div class="cp-buttons">
            <button type="button" id="cp-first"></button><button type="button" id="cp-prev"></button>
            <button type="button" id="cp-next" class="cp-primary"></button><button type="button" id="cp-last"></button>
          </div>
        </div>
        <div class="cp-manual" hidden>
          <select id="cp-source"></select>
          <button type="button" class="cp-primary" id="cp-take"></button><button type="button" id="cp-fall"></button>
          <button type="button" id="cp-undo"></button><button type="button" id="cp-reset"></button>
        </div>
      </div>
      <div class="cp-table">
        <table>
          <caption></caption>
          <thead><tr><th scope="col"></th><th scope="col">Tag</th><th scope="col"></th><th scope="col"></th></tr></thead>
          <tbody></tbody>
        </table>
      </div>
    </div>
    <div class="cp-note cp-foot"></div>`;
  root.setAttribute('aria-labelledby','cp-heading');
  const modes = [...root.querySelectorAll('[data-mode]')];
  const slider = $('.cp-range');
  const set = (sel, text) => { $(sel).textContent = text; };
  function translate() {
    set('h2', tr('试试分支预测','Try the branch predictor'));
    set('#cp-intro', tr('取指时，CPU117 根据上一次的分支结果预测下一个地址。拖动滑块，看看循环退出时发生了什么。','CPU117 predicts the next address using the previous outcome of a branch. Move the slider to see what changes when the loop ends.'));
    $('.cp-modes').setAttribute('aria-label', tr('选择样例','Choose a scenario'));
    modes.forEach((b, i) => b.textContent = [tr('循环退出','Loop exit'),tr('表项冲突','Shared entry'),tr('自己试试','Your turn')][i]);
    set('#cp-pred-label',tr('预测地址','Predicted PC'));
    set('#cp-actual-label',tr('实际地址','Actual PC'));
    set('#cp-first',tr('首次','First'));
    set('#cp-prev',tr('上一次','Previous'));
    set('#cp-next',tr('下一次','Next'));
    set('#cp-last',tr('退出循环','Loop exit'));
    slider.setAttribute('aria-label',tr('分支执行次数','Branch number'));
    set('#cp-take',tr('跳转','Taken'));
    set('#cp-fall',tr('不跳转','Not taken'));
    set('#cp-undo',tr('撤销','Undo'));
    set('#cp-reset',tr('复位','Reset'));
    $('#cp-source').setAttribute('aria-label',tr('分支地址及目标地址','Branch PC and target'));
    $('#cp-source').innerHTML = sections.map(({pc,target}, i) =>
      '<option value="'+i+'">PC '+addr(pc)+' → '+addr(target)+'   ·   '+tr('表项 ','Entry ')+((pc>>>2)&7)+'</option>').join('');
    $('#cp-source').value = source;
    set('thead th:first-child',tr('表项','Entry'));
    set('thead th:nth-child(3)',tr('方向','Bit'));
    set('thead th:last-child',tr('目标地址','Target'));
    render();
  }

  function render() {
    const data = scenarios[mode];
    const sandbox = mode === 2;
    const table = Array(8).fill(null);
    let event, count = 0;
    for (let i = 0; i < step; i++) {
      event = apply(table, data[i]);
      if (event.correct) count++;
    }
    const selected = sections[source];
    const next = lookup(table,selected.pc);
    modes.forEach((b,i) => b.setAttribute('aria-pressed', String(i === mode)));
    $('#cp-scrub').hidden = sandbox;
    $('.cp-manual').hidden = !sandbox;
    slider.max = Math.max(1, data.length);
    slider.value = step || 1;
    $('#cp-first').disabled = $('#cp-prev').disabled = step <= 1;
    $('#cp-last').disabled = $('#cp-next').disabled = step === data.length;
    $('#cp-reset').disabled = $('#cp-undo').disabled = step === 0;
    set('#cp-case', [tr('赛题程序 · BNE','Contest program · BNE'),tr('验证用例 · alias','Test program · alias'),tr('教学示例 · 自选分支结果','Teaching example · Choose the outcome')][mode]);
    set('#cp-intro',[
      tr('拖动滑块，观察同一条分支指令执行 180 次时，CPU117 如何预测下一条指令的地址。','Move the slider to follow 180 executions of the same branch and see which address CPU117 predicts next.'),
      tr('两条分支的地址相差 32 字节，共用第 3 项。逐次执行，观察哪条分支的记录被覆盖。','These branches are 32 bytes apart and share entry 3. Step through to see how each branch replaces the previous record.'),
      tr('先选一条分支，再决定是否跳转。连续选择同一条分支，或者交替选择共用第 3 项的两条分支。','Choose a branch, then decide whether it jumps. Repeat the same branch or alternate between the two that share entry 3.')
    ][mode]);
    set('#cp-step',tr('第 '+step+' / '+data.length+' 次','Branch '+step+' / '+data.length));
    set('#cp-score',tr('已预测正确 '+count+' 次',count+' correct so far'));
    const pending = !event || (sandbox && selected.pc !== event.pc);
    const {pc,prediction,index,prev,match} = pending ? {...next,pc:selected.pc} : event;
    set('#cp-pc','PC '+addr(pc)+'  ·  '+tr('表项 ','Entry ')+index);
    set('#cp-pred',addr(prediction));
    set('#cp-actual', pending ? '—' : addr(event.actual));
    set('.cp-result',pending ? tr('等待选择','Choose an outcome') : event.correct ? tr('预测正确','Correct') : tr('预测错误','Misprediction'));
    $('.cp-result').classList.toggle('cp-right',!pending && event.correct);
    const conflict = prev && !match;
    const oldBit = prev ? prev.bit : 0;
    let info;
    if (pending) {
      info = conflict ? tr('当前表项属于另一条指令，标签不匹配，预测顺序取指。','The stored tag belongs to a different branch, so the prediction falls through.') :
      tr('选择这次的实际结果，观察表项如何更新。','Choose the actual outcome to update the table.');
    } else if (mode === 0) {
      if (step === 1) info = tr('第 27 拍，预测表还没有记录。CPU 按顺序取指，但分支跳回了循环开头。','At cycle 27 the entry is cold. CPU117 predicts the next sequential address, but the branch jumps back.');
      else if (step === data.length) info = tr('第 567 拍，x3 和 x5 都是 192。BNE 不再跳转，CPU 从第 568 拍开始改取 0x2064。','At cycle 567 both x3 and x5 equal 192. BNE falls through, so fetch restarts at 0x2064 on cycle 568.');
      else info = tr('x3 = '+event.value+'，x5 = 192。两者不同，分支再次跳回 0x2058，和上一轮一样。','x3 = '+event.value+' and x5 = 192. They differ, so the branch jumps back to 0x2058 again.');
    } else if (conflict) {
      info = tr('标签不匹配，预测顺序取指。'+addr(pc)+' 覆盖了 '+addr((prev.tag*32+index*4)>>>0)+' 的记录。','Tag mismatch. Fetch predicts PC + 4. The record for '+addr((prev.tag*32+index*4)>>>0)+' is replaced by '+addr(pc)+'.');
    } else {
      info = !prev ? tr('首次访问，默认预测顺序取指。','First visit. The default prediction is PC + 4.') :
        oldBit ? tr('标签匹配，上次跳转，因此预测跳到表中的目标地址。','The tag matches and the last branch jumped. CPU117 predicts its saved target.') :
                 tr('上次没有跳转，因此预测顺序取指。','The previous branch fell through, so CPU117 predicts PC + 4.');
    }
    set('.cp-info',info);
    set('#cp-state',sandbox ?
      tr('下次预测 ','Next prediction ')+addr(next.prediction)+'  ·  '+tr('正确 ','Correct ')+count+' / '+step :
      tr('方向位 ','Direction bit ')+oldBit+' → '+event.record.bit+'   ·   '+(event.taken ? tr('跳转','Taken') : tr('顺序执行','Not taken')));
    set('caption',pending ? tr('当前预测表','Current table') : tr('更新后的预测表','Table after update'));
    $('tbody').innerHTML = table.map((slot,i) =>
      '<tr'+(index===i?' class="cp-active"':'')+'><td>'+i+'</td><td>'+(slot?addr(slot.tag):'—')+'</td><td>'+(slot?slot.bit:0)+'</td><td>'+(slot?addr(slot.target):'—')+'</td></tr>').join('');
    set('.cp-foot',tr('按七级版 predictor.sv 逐次复算。PC[4:2] 选择表项，标签为 PC[31:5]。标签匹配且方向位为 1 时预测跳转，否则预测 PC + 4。','Branch-level replay of predictor.sv in the seven-stage core. PC[4:2] selects the entry and PC[31:5] supplies the tag. A matching tag and a set direction bit select the saved target. Otherwise the prediction is PC + 4.'));
  }

  modes.forEach((button,i) => button.onclick = () => {
    if (mode === i) return;
    mode = i;
    step = i === 2 ? manual.length : 1;
    render();
  });
  slider.oninput = () => { step = +slider.value; render(); };
  $('#cp-first').onclick = () => { step = 1; render(); };
  $('#cp-prev').onclick = () => { step--; render(); };
  $('#cp-next').onclick = () => { step++; render(); };
  $('#cp-last').onclick = () => { step = scenarios[mode].length; render(); };
  $('#cp-source').onchange = e => { source = +e.target.value; render(); };
  function resolve(taken) {
    manual.push({...sections[source],taken});
    step = manual.length;
    render();
  }
  $('#cp-take').onclick = () => resolve(true);
  $('#cp-fall').onclick = () => resolve(false);
  $('#cp-undo').onclick = () => { manual.pop(); step = manual.length; render(); };
  $('#cp-reset').onclick = () => { manual.length = step = 0; render(); };
  new MutationObserver(translate).observe(document.documentElement, {attributeFilter:['lang']});
  translate();
})();
