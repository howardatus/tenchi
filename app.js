/* 天地を喰らう 個人攻略（試作）。localStorage key／SW 快取前綴都用 tenchi-，不與其他攻略互蓋。 */
const KEY = 'tenchi-personal-guide-v1';
let st = {}; try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
const save = () => localStorage.setItem(KEY, JSON.stringify(st));
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function box(k, label) {
  return `<label class="chk"><input type="checkbox" data-k="${k}" ${st[k] ? 'checked' : ''}><span>${label}</span></label>`;
}
/* ---------- 置頂地圖（做法同 PS3／PS4）：捲到哪章就換哪章的地圖；＋／－／↺ 三段倍率、拖曳平移、雙擊還原、可收合 ---------- */
const sm = { box: $('#smap'), body: $('#sm-body'), tabs: $('#sm-tabs'), title: $('#sm-title'), note: $('#sm-note'), list: [], chId: null };
function showMapTab(i) {
  const k = sm.list[i]; if (!k) return;
  const m = MAPS[k]; sm.body.replaceChildren();
  const img = document.createElement('img'); img.alt = m[0]; img.src = 'maps/' + k + '.png';
  img.onerror = () => {
    const d = document.createElement('div'); d.className = 'sm-fallback'; d.append('本機找不到這張圖（只有私用副本才會顯示）。請開原站頁面：');
    const a = document.createElement('a'); a.href = MAP_PAGE; a.target = '_blank'; a.rel = 'noreferrer'; a.textContent = m[0] + '（レトロRPGの攻略マップ）'; d.append(a);
    sm.body.replaceChildren(d);
  };
  sm.body.append(img); sm.body.scrollTo(0, 0);
  [...sm.tabs.children].forEach((b, j) => b.classList.toggle('on', j === i));
  sm.note.textContent = m[0] + '　圖：レトロRPGの攻略マップ（個人使用，不內含於網頁）';
}
function chapterMaps(c) { const out = []; c.steps.forEach(s => (s[2] || '').split(',').filter(Boolean).forEach(k => { if (!out.includes(k)) out.push(k); })); return out; }
function setMaps(c, force) {
  if (!force && sm.chId === c.id) return; sm.chId = c.id; sm.list = chapterMaps(c); sm.tabs.replaceChildren();
  sm.title.textContent = '地圖：第 ' + c.no + ' 章';
  sm.list.forEach((k, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sm-btn'; b.textContent = MAPS[k][0].split('／')[0]; b.addEventListener('click', () => showMapTab(i)); sm.tabs.append(b); });
  showMapTab(0);
}
$('#sm-toggle').addEventListener('click', e => { const c = sm.box.classList.toggle('collapsed'); e.target.textContent = c ? '展開地圖' : '收合地圖'; fixStack(); });
const ZOOMS = ['150%', '220%', '320%']; let zi = -1;
function applyZoom() {
  const big = zi >= 0; sm.box.classList.toggle('big', big); if (big) sm.box.style.setProperty('--zoomw', ZOOMS[zi]);
  $('#sm-plus').disabled = zi >= ZOOMS.length - 1; $('#sm-minus').disabled = zi < 0; $('#sm-reset').disabled = zi < 0; fixStack();
}
$('#sm-plus').addEventListener('click', () => { if (zi < ZOOMS.length - 1) { zi++; applyZoom(); } });
$('#sm-minus').addEventListener('click', () => { if (zi >= 0) { zi--; applyZoom(); } });
$('#sm-reset').addEventListener('click', () => { zi = -1; applyZoom(); sm.body.scrollTo(0, 0); });
sm.body.addEventListener('dblclick', () => { if (zi >= 0) { zi = -1; applyZoom(); } });
(() => { let d = null; const b = sm.body;
  b.addEventListener('pointerdown', e => { if (!sm.box.classList.contains('big') || e.pointerType === 'touch' || e.button !== 0) return; d = { x: e.clientX, y: e.clientY, l: b.scrollLeft, t: b.scrollTop }; b.setPointerCapture(e.pointerId); b.classList.add('dragging'); e.preventDefault(); });
  b.addEventListener('pointermove', e => { if (d) { b.scrollLeft = d.l - (e.clientX - d.x); b.scrollTop = d.t - (e.clientY - d.y); } });
  const end = () => { d = null; b.classList.remove('dragging'); }; b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
})();
function fixStack() { document.documentElement.style.setProperty('--map-h', sm.box.getBoundingClientRect().height + 'px'); }
if (window.ResizeObserver) new ResizeObserver(fixStack).observe(sm.box);
let io = null;
function observe() {
  if (io) io.disconnect(); if (!window.IntersectionObserver) return;
  io = new IntersectionObserver(es => { const v = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) { const c = CHAPTERS.find(x => x.id === v.target.id); if (c) setMaps(c); } }, { rootMargin: '-35% 0px -55% 0px' });
  document.querySelectorAll('.card[id^=c]').forEach(n => io.observe(n));
}
document.addEventListener('click', e => {
  const b = e.target.closest('.step-map'); if (!b) return; e.preventDefault();
  const c = CHAPTERS.find(x => x.id === b.dataset.ch); setMaps(c, true); const i = sm.list.indexOf(b.dataset.m); showMapTab(i < 0 ? 0 : i);
  sm.box.classList.remove('collapsed'); $('#sm-toggle').textContent = '收合地圖';
});
function render() {
  const q = ($('#q').value || '').trim();
  let h = '';
  for (const c of CHAPTERS) {
    const txt = JSON.stringify(c) + '';
    if (q && !txt.includes(q)) continue;
    const done = c.steps.filter((_, i) => st[`${c.id}-s${i}`]).length;
    h += `<details class="card" id="${c.id}" open><summary><span class="no">第 ${c.no} 章</span> ${esc(c.title)} <em>${done}/${c.steps.length}</em></summary>
      <p class="goal">${esc(c.goal)}</p>
      <div>${c.steps.map((s, i) => box(`${c.id}-s${i}`, `<b>${esc(s[0])}</b>：${esc(s[1])}`) + (s[2] ? `<div class="stepmaps">${s[2].split(',').map(k => `<button type="button" class="sm-btn step-map" data-ch="${c.id}" data-m="${k}">地圖：${esc(MAPS[k][0])}</button>`).join('')}</div>` : '')).join('')}</div>
      <h4>頭目</h4><table>${c.bosses.map((b, i) => `<tr><td>${box(`${c.id}-b${i}`, esc(b[0]))}</td><td>${esc(b[1])}</td><td>${esc(b[2])}</td></tr>`).join('')}</table>
      <h4>道具</h4><table>${c.items.map((b, i) => `<tr><td>${box(`${c.id}-i${i}`, esc(b[0]))}</td><td>${esc(b[1])}</td></tr>`).join('')}</table>
      ${c.tips ? `<h4>小抄</h4><ul class="tips">${c.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      <p class="src">來源：<a href="${SRC[c.src].url}" target="_blank" rel="noreferrer">${esc(SRC[c.src].name)}</a>（本頁為自己改寫的摘要）。地圖來源：<a href="${MAP_PAGE}" target="_blank" rel="noreferrer">レトロRPGの攻略マップ</a>（私用，圖不在 repo）</p></details>`;
  }
  $('#chapters').innerHTML = h || '<p class="goal">沒有符合的章節。</p>';
  $('#roster').innerHTML = ROSTER.map((r, i) => `<tr><td>${box('r' + i, esc(r[0]))}</td><td>${esc(r[1])}</td></tr>`).join('');
  $('#todo').textContent = ROSTER_TODO;
  renderRef(); progress(); observe(); const f = CHAPTERS.find(c => $('#' + c.id)); if (f && !sm.chId) setMaps(f);
}
function renderRef() {
  const q = ($('#q').value || '').trim(), hit = r => !q || r.join(' ').includes(q);
  const tbl = (head, rows) => `<div class="tw"><table class="ref"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${/^[\d,—]+$/.test(c) ? ' class="n"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const sec = (t, head, rows) => { const r = rows.filter(hit); return r.length ? `<details class="card"${q ? ' open' : ''}><summary>${t} <em>${r.length}</em></summary>${tbl(head, r.map(x => x.map(String)))}</details>` : ''; };
  $('#ref').innerHTML = sec('道具', ['英文名', '暫譯', '價格', '效果'], ITEMS) + sec('裝備（武器・防具・頭盔）', ['英文名', '暫譯', '類別', '數值', '價格', '地點'], EQUIP) + sec('戰術（依等級）', ['戰術（原文拼音）', '等級', 'TP', '效果'], TACTICS)
    + `<p class="src">來源：<a href="${REF_SRC.url}" target="_blank" rel="noreferrer">${esc(REF_SRC.name)}</a>。只取數字與事實並自行整理；「—」＝來源沒寫；中文名為暫譯。</p>`;
}
function progress() {
  let t = 0, d = 0;
  for (const c of CHAPTERS) c.steps.forEach((_, i) => { t++; if (st[`${c.id}-s${i}`]) d++; });
  $('#progress-text').textContent = `${d} / ${t}`;
  $('#bar').style.width = (t ? d / t * 100 : 0) + '%';
}
document.addEventListener('change', e => {
  const k = e.target.dataset && e.target.dataset.k; if (!k) return;
  st[k] = e.target.checked; save(); progress();
  const m = k.match(/^(c\d+)-s/); if (m) { const s = document.querySelector(`#${m[1]} summary em`); const c = CHAPTERS.find(x => x.id === m[1]); s.textContent = `${c.steps.filter((_, i) => st[`${c.id}-s${i}`]).length}/${c.steps.length}`; }
});
$('#q').addEventListener('input', render);
$('#export').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'tenchi-personal-guide', version: 1, data: st })], { type: 'application/json' }));
  a.download = 'tenchi-進度.json'; a.click();
};
$('#import').onchange = async e => {
  try { const j = JSON.parse(await e.target.files[0].text()); if (j.app !== 'tenchi-personal-guide') throw 0; st = j.data; save(); render(); } catch (x) { alert('這不是天地を喰らう攻略的進度檔。'); }
};
applyZoom(); render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
