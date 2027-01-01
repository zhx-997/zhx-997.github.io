// Display recorded PCs and bus events. Only the explanatory labels are derived.
(() => {
  'use strict';
  const root = document.getElementById('rv32i');
  if (!root) return;
  const $ = s => root.querySelector(s);
  const traces = new Map(JSON.parse($('#rv-data').textContent).map(t => [t.name,t]));
  const tr = (zh,en) => document.documentElement.lang === 'en' ? en : zh;
  const digits = n => n.toString(16).toUpperCase().padStart(4,'0');
  const pc = n => '0x' + digits(n);
  const word = n => '0x' + digits(n).padStart(8,'0');
  const stages = ['IF1','IF2','ID','EX','MEM1','MEM2','WB'];
  const picker = $('#rv-op');
  const body = $('.rv-grid tbody');
  const quick = [...root.querySelectorAll('[data-rv]')];
  let trace, at;

  function result() {
    const {name, wb, bus, inputs} = trace;
    const register = 'x' + wb.retire_rd;
    if (wb.fault_cause) return tr(
      name+' 触发精确异常，异常码为 '+wb.fault_cause+'，保留出错地址 '+pc(trace.pc)+'。本条指令没有正常提交。',
      name+' raises a precise exception with cause '+wb.fault_cause+' at '+pc(trace.pc)+'. The instruction does not retire.');
    if (wb.retire_rd) return tr('向 '+register+' 写回 '+word(wb.retire_data)+'。','Write '+word(wb.retire_data)+' to '+register+'.');
    if (bus.dm_write) return tr('存储指令按序提交，数据已在 MEM1 写入。','The store retires in order. MEM1 has already written the data.');
    if (name === 'FENCE') return tr('FENCE 按序提交。该内核按程序顺序访问单个同步数据端口。','FENCE retires in order. The core uses a single, ordered synchronous data port.');
    return tr('指令提交。下一条指令的地址为 '+pc(inputs.actual)+'。','The instruction retires. The next PC is '+pc(inputs.actual)+'.');
  }

  function explain(stage) {
    const {name, inputs:i, wb, bus:b, code, asm} = trace;
    if (stage === 0) return tr('发出取指请求，PC 为 '+pc(trace.pc)+'，预测下一地址为 '+pc(i.x_pred)+'。',
      'Fetch from '+pc(trace.pc)+'. The predicted next PC is '+pc(i.x_pred)+'.');
    if (stage === 1) return tr('取指返回，将指令字 '+word(code)+' 与请求时的地址 '+pc(trace.pc)+' 配对。',
      'Pair the returned instruction word '+word(code)+' with the saved PC '+pc(trace.pc)+'.');
    if (stage === 2) return tr('将 '+word(code)+' 译码为 '+asm+'。','Decode '+word(code)+' as '+asm+'.');
    if (stage === 6) return result();
    if (wb.fault_cause) return stage === 3
      ? tr('执行级识别出 '+name+'，停止取指，清除后续指令。','EX detects '+name+', stops fetching and discards younger instructions.')
      : tr('异常信息继续传向 WB。表中仅列出有效指令，较早的指令继续提交。','The exception moves toward WB as older instructions drain. Only valid instruction PCs appear in the table.');
    if (stage === 3) {
      if (i.keep_if2) return tr('预测地址为 '+pc(i.x_pred)+'，实际跳到 '+pc(i.actual)+'。目标指令已在 IF2（绿色），可直接保留，执行级只空一拍。',
        'The predicted PC was '+pc(i.x_pred)+'. The actual target '+pc(i.actual)+' is already in IF2 (green). Reusing it leaves EX idle for just one cycle.');
      if (i.refetch) return tr('预测地址为 '+pc(i.x_pred)+'。两个取指级都未命中正确地址，下一拍从 '+pc(i.actual)+' 重新取指。',
        'The prediction was '+pc(i.x_pred)+'. Neither fetch stage has the target, so fetching resumes at '+pc(i.actual)+' next cycle.');
      if (name.startsWith('B')) return tr('分支按预测顺序执行，下一地址为 '+pc(i.actual)+'。','The branch falls through as predicted to '+pc(i.actual)+'.');
      if (b.dm_read || b.dm_write) return tr('基址与偏移量相加，得到字节地址 '+word(i.result)+'。','The base address plus the offset gives byte address '+word(i.result)+'.');
      if (name === 'FENCE') return tr('单个数据端口按顺序完成访存，FENCE 无需发出额外请求。','The single data port preserves memory order. FENCE needs no extra request.');
      if (name === 'SLT' || name === 'SLTU') {
        const a=name==='SLT'?(i.a|0):i.a, bval=name==='SLT'?(i.b|0):i.b;
        return tr('比较 '+a+' < '+bval+'，结果为 '+i.result+'。可切换 SLT 和 SLTU 对照有符号与无符号比较。','Compare '+a+' < '+bval+' to get '+i.result+'. Switch between SLT and SLTU to compare signed and unsigned operands.');
      }
      return tr('执行 '+name+'，得到 32 位结果 '+word(i.result)+'。','Execute '+name+' to produce the 32-bit result '+word(i.result)+'.');
    }
    if (stage === 4 && b.dm_write) {
      const mask=b.dm_wstrb.toString(2).padStart(4,'0');
      const src=b.late?tr('写数据由上一条加载指令直接前递。','The preceding load forwards the write data directly. '):'';
      return src+tr('写入第 '+b.dm_addr+' 号存储字，字节写使能为 '+mask+'。','Write to word index '+b.dm_addr+' with byte enables '+mask+'.');
    }
    if (b.dm_read) {
      if (stage === 4) return tr('向数据存储器发出读请求，字下标为 '+b.dm_addr+'。','Request a read from data memory at word index '+b.dm_addr+'.');
      const ext = name==='LW' ? tr('读取整字','Read the whole word') :
        name.endsWith('U') ? tr('零扩展','Zero-extend') : tr('符号扩展','Sign-extend');
      return tr('存储器返回 '+word(b.dm_rdata)+'。'+ext+'后得到 '+word(b.extended)+'。','Memory returns '+word(b.dm_rdata)+'. '+ext+' to obtain '+word(b.extended)+'.');
    }
    if (b.dm_write) return tr('存储操作已在上一拍完成，当前指令继续移向提交端。','The store completed one cycle earlier. It now advances toward retirement.');
    return tr(name+' 无需访问数据存储器，指令继续传向 WB。',name+' needs no data memory request and advances toward WB.');
  }

  function focusCycle(index) {
    at = index;
    const cycle = trace.timeline[at][0];
    // Each selected trace is stall-free for the tracked PC. Three startup instructions begin in IF2.
    const stage = cycle - trace.ex + 3;
    [...body.rows].forEach((row,n)=>row.classList.toggle('active',n===at));
    $('#rv-tick').textContent = tr('第 '+cycle+' 拍','Cycle '+cycle);
    $('#rv-back').disabled = at === 0;
    $('#rv-next').disabled = at === trace.timeline.length-1;
    $('.rv-description').textContent = stages[stage]+' · '+explain(stage);
  }

  function choose(name) {
    trace = traces.get(name);
    picker.value = name;
    quick.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.rv === name)));
    $('#rv-asm').textContent = trace.asm;
    $('#rv-source').textContent = trace.test+'   /   PC '+pc(trace.pc)+'   /   '+word(trace.code);
    body.replaceChildren();
    for (const [cycle,...pcs] of trace.timeline) {
      const row = body.insertRow();
      const head = document.createElement('th');
      head.scope = 'row';
      head.textContent = cycle;
      row.append(head);
      pcs.forEach((address,col)=>{
        const cell = row.insertCell();
        cell.textContent = address == null ? '–' : digits(address);
        if (address == null) cell.className = 'bubble';
        else if (address === trace.pc) cell.className = 'tracked';
        else if (trace.inputs.keep_if2 && address === trace.inputs.actual && cycle >= trace.ex) cell.className = 'kept';
      });
    }
    const start = trace.ex + (trace.bus.dm_read ? 2 : trace.bus.dm_write ? 1 : trace.wb.fault_cause ? 3 : 0);
    focusCycle(trace.timeline.findIndex(row => row[0] === start));
  }
  picker.addEventListener('change',()=>choose(picker.value));
  quick.forEach(button => button.addEventListener('click',()=>choose(button.dataset.rv)));
  body.addEventListener('click',event=>{
    const row=event.target.closest('tr');
    if (row) focusCycle(row.sectionRowIndex);
  });
  $('#rv-back').onclick=()=>focusCycle(at-1);
  $('#rv-next').onclick=()=>focusCycle(at+1);
  new MutationObserver(()=>focusCycle(at)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  choose(picker.value);
  $('.rv-panel').hidden = false;
})();
