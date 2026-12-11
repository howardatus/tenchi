# 天地を喰らう（FC）攻略筆記：試作

純 HTML/JS 單頁個人攻略，不需安裝。以 FC 原版為準（美版 Destiny of an Emperor）。**目前第 1～6 章（全部章節）**，其餘待補。

- 開啟：直接開 `index.html`。勾選存在瀏覽器 localStorage（key `tenchi-personal-guide-v1`），可匯出／匯入進度。
- 離線與加入主畫面（PWA）只在 http(s) 網址有效；改版時換 `sw.js` 的 VERSION（快取前綴 `tenchi-`）。
- 資料在 `data.js`：章節步驟、頭目、道具、武將名冊。來源只有 nesworld 的 destiny.txt（作者未標、無授權聲明），內容是改寫的摘要；沒把握的標「待補／待確認」。
- 地圖：圖片不進 repo。本機執行 `python tools/fetch_maps.py` 會把 retrorpg-map.net 的天地を喰らう地圖下載到 `maps/`（已 .gitignore）；沒有圖時頁面退回原站連結。
