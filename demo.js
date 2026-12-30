'use strict';
const byId = id => document.getElementById(id);
const partners = ['花卷猫','蜜橘猫','奶糖兔','焦糖熊','喜乐蒂'];
const groups = ['🍓 最重要','🌼 接下来','🌱 有空再做'];
const tasks = byId('tasks');
let lists, active, partner, folded, timer;

function button(text, fn, cls = '') {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = text;
  b.className = cls;
  b.onclick = fn;
  return b;
}
function message(text) { byId('feedback').textContent = text; }
function react() {
  clearTimeout(timer);
  byId('face').src = 'assets/p'+partner+'h.png';
  timer = setTimeout(() => { byId('face').src = 'assets/p'+partner+'.png'; },1200);
}
function pick(i) {
  clearTimeout(timer);
  partner = i;
  byId('who').textContent = partners[i];
  byId('face').src = 'assets/p'+i+'.png';
  Array.from(byId('pets').children).forEach((node,n)=>node.setAttribute('aria-pressed',i===n));
}
partners.forEach((name,i)=>{
  const b = button('',()=>{pick(i);react();message(name+'来陪你啦');});
  const img = new Image();
  img.alt = name;
  img.src = 'assets/p'+i+'.png';
  b.title = name;
  b.append(img);
  byId('pets').append(b);
});
function edit(node,item) {
  const field = document.createElement('input');
  field.maxLength = 60;
  field.setAttribute('aria-label','修改事项');
  field.value = item.text;
  let cancel = false;
  field.onblur = () => {
    if(!cancel && field.value.trim()) item.text = field.value.trim();
    node.textContent = item.text;
    field.replaceWith(node);
  };
  field.onkeydown = e=>{
    if(e.isComposing) return;
    if(e.key==='Escape') cancel = true;
    if(cancel || e.key==='Enter') field.blur();
  };
  node.replaceWith(field);
  field.select();
}
function toggle(item) {
  item.done = !item.done;
  const linked = lists[1].find(t=>t.source===item);
  if(item.done) react();
  if(item.done && linked && !linked.done) {
    lists[1] = lists[1].filter(t=>t!==linked);
    message('今天已完成，明天的副本已撤回 ✓');
  } else {
    message(item.done?'完成一件小事啦 ✓':'已恢复为待办');
  }
  render();
}
function row(t) {
  const line = document.createElement('div');
  line.className = 'row'+(t.done?' done':'');
  const box = button(t.done?'✓':'',()=>toggle(t),'check');
  box.setAttribute('aria-label','完成 '+t.text);
  box.setAttribute('aria-pressed',t.done);
  const text = button(t.text,()=>edit(text,t),'name');
  text.title = '点击修改';
  line.append(box,text);
  if(active===0&&!t.done) {
    const linked = lists[1].find(other=>other.source===t);
    if(!linked?.done) line.append(button(linked?'已加入 · 撤回':'明天 ↗',()=>{
      if(linked) lists[1]=lists[1].filter(other=>other!==linked);
      else lists[1].push({text:t.text,group:t.group,source:t,done:false});
      message(linked?'已撤回，今天的待办仍保留':'已加入明天，试着勾选今天这条');
      render();
    },'next'));
  }
  return line;
}
function render(){
  byId('today').setAttribute('aria-pressed',active===0);
  byId('tomorrow').setAttribute('aria-pressed',active===1);
  tasks.replaceChildren();
  groups.forEach((title,i)=>{
    const items = lists[active].filter(t=>t.group===i).sort((a,b)=>Number(a.done)-Number(b.done));
    const h = button(title,()=>{folded[active][i]=!folded[active][i];render();},'group g'+i);
    const mark = document.createElement('span');
    mark.textContent = folded[active][i]?'＋':'−';
    h.setAttribute('aria-expanded',!folded[active][i]);
    h.append(mark);
    tasks.append(h);
    if(folded[active][i]) return;
    items.forEach(t=>tasks.append(row(t)));
    if(!items.length) tasks.append(button('＋ 记一件小事',()=>{
      byId('group').value = i;
      byId('title').focus();
    },'empty'));
  });
}
function switchDay(day){
  active = day;
  message((day?'明天':'今天')+'还有 '+lists[day].filter(t=>!t.done).length+' 件待办');
  render();
  tasks.scrollTop=0;
}
function reset(){
  lists = [[{text:'整理分享提纲',group:0,done:false},{text:'确认分享时间',group:0,done:true},{text:'读两篇参考文献',group:1,done:false},{text:'给窗台的花浇水',group:2,done:false}],[]];
  folded = [[],[]];
  active = 0;
  pick(0);
  byId('add').reset();
  message('在线演示 · 刷新后恢复示例');
  render();
  tasks.scrollTop=0;
}
byId('today').onclick=()=>switchDay(0);
byId('tomorrow').onclick=()=>switchDay(1);
byId('reset').onclick=reset;
byId('mascot').onclick=()=>{react();message('慢慢来，一次做好一件事。');};
byId('add').onsubmit=e=>{
  e.preventDefault();
  const field=byId('title'), title=field.value.trim(), group=Number(byId('group').value);
  if(!title) return;
  const item={text:title,group,done:false};
  lists[active].push(item);
  folded[active][group]=false;
  field.value='';
  render();
  react();
  message('已记入'+(active?'明天':'今天')+'的清单');
  const nodes=Array.from(tasks.querySelectorAll('.name')).filter(b=>b.textContent===title);
  nodes.at(-1)?.scrollIntoView({block:'nearest'});
};
reset();

