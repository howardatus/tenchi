/* 天地を喰らう（Capcom，FC 1989）個人攻略：資料檔（試作，只含第 1、2 章）
   版本：以 FC 原版為準（美版 Destiny of an Emperor 為其英譯）。MD／街機／續作不收。
   來源：nesworld.com 的 destiny.txt 流程（作者未標、無授權聲明，只讀事實並改寫成自己的摘要，不複製原文）。
   規則：來源沒寫的標「待補」；名稱對應（英譯拼音↔繁中三國名）有疑問的標「待確認」。 */
const SRC = { nes: { name: 'nesworld：Destiny of an Emperor FAQ（流程 #1–#6）', url: 'https://mail.nesworld.com/faqs/destiny.txt' } };
const CHAPTERS = [
  { id: 'c1', no: 1, title: '討伐黃巾賊', goal: '從樓桑出發，收集情報並在青州洞窟擊敗張角三兄弟，回徐州見陶謙。', src: 'nes',
    steps: [
      ['樓桑', '開場先跟鎮上所有人對話，有村民會給金錢與糧食。', 'world,lousou'],
      ['徐州／青州／大興／鐵門峽', '依序走訪這四處：每處都搜索武器防具，並向所有人打聽黃巾賊的消息。（「大興」原文 Mr. Da Xing，待確認）', 'lousou,seishuu,tetsumon'],
      ['（途中）', '說服韓忠（Han Zhong）加入隊伍。（轉換條件與地點待補）'],
      ['青州洞窟', '進洞擊敗黃巾三首領：張角、張寶、張梁（原文拼音 Zhang Jao／Bao／Liang）。'],
      ['徐州', '回城，到王座之間後方的床邊與臥病的陶謙對話；他會請劉備代理領導並提到董卓在洛陽作亂。', 'lousou']
    ],
    bosses: [['張角・張寶・張梁', '青州洞窟', '黃巾賊三首領；HP、戰術待補']],
    items: [['鎮上武器防具', '各城搜索可得；種類待補'], ['金錢與糧食', '樓桑村民給予']] },
  { id: 'c2', no: 2, title: '討伐董卓與袁術', goal: '取得金鑰匙與寶劍收服呂布，擊敗董卓，再擊敗袁術。', src: 'nes',
    steps: [
      ['氾水關', '搜索氾水洞窟（Fan Shui Cave）取得【金鑰匙】。', 'shisui,ogon'],
      ['虎牢關→洛陽', '通過虎牢關（Hu Lao Guan）到洛陽；在房間內「站在標記上」用金鑰匙，取得【寶劍（Gemsword）】。', 'shisui,rakuyou'],
      ['揚州城（Yang Zhou Castle）', '用寶劍說服呂布加入。呂布若拒絕就反覆提供；4～5 次還不行，就打他的部隊到約剩一半。攻城時別去打呂布與其軍隊。（地名對應待確認）', 'rakuyou'],
      ['揚州洞窟→長安', '穿過洞窟到長安，在城堡擊敗董卓；之後邀劉備入隊，並跟他談袁術。', 'chouan'],
      ['袁／淮南／陳倉', '依序前往；在陳倉取得【介紹信】，之後可用來打聽情報。', 'enjo,chinsou'],
      ['南陽', '擊敗袁術，邀劉備入隊，並向所有人打聽袁紹要為袁術報仇的動向。', 'chinsou,nanyou_e']
    ],
    bosses: [['董卓', '長安城堡', '戰術待補'], ['袁術', '南陽', '戰術待補']],
    items: [['金鑰匙', '氾水洞窟；在洛陽房間標記上使用'], ['寶劍', '洛陽；用來收服呂布'], ['介紹信', '陳倉；之後打聽情報用']] }
];
const ROSTER = [
  ['劉備', '主角（開局）', 'c1'], ['關羽', '開局', 'c1'], ['張飛', '開局', 'c1'],
  ['韓忠', '第 1 章', 'c1'], ['呂布', '第 2 章：用寶劍說服', 'c2']
];
const ROSTER_TODO = '後續章節的武將入隊條件待補（來源 #3–#6：袁紹與劉度、入蜀、救荊州與孫權、曹丕與司馬懿）。';

/* 地圖：只存 id、顯示名與檔名雜湊，圖片不進 repo（私用）。本機跑 tools/fetch_maps.py 下載到 maps/；沒有圖就退回原站連結。
   來源：レトロRPGの攻略マップ（retrorpg-map.net）天地を喰らう頁，日文 FC 版地圖（一張圖常含兩處）。站上沒有轉載授權說明（只有隱私權政策與免責事項），所以不轉載、只私用。 */
const MAP_PAGE = 'https://retrorpg-map.net/tenchi-kurau/';
const MAP_BASE = 'https://retrorpg-map.net/wp-content/uploads/2022/04/';
const MAPS = {
  world: ['世界地圖', '5f0b1442c5753ce1bc904d122bcc14a8'],
  lousou: ['樓桑村／徐州城', 'fabb5ed93eaf59b838a361d4be2fda6f'],
  seishuu: ['青州城／大興山', '8f9455cda795a005947825e2b50f2161'],
  tetsumon: ['鐵門峽／後山小路', '7e73e62da8568c03fb5edc5186426b7b'],
  shisui: ['氾水關／虎牢關', '349a6f8004c0108417947acfa86ccd54'],
  ogon: ['黃金鑰匙的洞窟', '55943971627c33497e6a3d6f2381d4f7'],
  rakuyou: ['洛陽／揚州城', 'be772bee0b72cdc6af8517de7fbe656d'],
  chouan: ['通往長安的洞窟／長安', '24ec1caba2d97918c266d3310b1f3c25'],
  enjo: ['酒場／袁城／淮南城', '5fb5e33bd6b228889f276afb1ec5661d'],
  chinsou: ['陳倉／南陽城', '34a7af67575292cebfc233e49f32fb5a'],
  nanyou_e: ['南陽城東的洞窟', 'a03881f091da0c6e829509cc9b07e574']
};
