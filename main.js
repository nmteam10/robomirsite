const $ = s => document.querySelector(s);
const icons = {
  battle: '<path d="M18 11l12 5 46 46-9 9L21 25zM57 75l22-22m-8 15 14 14M81 11l-12 5-13 13 9 9 13-13zM34 46 22 58l10 10 12-12M18 53l23 23m-13-12L12 80M47 8v12M12 38l10 3m65-4-9 3"/>',
  race: '<path d="M23 83V13q15-9 33 0t32-1v41q-15 10-32 1t-33 0M7 63h8M2 74h13"/><path fill="currentColor" stroke="none" d="M24 14q7-4 16-3v20q-9-1-16 3zM40 31l16 4v19l-16-4zM56 14l16 4v20l-16-3zM72 38l15-5v19l-15 6z"/>',
  pins: '<path d="M30 75q-11-17-1-36t4-25a7 7 0 1 1 14 0q-6 12 3 26t1 35zM34 28h11m-12 6h14M62 41q7-11 3-22a6 6 0 1 1 12 0q-4 9 4 23l4 9M65 32h11"/><circle cx="72" cy="66" r="17"/><path d="M68 61h1m6-2h1m-4 8h1M10 72Q3 80 31 84l22 1"/>',
  archive: '<rect x="11" y="17" width="78" height="15" rx="4"/><path d="M17 33v39q0 5 5 5h56q5 0 5-5V33M42 43h16M44 53v16l14-8z"/>',
  digest: '<rect x="17" y="22" width="66" height="48" rx="13"/><path d="M50 21V10M40 58h20M10 37v16m80-16v16M30 80h40"/><circle cx="50" cy="8" r="4"/><rect x="31" y="35" width="7" height="12" rx="3"/><rect x="62" y="35" width="7" height="12" rx="3"/>',
  news: '<circle cx="50" cy="45" r="30"/><ellipse cx="50" cy="45" rx="14" ry="30"/><path d="M21 45h58M26 28q24 8 48 0M26 62q24-8 48 0M8 33a43 43 0 0 1 27-28m30 80a43 43 0 0 0 27-28"/>',
  week: '<rect x="15" y="17" width="70" height="62" rx="9"/><path d="M15 34h70M32 9v16M68 9v16M34 56l11 10 21-21"/>',
  month: '<rect x="15" y="17" width="70" height="62" rx="9"/><path d="M15 34h70M32 9v16M68 9v16M30 65v-9m13 9V49m13 16V54m13 11V43" stroke-width="5"/>',
  year: '<path d="M28 12h44q0 45-22 45T28 12zM28 20H12q0 22 21 23m39-23h16q0 22-21 23M50 57v15M32 81h36l-4-9H36zM50 22l4 8 9 1-7 6 2 8-8-4-8 4 2-8-7-6 9-1z"/>'
};
const drawing = key => `<svg class="drawing" style="color:var(--hot)" aria-hidden="true" viewBox="0 0 100 90">${icons[key]}</svg>`;
const arrow = '<svg class="ico" aria-hidden="true"><use href="#arrow"/></svg>';
let selection = shows, current = 0;
const modal = $('dialog');
function render(group){
  selection = shows.filter(s => group === 'Все' || s[2] === group);
  $('#count').textContent = String(selection.length).padStart(2,'0');
  $('#cards').replaceChildren(...selection.map((item,i) => {
    const b = document.createElement('button');
    b.className = 'tile'; b.style.setProperty('--c',item[1]);
    b.setAttribute('aria-haspopup','dialog');
    b.innerHTML = `<small aria-hidden="true">/ 0${shows.indexOf(item)+1}</small>${arrow}${drawing(item[3])}<strong></strong>`;
    b.querySelector('strong').textContent = item[0];
    b.onclick = () => show(i); return b;
  }));
}
function show(i){
  current = (i + selection.length) % selection.length;
  const [title,color,category,key,text] = selection[current];
  $('.detail').style.setProperty('--c',color);
  $('#feature').innerHTML = drawing(key);
  $('#category').textContent = category;
  $('#show-name').textContent = title; $('#story').textContent = text;
  if(!modal.open) modal.showModal(); modal.scrollTop=0;
}
$('.close').onclick = $('.controls a').onclick = () => modal.close();
modal.onclick = e => {if(e.target===modal) modal.close()};
$('.next').onclick = () => show(current+1);
$('.prev').onclick = () => show(current-1);
modal.onkeydown = e => {if(e.key==='ArrowLeft') show(current-1); if(e.key==='ArrowRight') show(current+1)};
const filters = document.querySelectorAll('.filters button');
filters.forEach(b=> b.onclick = () => {
  filters.forEach(f => f.setAttribute('aria-pressed',String(f===b)));
  render(b.textContent);
});
render('Все');
const networks = {
 VK: ['#07f','<path d="M5 10h4c.4 4.5 2.5 8 5 8.7V10h4v5c2-.3 4-3 4.8-5H27c-.7 2.9-2.6 5.1-4.8 6.5 2.3 1 4.5 3.6 5.5 6.5h-4.5c-1.2-2.6-3-4.2-5.2-4.5V23C10.4 23 5.7 17.7 5 10Z"/>'],
 YouTube: ['#f02','<path d="M12 9.5 23 16 12 22.5Z"/>'],
 TikTok: ['#08080b','<path id="note" d="M16 6h4a6 6 0 0 0 6 6v4a10 10 0 0 1-6-2v6a7 7 0 1 1-8-7v4a3 3 0 1 0 4 3Z" fill="#25f4ee" transform="translate(-1 -1)"/><path d="M16 6h4a6 6 0 0 0 6 6v4a10 10 0 0 1-6-2v6a7 7 0 1 1-8-7v4a3 3 0 1 0 4 3Z"/>'],
 Telegram: ['#219ddd','<path d="m5 15 20-8q2-.8 1.5 1.8l-3 15q-.4 2-2.2.9l-7.7-5.6 8-8q.3-.5-.5-.1l-10.7 6.8L5 16.2Q3.5 16 5 15Z"/>'],
 MAX: ['#6357ff','<path fill-rule="evenodd" d="M6 25q1-3 0-7C4 3 25 1 27 15q1 13-13 12c-3-.4-3-2-6-1q-2 1-2-1M11 17c.1 2 .9 3 .6 5 2-1 3 .4 5 .3A6.2 6.2 0 1 0 11 17"/>']
};
for(const [name,url] of Object.entries(socialLinks)){
  const [bg,shape] = networks[name];
  const a = document.createElement('a'); a.className='social-link';
  a.href=url; a.target='_blank'; a.rel='noopener noreferrer';
  a.innerHTML=`<svg aria-hidden="true" class="network" viewBox="0 0 32 32" fill="white"><rect width="32" height="32" rx="9" fill="${bg}"/>${shape}</svg>${name}${arrow}`;
  $('#links').append(a);
}
$('#year').textContent = new Date().getFullYear();
function setTheme(light){
  document.documentElement.classList.toggle('light',light);
  $('#theme use').setAttribute('href',light?'#moon':'#sun');
  $('#theme').setAttribute('aria-label',light?'Тёмная тема':'Светлая тема');
  $('meta[name="theme-color"]').content=light?'#f4f9ff':'#080c14';
}
try {setTheme(localStorage.getItem('robomir-theme')==='light')} catch {}
$('#theme').onclick = () => {
  const light=!document.documentElement.classList.contains('light');
  setTheme(light);
  try {localStorage.setItem('robomir-theme',light?'light':'dark')} catch {}
};
const menu=$('#navigation'), toggle=$('#burger');
function navOpen(open){
  menu.classList.toggle('open',open); toggle.setAttribute('aria-expanded',String(open));
}
toggle.onclick=()=>navOpen(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))navOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.classList.contains('open')){ navOpen(false);toggle.focus() }});
