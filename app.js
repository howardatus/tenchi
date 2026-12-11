/* 天地を喰らう 個人攻略（試作）。localStorage key／SW 快取前綴都用 tenchi-，不與其他攻略互蓋。 */
const KEY = 'tenchi-personal-guide-v1';
let st = {}; try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
const save = () => localStorage.setItem(KEY, JSON.stringify(st));
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function box(k, label) {
  return `<label class="chk"><input type="checkbox" data-k="${k}" ${st[k] ? 'checked' : ''}><span>${label}</span></label>`;
}
function mapHtml(keys) {
  return `<div class="maps">${keys.split(',').map(k => {
    const u = MAP_BASE + encodeURIComponent(k) + '.png', loc = 'maps/' + encodeURIComponent(k) + '.png', n = esc(MAPS[k] || k);
    return `<figure><a href="${loc}" target="_blank"><img loading="lazy" src="${loc}" alt="${n}" data-fb="${u}" data-n="${n}"></a><figcaption>${n}</figcaption></figure>`;
  }).join('')}</div>`;
}
document.addEventListener('error', e => {
  const t = e.target; if (t.tagName !== 'IMG' || !t.dataset.fb) return;
  const f = t.closest('figure'); f.innerHTML = `<a class="mapfb" href="${t.dataset.fb}" target="_blank" rel="noreferrer">${t.dataset.n}<br>（本機沒有圖，開 VGMaps）</a>`;
}, true);
function render() {
  const q = ($('#q').value || '').trim();
  let h = '';
  for (const c of CHAPTERS) {
    const txt = JSON.stringify(c) + '';
    if (q && !txt.includes(q)) continue;
    const done = c.steps.filter((_, i) => st[`${c.id}-s${i}`]).length;
    h += `<details class="card" id="${c.id}" open><summary><span class="no">第 ${c.no} 章</span> ${esc(c.title)} <em>${done}/${c.steps.length}</em></summary>
      <p class="goal">${esc(c.goal)}</p>
      <div>${c.steps.map((s, i) => box(`${c.id}-s${i}`, `<b>${esc(s[0])}</b>：${esc(s[1])}`) + (s[2] ? mapHtml(s[2]) : '')).join('')}</div>
      <h4>頭目</h4><table>${c.bosses.map((b, i) => `<tr><td>${box(`${c.id}-b${i}`, esc(b[0]))}</td><td>${esc(b[1])}</td><td>${esc(b[2])}</td></tr>`).join('')}</table>
      <h4>道具</h4><table>${c.items.map((b, i) => `<tr><td>${box(`${c.id}-i${i}`, esc(b[0]))}</td><td>${esc(b[1])}</td></tr>`).join('')}</table>
      <p class="src">來源：<a href="${SRC[c.src].url}" target="_blank" rel="noreferrer">${esc(SRC[c.src].name)}</a>（本頁為自己改寫的摘要）。地圖來源：<a href="${MAP_INDEX}" target="_blank" rel="noreferrer">VGMaps</a>（私用，圖不在 repo）</p></details>`;
  }
  $('#chapters').innerHTML = h || '<p class="goal">沒有符合的章節。</p>';
  $('#roster').innerHTML = ROSTER.map((r, i) => `<tr><td>${box('r' + i, esc(r[0]))}</td><td>${esc(r[1])}</td></tr>`).join('');
  $('#todo').textContent = ROSTER_TODO;
  progress();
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
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
