'use strict';
const $ = id => document.getElementById(id);
const width = 1080, height = 1530;
const themes = {
  light: { font: 'PaperKai', size: 45, leading: 72, gap: 35, margin: 108, top: 118, bottom: 124, paper: [252,251,248], ink: '#2b2925' },
  dark: { font: 'PaperSong', size: 46, leading: 77, gap: 12, margin: 113, top: 122, bottom: 122, paper: [34,34,33], ink: '#e8e5dd' }
};
const sample = `从旧书店出来，雨已经停了。巷口修伞的人还没收摊，把一把把撑开的伞倒过来，搁在矮墙上晾。路过的人都放慢了脚步，好像那里种着一排说不出名字的花。
我买的书很薄，夹在外套里，走起来碰到肋骨。等红灯的时候翻开，有人在一处页角写了一个小小的「是」。铅笔很轻，迎着天光才看得真切。
那一页写的也寻常：夏天的夜里，母亲总要留半扇窗。我想，写下这个字的人，多半也有一扇记了很久的窗。
绿灯亮了。我把书合上，跟着人群走过马路。回家的路上，晚风从桥那头慢慢吹过来，带着一点潮湿的、刚刚洗过的树叶气味。
到家我把书搁上窗台，去厨房烧水。水还没开，楼下传来几声自行车铃。我推开窗看了一眼，一个穿蓝色雨衣的小孩正学着骑车，他的父亲跟在后面，手早就松开了。
后来那本书在窗边放了好些日子。每次经过，我总想起那个铅笔写的字，和那天下午桥上的风。`;
let state = { text: '', author: '', theme: 'light' };
try {
  const draft = JSON.parse(localStorage.getItem('zhijian-draft') || '{}');
  for (const key of ['text','author']) if (typeof draft[key] === 'string') state[key] = draft[key];
  if (draft.theme === 'dark') state.theme = 'dark';
} catch {}
function persist() { try { localStorage.setItem('zhijian-draft', JSON.stringify(state)); } catch {} }
const glyphs = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh', { granularity:'grapheme' }) : null;
const split = text => glyphs ? Array.from(glyphs.segment(text), item => item.segment) : Array.from(text);
const opening = /[（《〈「『【〔“‘(\[]$/u;
const closing = /^[，。、；：！？）》〉」』】〕”’％…,.!?;:%)\]]/u;
const measure = document.createElement('canvas').getContext('2d');
const face = (t, size = t.size) => size + 'px ' + t.font + ', "Songti SC", "Noto Serif CJK SC", serif';
function wrap(text, available, indent) {
  const chars = split(text), lines = [];
  let start = 0;
  while (start < chars.length) {
    const inset = start === 0 ? indent : 0, room = available - inset;
    let end = start;
    let line = '';
    while (end < chars.length && measure.measureText(line + chars[end]).width <= room) line += chars[end++];
    if (end === start) end++;
    if (end < chars.length) {
      if (/^[A-Za-z0-9]$/.test(chars[end])) {
        let word = end;
        while (word > start && /^[A-Za-z0-9]$/.test(chars[word - 1])) word--;
        if (word > start) end = word;
      }
      while (end > start + 1 && (opening.test(chars[end - 1]) || closing.test(chars[end]))) end--;
    }
    lines.push({ text: chars.slice(start,end).join(''), inset, last: end === chars.length });
    start = end;
  }
  return lines;
}
function paginate(text, author, t) {
  measure.font = face(t);
  const paragraphs = text.trim().split(/\r\n|[\n\r\u2028\u2029]/u).map(p => p.trim()).filter(Boolean);
  const pages = [[]];
  const limit = height - t.bottom;
  let page = pages[0], y = t.top + t.size;
  function next() { page = []; pages.push(page); y = t.top + t.size; }
  for (const p of paragraphs) {
    const lines = wrap(p, width - 2*t.margin, t.size * 2);
    for (let i = 0; i < lines.length; i++) {
      const needsTwoLines = (i === 0 && lines.length > 1) || lines.length - i === 2;
      if (y > limit || (page.length && needsTwoLines && y + t.leading > limit)) next();
      page.push({ ...lines[i], y });
      y += t.leading;
    }
    y += t.gap;
  }
  if (author.trim()) {
    const size = Math.round(t.size * .86);
    measure.font = face(t,size);
    const signed = wrap('— ' + author.trim() + ' —', width - 2*t.margin, 0);
    const signatureHeight = (signed.length-1)*size*1.5;
    if (page.length && page.at(-1).y + 1.6*t.leading + signatureHeight > limit) {
      const tail = page.splice(-Math.min(2,page.length));
      if (page.length) next();
      tail.forEach((item,i) => page.push({ ...item, y: t.top+t.size+i*t.leading }));
    }
    const base = Math.min(limit-signatureHeight, (page.at(-1)?.y ?? t.top) + t.leading*2.2);
    signed.forEach((line,i) => page.push({ ...line, signed:true, y:base+i*size*1.5 }));
  }
  return pages;
}
function paperTile(rgb) {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 32;
  const ctx = tile.getContext('2d');
  const pixels = ctx.createImageData(tile.width,tile.height);
  let seed = 17;
  for (let i=0; i<pixels.data.length; i+=4) {
    seed = (Math.imul(seed,1664525)+1013904223)>>>0;
    const tone = (seed>>>30)-1;
    for(let k=0;k<3;k++) pixels.data[i+k]=rgb[k]+tone;
    pixels.data[i+3]=255;
  }
  ctx.putImageData(pixels,0,0);
  return tile;
}
const textures = Object.fromEntries(Object.entries(themes).map(([k,t])=>[k,paperTile(t.paper)]));
async function makeImage(canvas, lines, theme) {
  const t = themes[theme], ctx = canvas.getContext('2d');
  ctx.fillStyle = ctx.createPattern(textures[theme],'repeat');
  ctx.fillRect(0,0,width,height);
  ctx.fillStyle = t.ink; ctx.textBaseline = 'alphabetic';
  for (const line of lines) {
    ctx.font = face(t,line.signed ? Math.round(t.size*.86) : t.size);
    ctx.textAlign = line.signed ? 'center' : 'left';
    ctx.fillText(line.text, line.signed ? width/2 : t.margin+line.inset, line.y);
  }
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob ? resolve(blob) : reject(new Error('PNG')),'image/png'));
}
let generation = 0, pages = [], files = [], current = 0, originalURL = '', archiveName = '', sharing = false;
function display(index) {
  if (!files[index]) return;
  current = index;
  if (originalURL) URL.revokeObjectURL(originalURL);
  originalURL = URL.createObjectURL(files[index]);
  $('pageImage').src = originalURL; $('pageImage').hidden = false;
  $('pageImage').alt = pages[index].map(l => l.text).join('');
  $('loading').hidden = true;
  $('counter').textContent = String(index+1).padStart(2,'0') + '  /  ' + String(pages.length).padStart(2,'0');
  $('prev').disabled = index===0; $('next').disabled = !files[index+1];
  if ($('saver').open) updateOriginal();
}
async function render() {
  const token = ++generation, theme = state.theme, t = themes[theme];
  const text = state.text.trim() || sample;
  const author = state.text.trim() ? state.author : '';
  files = []; pages = []; current = 0;
  $('save').disabled = $('prev').disabled = $('next').disabled = true;
  $('counter').textContent = '…'; $('pageImage').hidden = true; $('loading').hidden = false;
  $('loading').textContent='正在排版…'; $('sheet').setAttribute('aria-busy','true');
  $('status').textContent=''; $('save').querySelector('span').textContent='保存图片';
  document.body.classList.toggle('night',theme === 'dark');
  document.querySelector('meta[name=theme-color]').content = theme==='dark' ? '#1b1b1a' : '#efede8';
  for (const k of Object.keys(themes)) $(k).setAttribute('aria-pressed',String(k===theme));
  const canvas = document.createElement('canvas');
  try {
    let fontFailed = false;
    try { await document.fonts.load(face(t),'书页'); } catch { fontFailed = true; }
    if (token !== generation) return;
    pages = paginate(text,author,t);
    const ordered = pages;
    canvas.width = width; canvas.height = height;
    archiveName = theme==='light' ? '白纸' : '夜读';
    for(let i=0;i<ordered.length;i++) {
      if (token !== generation) return;
      const blob = await makeImage(canvas,ordered[i],theme);
      if (token !== generation) return;
      files.push(new File([blob],archiveName+'-'+String(i+1).padStart(3,'0')+'.png',{type:'image/png'}));
      if(i===0) display(0);
      $('next').disabled=!files[current+1];
    }
    $('sheet').setAttribute('aria-busy','false'); $('save').disabled = false;
    $('save').querySelector('span').textContent=files.length>1 ? '保存 '+files.length+' 张' : '保存图片';
    if(fontFailed) $('status').textContent='已使用设备字体排版。';
  } catch {
    if(token===generation) {
      $('loading').hidden=false; $('loading').textContent='暂时无法生成图片，请重新预览。';
      $('sheet').setAttribute('aria-busy','false');
    }
  } finally { canvas.width=canvas.height=1; }
}
for(const key of Object.keys(themes)) $(key).onclick=()=>{ if(state.theme!==key&&!sharing){ state.theme=key; persist(); render(); } };
$('prev').onclick=()=>display(current-1); $('next').onclick=()=>display(current+1);
let touch;
$('sheet').addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null;},{passive:true});
$('sheet').addEventListener('touchend',e=>{
  if(!touch) return;
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4) display(current+(dx<0?1:-1));
  touch=null;
},{passive:true});
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')) return;
  if(e.key==='ArrowRight') display(current+1);
  if(e.key==='ArrowLeft') display(current-1);
});
function edit() {
  $('bodyText').value=state.text; $('author').value=state.author;
  $('bodyText').setCustomValidity(''); $('editor').showModal(); $('bodyText').focus();
}
$('edit').onclick=edit;
$('bodyText').oninput=()=>$('bodyText').setCustomValidity('');
$('editorForm').onsubmit=e=>{
  e.preventDefault();
  if(!$('bodyText').value.trim()) { $('bodyText').setCustomValidity('请贴入正文'); $('bodyText').reportValidity(); return; }
  state.text=$('bodyText').value; state.author=$('author').value.trim(); persist();
  $('edit').querySelector('span').textContent='编辑文字'; $('editor').close(); render();
};
document.querySelectorAll('dialog .close').forEach(button=>button.onclick=()=>button.closest('dialog').close());
function updateOriginal() {
  $('original').src=originalURL; $('download').href=originalURL; $('download').download=files[current].name;
  $('saveCount').textContent=(current+1)+' / '+pages.length;
  $('backPage').disabled=current===0; $('forwardPage').disabled=current===files.length-1;
}
$('backPage').onclick=()=>display(current-1); $('forwardPage').onclick=()=>display(current+1);
$('save').onclick=async()=>{
  if(!files.length||sharing) return;
  sharing=true;
  try {
    if(navigator.canShare?.({files})) { await navigator.share({files}); return; }
  } catch(error) { if(error.name==='AbortError') return; }
  finally { sharing=false; }
  $('saver').showModal(); updateOriginal();
};
if(state.text.trim()) $('edit').querySelector('span').textContent='编辑文字';
render();
