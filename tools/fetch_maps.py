#!/usr/bin/env python3
"""私用：把 retrorpg-map.net 的 天地を喰らう 地圖（retrorpg-map.net）下載到 ./maps/（已被 .gitignore，不進 repo）。
用法：在 repo 根目錄 `python tools/fetch_maps.py`。請勿散布下載的圖片。"""
import json, os, re, time, urllib.parse, urllib.request
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(root, 'data.js'), encoding='utf8').read()
base = re.search(r"MAP_BASE = '([^']+)'", src).group(1)
maps = re.findall(r"(\w+): \['[^']*', '([0-9a-f]{32})'\]", src)
os.makedirs(os.path.join(root, 'maps'), exist_ok=True)
for k, h in maps:
    dst = os.path.join(root, 'maps', k + '.png')
    if os.path.exists(dst) and os.path.getsize(dst) > 0: continue
    req = urllib.request.Request(base + h + '.png', headers={'User-Agent': 'Mozilla/5.0 personal-notes'})
    try:
        data = urllib.request.urlopen(req, timeout=30).read()
        open(dst, 'wb').write(data); print('ok', k)
    except Exception as e:
        print('fail', k, e)
    time.sleep(1)
