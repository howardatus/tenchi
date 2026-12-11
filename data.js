/* 天地を喰らう（Capcom，FC 1989）個人攻略：資料檔（試作，只含第 1、2 章）
   版本：以 FC 原版為準（美版 Destiny of an Emperor 為其英譯）。MD／街機／續作不收。
   來源：nesworld.com 的 destiny.txt 流程（作者未標、無授權聲明，只讀事實並改寫成自己的摘要，不複製原文）。
   規則：來源沒寫的標「待補」；名稱對應（英譯拼音↔繁中三國名）有疑問的標「待確認」。 */
const SRC = { nes: { name: 'nesworld：Destiny of an Emperor FAQ（流程 #1–#6）', url: 'https://mail.nesworld.com/faqs/destiny.txt' } };
const CHAPTERS = [
  { id: 'c1', no: 1, title: '討伐黃巾賊', goal: '從樓桑出發，收集情報並在青州洞窟擊敗張角三兄弟，回徐州見陶謙。', src: 'nes',
    steps: [
      ['樓桑', '開場先跟鎮上所有人對話，有村民會給金錢與糧食。', 'LouSang'],
      ['徐州／青州／大興／鐵門峽', '依序走訪這四處：每處都搜索武器防具，並向所有人打聽黃巾賊的消息。（「大興」原文 Mr. Da Xing，待確認）', 'XuZhou,QingZhou,MtDaXing,TieMenXia'],
      ['（途中）', '說服韓忠（Han Zhong）加入隊伍。（轉換條件與地點待補）'],
      ['青州洞窟', '進洞擊敗黃巾三首領：張角、張寶、張梁（原文拼音 Zhang Jao／Bao／Liang）。'],
      ['徐州', '回城，到王座之間後方的床邊與臥病的陶謙對話；他會請劉備代理領導並提到董卓在洛陽作亂。', 'XuZhou']
    ],
    bosses: [['張角・張寶・張梁', '青州洞窟', '黃巾賊三首領；HP、戰術待補']],
    items: [['鎮上武器防具', '各城搜索可得；種類待補'], ['金錢與糧食', '樓桑村民給予']] },
  { id: 'c2', no: 2, title: '討伐董卓與袁術', goal: '取得金鑰匙與寶劍收服呂布，擊敗董卓，再擊敗袁術。', src: 'nes',
    steps: [
      ['氾水關', '搜索氾水洞窟（Fan Shui Cave）取得【金鑰匙】。', 'FanShuiGuan'],
      ['虎牢關→洛陽', '通過虎牢關（Hu Lao Guan）到洛陽；在房間內「站在標記上」用金鑰匙，取得【寶劍（Gemsword）】。', 'HuLaoGuan,LuoYang(Ruined),LuoYang(Rebuilt)'],
      ['揚州城（Yang Zhou Castle）', '用寶劍說服呂布加入。呂布若拒絕就反覆提供；4～5 次還不行，就打他的部隊到約剩一半。攻城時別去打呂布與其軍隊。（地名對應待確認）', 'YangZhou'],
      ['揚州洞窟→長安', '穿過洞窟到長安，在城堡擊敗董卓；之後邀劉備入隊，並跟他談袁術。', 'ChangAn'],
      ['袁／淮南／陳倉', '依序前往；在陳倉取得【介紹信】，之後可用來打聽情報。', 'Yuan,HuaiNan,ChenCang'],
      ['南陽', '擊敗袁術，邀劉備入隊，並向所有人打聽袁紹要為袁術報仇的動向。', 'NanYang']
    ],
    bosses: [['董卓', '長安城堡', '戰術待補'], ['袁術', '南陽', '戰術待補']],
    items: [['金鑰匙', '氾水洞窟；在洛陽房間標記上使用'], ['寶劍', '洛陽；用來收服呂布'], ['介紹信', '陳倉；之後打聽情報用']] }
];
const ROSTER = [
  ['劉備', '主角（開局）', 'c1'], ['關羽', '開局', 'c1'], ['張飛', '開局', 'c1'],
  ['韓忠', '第 1 章', 'c1'], ['呂布', '第 2 章：用寶劍說服', 'c2']
];
const ROSTER_TODO = '後續章節的武將入隊條件待補（來源 #3–#6：袁紹與劉度、入蜀、救荊州與孫權、曹丕與司馬懿）。';

/* 地圖：只存檔名與顯示名，圖片不進 repo（私用）。本機跑 tools/fetch_maps.py 下載到 maps/；沒有圖就退回 VGMaps 連結。
   來源：The Video Game Atlas（VGMaps）NES 頁的 Destiny of an Emperor 地圖，由網站貢獻者抽圖製作；版權屬 Capcom 等原權利人。 */
const MAP_BASE = 'https://www.vgmaps.com/Atlas/NES/DestinyOfAnEmperor-';
const MAP_INDEX = 'https://www.vgmaps.com/Atlas/NES/index.htm';
const MAPS = { LouSang: '樓桑', XuZhou: '徐州', QingZhou: '青州', MtDaXing: '大興山', TieMenXia: '鐵門峽', FanShuiGuan: '氾水關', HuLaoGuan: '虎牢關', 'LuoYang(Ruined)': '洛陽（廢墟）', 'LuoYang(Rebuilt)': '洛陽（重建）', YangZhou: '揚州', ChangAn: '長安', Yuan: '袁', HuaiNan: '淮南', ChenCang: '陳倉', NanYang: '南陽' };
