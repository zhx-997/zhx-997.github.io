'use strict';
// The source records come from CPU117/docs/animation/geometry/rv32i.json.
const traces = require('./rv32i.json');

module.exports = (text, repo) => {
  const names = traces.map(t => t.name);
  if (new Set(names).size !== 40 || names.length !== 40) throw Error('Expected 40 RV32I traces');
  const options = names.map(name => `<option${name === 'BEQ' ? ' selected' : ''}>${name}</option>`).join('');
  const examples = ['BEQ', 'SH', 'LB', 'LBU', 'ECALL'].map(name =>
    `<button type="button" data-rv="${name}">${name}</button>`).join('');
  const data = JSON.stringify(traces).replace(/</g, '\\u003c');
  return `<section id="rv32i">
    <h2>${text('40 RV32I instructions, cycle by cycle','逐拍跟踪 40 条 RV32I 指令')}</h2>
    <p>${text('Choose an instruction, then select a row to inspect a cycle. Each column shows a pipeline stage’s PC in hex. Cycle numbers refer to the selected test.','选择指令，点击任意一行查看该拍的操作。各列显示流水级中的指令地址（十六进制 PC），拍号取自对应的测试程序。')}</p>
    <div class="rv-panel" hidden>
      <div class="rv-choose">
        <label>${text('Instruction','指令')}<select id="rv-op">${options}</select></label>
        <div class="rv-quick">${examples}</div>
      </div>
      <div class="rv-top"><code id="rv-asm"></code><span id="rv-source"></span></div>
      <table class="rv-grid">
        <thead><tr><th scope="col">${text('Clk','拍')}</th>${['IF1','IF2','ID','EX','MEM1','MEM2','WB'].map(s=>'<th scope="col">'+s+'</th>').join('')}</tr></thead>
        <tbody></tbody>
      </table>
      <div class="rv-reading">
        <div class="rv-cursor">
          <button type="button" id="rv-back">← ${text('Prev','上一拍')}</button>
          <strong id="rv-tick"></strong>
          <button type="button" id="rv-next">${text('Next','下一拍')} →</button>
        </div>
        <div class="rv-description" role="status" aria-live="polite" aria-atomic="true"></div>
      </div>
    </div>
    <div class="refs">
      <a href="${repo}/blob/main/docs/animation/geometry/rv32i.json">${text('Simulation traces','仿真原始记录')} ↗</a>
      <a href="${repo}/blob/main/seven/README.md#指令集与源操作数">${text('Instruction set','指令与操作数')} ↗</a>
    </div>
    <script type="application/json" id="rv-data">${data}</script>
  </section>`;
};