// Count one visible load of the hosted portfolio. No demo text or visitor ID.
if (location.origin === 'https://zhangjinyi-jenny.github.io' &&
    /^\/mimi-checklist\/(index\.html)?$/.test(location.pathname)) {
  const countView = () => {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', countView);
    fetch('https://mimi-checklist-insights.purposefularbor7.chatgpt.site/v1/visit', {
      method: 'POST', body: 'portfolio', credentials: 'omit',
      referrerPolicy: 'no-referrer', keepalive: true
    }).catch(() => {});
  };
  document.addEventListener('visibilitychange', countView);
  countView();
}

// A plain image link still works if the browser does not support dialogs.
const reader = byId('guide-reader');
if (reader && typeof reader.showModal === 'function') {
  const pane = reader.querySelector('.guide-scroll');
  const guide = byId('guide-image'), zoom = byId('guide-zoom');
  const note = byId('guide-note'), save = byId('guide-save');
  function setZoom(large) {
    const fraction = pane.scrollTop / (pane.scrollHeight || 1);
    pane.classList.toggle('enlarged', large);
    zoom.textContent = large ? '还原' : '放大';
    zoom.setAttribute('aria-pressed', String(large));
    pane.scrollTop = pane.scrollHeight * fraction;
    pane.scrollLeft = 0;
  }
  zoom.onclick = () => setZoom(!pane.classList.contains('enlarged'));
  byId('guide-close').onclick = () => reader.close();
  reader.addEventListener('click', e => {
    if (e.target === reader) reader.close();
  });
  guide.onload = () => { note.hidden = true; zoom.disabled = false; };
  guide.onerror = () => {
    note.textContent = '图片未能加载，请检查网络。也可以点上方「保存长图」后查看。';
    note.hidden = false;
  };
  document.querySelectorAll('.guide-link').forEach(link => {
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const platform = link.dataset.platform;
      byId('guide-heading').textContent = platform + ' 安装图解';
      guide.alt = platform === 'Mac'
        ? '下载 DMG，在访达中打开，拖入应用程序，推出安装盘，再打开清单跟随引导添加待办。'
        : '下载 ZIP，全部提取后打开 Mimi-Windows 文件夹并双击喵喵清单，输入待办后按回车。';
      save.href = link.href;
      save.download = '喵喵清单-' + platform + '-新手安装图解.png';
      note.textContent = '图解加载中…';
      note.hidden = false;
      zoom.disabled = true;
      guide.src = link.href;
      reader.showModal();
      setZoom(false);
      pane.scrollTop = 0;
    });
  });
}
