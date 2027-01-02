{
// =====================================================================
//  頻道設定：影片檔放在這個網頁旁邊的 videos 資料夾裡
//  file  = 影片檔的路徑，例如 "videos/feilong-01.mp4"（建議 mp4）
//  title = 節目名稱
//  start / end（可省略）= 只播這一段，單位秒；沒填 end 就播到影片結尾，長度會自動讀取
//  ads（可省略）= 這一台節目前先播的廣告，照順序播完才進節目；找不到檔案會自動跳過
//  fill（可省略）= true 時，寬螢幕影片會放大填滿螢幕，不留上下黑邊（左右會切掉一點，上下和字幕不會切到）
//  adSnow（可省略）= true 時，廣告和節目之間也跑雪花；沒填就直接切進節目
//  logo（可省略，寫在單支影片裡）= 播這支影片時右上角的電視台浮水印（透明背景 PNG）；影片自帶 logo 的就不用填
//  audio（可省略，寫在單支影片裡）= 聲音改用另一個檔（影片檔或音檔都可以），原本影片的聲音會關掉；audioStart = 那個檔從第幾秒開始
//  cut（可省略，寫在單支影片裡）= true 時直接接在前一支後面，中間不跑雪花
//  cover（可省略，寫在單支影片裡）= 用旁邊的畫面把影片原本的 logo 補掉，再把 logo 疊上去；數字是離螢幕上邊、右邊多遠和多大（%），
//    right 負的 = 超出螢幕右邊；logoX、logoY（可省略）= 新 logo 的中心離右邊、上邊多遠，不寫就在補丁正中間
//  logoSize（可省略，寫在單支影片裡）= logo 放大幾倍，例如 2
//  powerOff（可省略，寫在頻道裡）= true 時這一台播完就自動關機，不停在彩條
//  restart（可省略，寫在頻道裡，要配 powerOff）= 關機後隔幾秒自己再開機，接著播下一台；只在自動輪播時有用，手動時播完停在彩條
//  before（可省略，寫在頻道裡）= 自動輪播進到這一台時，先在螢幕上打出的字卡（內容在 CARDS）；手動轉台不會出現，節目表可以單獨點來看
//  logoLeft（可省略，寫在頻道裡）= true 時這一台的浮水印放左上角
// =====================================================================
// 字卡：pages 裡一組是一頁，一行一行淡入；想多停一下就把 CARD_HOLD 加大
const CARDS = {
  open: { title: "開場字卡", pages: [["開場的第一行字", "開場的第二行字"]] },
  close: { title: "尾聲字卡", pages: [["尾聲的第一行字", "尾聲的第二行字"]] },
};
const CARD_LINE = 1.1, CARD_HOLD = 3.4, CARD_OUT = 0.9;   // 每行隔幾秒出現、整頁出齊後停幾秒、淡出幾秒
const CHANNELS = [
  { no: 6, name: "民視戲劇台", before: CARDS.open,
    ads: [
      { file: "videos/ad-06.mp4", title: "廣告" },
    ],
    videos: [
      // 依首播時間排序
      { file: "videos/feilong-01.mp4", title: "飛龍在天 第 1 集（前 13 秒）", start: 0, end: 13 },
      { file: "videos/shuilinglong-01.mp4", title: "藍色水玲瓏（前 13 秒）", start: 0, end: 13 },
      // { file: "videos/feilong-02.mp4", title: "飛龍在天 第 2 集" },
  ]},
  { no: 8, name: "台視", fill: true, adSnow: true,
    ads: [
      { file: "videos/ad-08.mp4", title: "御茶園" },
    ],
    videos: [
      { file: "videos/wangzi-01.mp4", title: "王子變青蛙", logo: "videos/logo-08.png" },   // 整支播完
  ]},
  { no: 10, name: "中視", fill: true, adSnow: true,
    ads: [
      { file: "videos/ad-10.mp4", title: "QOO", logo: "videos/logo-10.png" },
    ],
    videos: [
      { file: "videos/zongyi-01.mp4", title: "綜藝大哥大（前 13 秒）", start: 0, end: 13, logo: "videos/logo-10.png" },
      { file: "videos/wocai-01.mp4", title: "我猜我猜我猜猜猜" },   // 整支播完；影片自帶 logo，不加浮水印
  ]},
  { no: 11, name: "霹靂衛星電視台", fill: true, adSnow: true, logoLeft: true, videos: [
      { file: "videos/pili-01.mp4", title: "霹靂布袋戲 霹靂劍蹤（前 13 秒）", start: 0, end: 13, logo: "videos/logo-11.png" },
  ]},
  { no: 12, name: "華視", fill: true, adSnow: true, videos: [
      { file: "videos/xinwen-01.mp4", title: "華視新聞" },   // 整支播完；不加浮水印
      { file: "videos/duola-01.mp4", title: "哆啦A夢" },   // 整支播完
  ]},
  { no: 23, name: "迪士尼頻道", fill: true, adSnow: true, videos: [   // 都整支播完；不加浮水印
      { file: "videos/mala-01.mp4", title: "麻辣女孩" },
      { file: "videos/feige-01.mp4", title: "飛哥與小佛" },
  ]},
  { no: 24, name: "卡通頻道", fill: true, adSnow: true, videos: [   // 都整支播完；探險活寶不加浮水印
      { file: "videos/wanou-01.mp4", title: "玩偶遊戲", logo: "videos/logo-24.png" },
      { file: "videos/feitian-01.mp4", title: "飛天小女警", logo: "videos/logo-24.png" },
      { file: "videos/danxiaogou-01.mp4", title: "膽小狗英雄", logo: "videos/logo-24.png" },
      { file: "videos/milu-01.mp4", title: "魔法咪路咪路", logo: "videos/logo-24.png" },
      { file: "videos/tanxian-01.mp4", title: "探險活寶" },
  ]},
  { no: 25, name: "東森幼幼台", fill: true, adSnow: true,
    ads: [
      { file: "videos/ad-25.mp4", title: "進場廣告" },
    ],
    videos: [
      { file: "videos/doremi-01.mp4", title: "小魔女DoReMi" },   // 整支播完
      { file: "videos/shenqi-01.mp4", title: "神奇寶貝", logo: "videos/logo-25.png" },   // 整支播完
      { file: "videos/hamu-01.mp4", title: "哈姆太郎（前 23 秒）", start: 0, end: 23, audio: "videos/hamu-01-audio.mp4", logo: "videos/logo-25.png" },   // 畫面用第一個檔，聲音用第二個檔
      { file: "videos/haimian-01.mp4", title: "海綿寶寶" },   // 整支播完
  ]},
  { no: 26, name: "緯來綜合台", fill: true, adSnow: true, videos: [
      { file: "videos/dianwan-01.mp4", title: "電玩快打（前 15 秒）", start: 0, end: 15 },
  ]},
  { no: 28, name: "八大綜合台", fill: true, adSnow: true,   // 都整支播完；浮水印只加在 Ian 指定的節目
    ads: [
      { file: "videos/ad-28.mp4", title: "廣告" },
    ],
    videos: [
      { file: "videos/yule-01.mp4", title: "娛樂百分百" },
      { file: "videos/xianshi-01.mp4", title: "麻辣鮮師" },
      { file: "videos/zhongji-01.mp4", title: "終極一班", logo: "videos/logo-28.png" },
  ]},
  { no: 29, name: "三立台灣台", fill: true, adSnow: true,
    ads: [
      { file: "videos/ad-29.mp4", title: "廣告" },
    ],
    videos: [
      { file: "videos/xishuo-01.mp4", title: "戲說台灣" },
  ]},
  { no: 31, name: "衛視中文台", fill: true, adSnow: true,
    ads: [
      { file: "videos/ad-31.mp4", title: "廣告" },
    ],
    videos: [
      { file: "videos/wulong-01.mp4", title: "烏龍派出所", logo: "videos/logo-31.png", logoSize: 1.4 },
  ]},
  { no: 32, name: "東森綜合台", fill: true, adSnow: true, videos: [
      { file: "videos/yijia-01.mp4", title: "我們這一家", logo: "videos/logo-32.png" },   // 整支播完
  ]},
  { no: 36, name: "中天綜合台", fill: true, adSnow: true,
    videos: [
      { file: "videos/kangxi-01.mp4", title: "康熙來了" },
  ]},
  { no: 45, name: "第 45 台", fill: true, adSnow: true, powerOff: true, restart: 4,
    videos: [
      { file: "videos/chaoji-01.mp4", title: "超級變變變" },
  ]},
  { no: 41, name: "第 41 台", fill: true, adSnow: true, powerOff: true, before: CARDS.close,   // 故意排在 CH 45 後面：播完 45 台再跳回 41 台，只播廣告，播完自動關機
    videos: [
      { file: "videos/ad-41.mp4", title: "廣告" },
  ]},
];
// 開機時先轉到哪一台（自動輪播時就從這一台開始）
const START_CH = 6;
// true ：自動輪播，一台播完自動轉到下一台（照上面排列的順序，不是照頻道數字），最後一台播完停在彩條（有 powerOff 就關機）
// false：手動轉台，每一台播完停在彩條等人轉台。播放中可以按 MENU 切換
const AUTO_PLAY = true;
// false：切到這一台才從第一支影片的開頭播，全部播完停在彩條，不會循環
// true ：照開播時間 24 小時輪播，誰打開都看到同一個畫面
const LIVE_SCHEDULE = false;
// 開播時間：所有頻道從這一刻開始算起（2027/1/1 00:00 台北時間）
const EPOCH = Date.UTC(2026, 11, 31, 16, 0, 0);
const SNOW_MS = 750;         // 轉台時雪花多久（毫秒）
const POWER_SNOW_MS = 1200;  // 開機時雪花多久（毫秒）
// =====================================================================

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad = n => String(n).padStart(2, "0");
const clock = s => { s = Math.floor(s); const h = Math.floor(s/3600), m = Math.floor(s%3600/60); return (h ? h + ":" + pad(m) : m) + ":" + pad(s%60); };
const len = v => v.end != null ? v.end - (v.start || 0) : (v.dur || 0);
const vid = $("vid");
const FIRST = Math.max(0, CHANNELS.findIndex(c => c.no === START_CH));
let auto = AUTO_PLAY, cur = FIRST, on = false, volume = 70, muted = false, tuneId = 0, snowTimer = 0;
const dub = new Audio(); dub.preload = "auto";   // 另外的聲音檔
let dubVideo = null;

// ---- 先讀出每支影片的長度 ----
function probe(v) {
  return new Promise(res => {
    if (v.end != null && v.checked) return res();
    const t = document.createElement("video");
    t.preload = "metadata"; t.muted = true;
    t.onloadedmetadata = () => { v.checked = true; v.missing = false; if (v.end == null) v.dur = Math.max(0, t.duration - (v.start || 0)); t.removeAttribute("src"); res(); };
    t.onerror = () => { v.checked = true; v.missing = true; res(); };
    t.src = v.file;
  });
}
function probeAll() {
  const all = CHANNELS.flatMap(ch => [...(ch.ads || []), ...ch.videos]);
  return Promise.all([...all.map(probe), ...all.filter(v => v.audio).map(probeAudio)]);
}

// ---- 24 小時排程：(現在 - 開播時間) 對總長取餘數，找出此刻播哪一部、從第幾秒 ----
// 這一台要播的順序：先廣告，再節目
function playable(ch) {
  (ch.ads || []).forEach(v => { v.isAd = true; });
  return [...(ch.ads || []), ...ch.videos].filter(v => !v.missing && (len(v) > 0 || !v.checked));   // 長度還沒讀完的也先算進去
}
function nowPlaying(ch) {
  const list = playable(ch);
  if (!list.length) return null;
  const total = list.reduce((a, v) => a + len(v), 0);
  let t = ((Date.now() - EPOCH) / 1000) % total;
  if (t < 0) t += total;
  for (const v of list) {
    if (t < len(v)) return { video: v, offset: t, left: len(v) - t, count: list.length };
    t -= len(v);
  }
  return { video: list[0], offset: 0, left: len(list[0]), count: list.length };
}

// 這一台現在要播哪一支、從第幾秒
function current(ch) {
  if (LIVE_SCHEDULE) return nowPlaying(ch);
  const list = playable(ch);
  if (!list.length || ch.done) return null;
  const i = Math.min(ch.idx || 0, list.length - 1);
  return { video: list[i], offset: 0, left: len(list[i]), count: list.length, index: i };
}

// ---- 雪花雜訊 + 沙沙聲 ----
const cv = $("snow"), cx = cv.getContext("2d");
cv.width = 320; cv.height = 240;
let snowRun = false, audio = null;
function drawSnow() {
  if (!snowRun) return;
  const img = cx.createImageData(cv.width, cv.height), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const x = Math.random() * 255 | 0; d[i] = d[i+1] = d[i+2] = x; d[i+3] = 255; }
  cx.putImageData(img, 0, 0);
  requestAnimationFrame(drawSnow);
}
function hiss(ms) {
  if (muted || !on) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const n = audio.sampleRate * ms / 1000, buf = audio.createBuffer(1, n, audio.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    const src = audio.createBufferSource(), g = audio.createGain();
    g.gain.value = 0.08 * volume / 100;
    src.buffer = buf; src.connect(g).connect(audio.destination); src.start();
  } catch (e) {}
}
function snow(onOff, ms) {
  clearTimeout(snowTimer);
  const was = snowRun;
  snowRun = onOff; cv.classList.toggle("on", onOff);
  if (onOff) { if (!was) drawSnow(); if (ms) hiss(ms); }
}

// ---- 開關機音效（用程式即時合成，不用另外放音效檔）----
// 想換成自己的音效檔：把路徑填進來，例如 { on: "sounds/power-on.mp3", off: "sounds/power-off.mp3" }；留空就用合成音效
const SFX_FILES = { on: "", off: "" };
function ctx() {
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  if (audio.state === "suspended") audio.resume();
  return audio;
}
function noiseBuf(a, sec) {
  const b = a.createBuffer(1, Math.ceil(a.sampleRate * sec), a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
function sfx(kind) {
  const v = volume / 100;
  if (!v) return;
  if (SFX_FILES[kind]) {
    const el = new Audio(SFX_FILES[kind]); el.volume = v;
    el.play().catch(() => synth(kind, v));
    return;
  }
  synth(kind, v);
}
function synth(kind, v) {
  try {
    const a = ctx(), t = a.currentTime + .01, out = a.createGain();
    out.gain.value = v; out.connect(a.destination);
    // 按下開關的「喀」
    const ck = a.createBufferSource(), ckf = a.createBiquadFilter(), ckg = a.createGain();
    ck.buffer = noiseBuf(a, .04); ckf.type = "highpass"; ckf.frequency.value = 1800;
    ckg.gain.setValueAtTime(.5, t); ckg.gain.exponentialRampToValueAtTime(.001, t + .035);
    ck.connect(ckf).connect(ckg).connect(out); ck.start(t);
    if (kind === "on") {
      // 消磁線圈的「嗡——」
      [55, 110, 165].forEach((f, i) => {
        const o = a.createOscillator(), g = a.createGain(), lp = a.createBiquadFilter();
        o.type = "sawtooth"; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.value = 500;
        g.gain.setValueAtTime(0, t + .04); g.gain.linearRampToValueAtTime(.2 / (i + 1), t + .09);
        g.gain.exponentialRampToValueAtTime(.001, t + 1.3);
        o.connect(lp).connect(g).connect(out); o.start(t + .04); o.stop(t + 1.4);
      });
      // 高壓啟動時細小的「劈啪」
      const cr = a.createBufferSource(), crf = a.createBiquadFilter(), crg = a.createGain();
      cr.buffer = noiseBuf(a, .6); crf.type = "bandpass"; crf.frequency.value = 3000; crf.Q.value = .7;
      crg.gain.setValueAtTime(.0001, t + .1); crg.gain.exponentialRampToValueAtTime(.12, t + .15);
      crg.gain.exponentialRampToValueAtTime(.001, t + .6);
      cr.connect(crf).connect(crg).connect(out); cr.start(t + .1);
      // 映像管特有的高頻「吱——」（15.7 kHz，年紀越大越聽不到）
      const wh = a.createOscillator(), whg = a.createGain(); wh.frequency.value = 15734;
      whg.gain.setValueAtTime(0, t + .2); whg.gain.linearRampToValueAtTime(.015, t + .5);
      whg.gain.linearRampToValueAtTime(0, t + 2);
      wh.connect(whg).connect(out); wh.start(t + .2); wh.stop(t + 2.1);
    } else {
      // 關機時畫面縮成一個亮點的「咻」
      const o = a.createOscillator(), g = a.createGain(); o.type = "sine";
      o.frequency.setValueAtTime(900, t + .02); o.frequency.exponentialRampToValueAtTime(60, t + .35);
      g.gain.setValueAtTime(.25, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .4);
      o.connect(g).connect(out); o.start(t + .02); o.stop(t + .45);
      const n = a.createBufferSource(), nf = a.createBiquadFilter(), ng = a.createGain();
      n.buffer = noiseBuf(a, .45); nf.type = "lowpass";
      nf.frequency.setValueAtTime(4000, t); nf.frequency.exponentialRampToValueAtTime(200, t + .35);
      ng.gain.setValueAtTime(.15, t); ng.gain.exponentialRampToValueAtTime(.001, t + .38);
      n.connect(nf).connect(ng).connect(out); n.start(t);
    }
  } catch (e) {}
}

// ---- 螢幕訊息 ----
function showMsg(html, bars) {
  $("msg").innerHTML = html; $("msg").hidden = !html;
  $("bars").hidden = !bars;
  $("msg").style.background = bars ? "transparent" : "";
}
function osd() {
  const o = $("osd"); o.textContent = "CH " + pad(CHANNELS[cur].no); o.classList.add("on");
  clearTimeout(osd.t); osd.t = setTimeout(() => o.classList.remove("on"), 2500);
}
function volOsd() {
  const v = $("vol"); v.textContent = "音量 " + "█".repeat(Math.round(volume / 10)) + "░".repeat(10 - Math.round(volume / 10));
  v.classList.add("on"); clearTimeout(volOsd.t); volOsd.t = setTimeout(() => v.classList.remove("on"), 1800);
}
function message(text) {   // 跟音量同一個位置的綠字
  const v = $("vol"); v.textContent = text;
  v.classList.add("on"); clearTimeout(volOsd.t); volOsd.t = setTimeout(() => v.classList.remove("on"), 1800);
}

// ---- 字卡：一頁一頁播完再叫 done ----
const pageSecs = p => p.length * CARD_LINE + CARD_HOLD + CARD_OUT;
const cardSecs = c => c ? c.pages.reduce((t, p) => t + pageSecs(p), 0) : 0;
let cardTimer = 0, restartTimer = 0;
function hideCard() { clearTimeout(cardTimer); tune.card = null; $("card").hidden = true; $("card").innerHTML = ""; }
function playCard(c, done, k = 0) {
  const el = $("card"), p = c.pages[k];
  if (!p) { hideCard(); return done(); }
  el.style.setProperty("--out", CARD_OUT + "s"); el.classList.remove("bye"); el.hidden = false;
  el.innerHTML = "<div>" + p.map((t, i) => '<p style="animation-delay:' + (i * CARD_LINE + .2) + 's">' + esc(t) + "</p>").join("") + "</div>";
  cardTimer = setTimeout(() => {
    el.classList.add("bye");
    cardTimer = setTimeout(() => playCard(c, done, k + 1), CARD_OUT * 1000);
  }, (pageSecs(p) - CARD_OUT) * 1000);
}

// ---- 轉台 ----
// 雪花先跑完，影片才從節目表此刻該播的那一秒開始播
// 同一台前後兩支之間要不要跑雪花：節目接節目要；廣告接節目直接切過去（那一台有 adSnow 才跑）
const snowBetween = (ch, a, b) => !!a && !b.isAd && !b.cut && (!a.isAd || !!ch.adSnow);
function tune(withSnow = true) {
  if (!on) return;
  const ch = CHANNELS[cur];
  const card = (tune.flow && !tune.pick || tune.cardPick) && ch.before;
  tune.flow = tune.cardPick = false;
  hideCard();
  if (card) {   // 先雪花，再打字卡，字卡播完才真的轉到這一台
    const id = ++tuneId, ms = tune.power ? POWER_SNOW_MS : SNOW_MS;
    tune.power = tune.next = tune.playing = false; tune.card = card; ch.idx = 0; ch.done = false;
    vid.pause(); showMsg("", false); $("osd").classList.remove("on"); snow(true, ms); renderNow(); renderList();
    setTimeout(() => {
      if (id !== tuneId || !on) return;
      playCard(card, () => { if (id === tuneId && on) tune(); });
      snow(false);
    }, ms);
    return;
  }
  if (!LIVE_SCHEDULE && !tune.next) {   // 切到這一台：從頭開始；在節目表點了節目就從那一支開始
    ch.idx = tune.pick ? Math.max(0, playable(ch).indexOf(tune.pick)) : 0; ch.done = false;
  }
  tune.pick = null;
  const id = ++tuneId, np0 = current(ch);
  const isNext = tune.next, prev = isNext && np0 ? playable(ch)[np0.index - 1] : null;
  const cut = isNext && !!np0 && !snowBetween(ch, prev, np0.video);
  tune.next = false; tune.playing = false;
  if (!cut) osd();   // 有雪花就一起顯示右上角的 CH 字樣
  renderNow(); renderList();
  const snowMs = withSnow && !cut ? (tune.power ? POWER_SNOW_MS : SNOW_MS) : 0;
  tune.power = false;
  if (!cut) snow(true, snowMs);
  vid.pause();
  if (!np0) {
    const miss = ch.videos.filter(v => v.missing).map(v => esc(v.file));
    showMsg(miss.length ? '<div class="card">找不到影片檔<small>' + miss.join("<br>") + '<br>請確認檔案放在 videos 資料夾、檔名和設定一致</small></div>' : "", !!miss.length);
    if (miss.length) snow(false);
    if (auto && nextChannel() >= 0) setTimeout(() => { if (id === tuneId && on) goNextChannel(); }, 2000);   // 自動輪播不要卡在沒節目的台
    return;
  }
  showMsg("", false);
  // 雪花期間先把影片檔載入，但不播
  if (vid.dataset.file !== np0.video.file) { vid.dataset.file = np0.video.file; vid.src = np0.video.file; }
  dubLoad(np0.video);
  // 在按鈕的這一下先取得播放權限，馬上暫停，等雪花結束才真的播
  let started = false;
  applyVolume();
  const unlock = vid.play();
  if (unlock) unlock.then(() => { if (!started) vid.pause(); }).catch(() => {});
  vid.pause();
  setTimeout(() => {
    if (id !== tuneId || !on) return;
    const np = current(ch);
    if (!np) return;
    const go = () => {
      if (id !== tuneId || !on) return;
      started = true; tune.playing = true;
      try { vid.currentTime = (np.video.start || 0) + np.offset; } catch (e) {}
      applyVolume();
      const done = () => { if (id === tuneId && on) snow(false); };
      vid.play().then(done).catch(() => {
        if (id !== tuneId || !on) return;   // 只是因為又轉台了，不是不能播
        muted = true; applyVolume(); $("sound").hidden = false;
        vid.play().then(done).catch(() => {});
      });
    };
    if (vid.dataset.file !== np.video.file) { vid.dataset.file = np.video.file; vid.src = np.video.file; }
    if (vid.readyState >= 1) go(); else vid.addEventListener("loadedmetadata", go, { once: true });
  }, snowMs);
}
function step(d) { if (!on) return; cur = (cur + d + CHANNELS.length) % CHANNELS.length; tune(); }

// 自動輪播：下一個有節目的頻道（沒有就是 -1，停在最後一台）
function nextChannel() {
  if (LIVE_SCHEDULE) return -1;
  return CHANNELS.findIndex((c, i) => i > cur && playable(c).length > 0);
}
function goNextChannel() { const i = nextChannel(); if (i < 0) return false; cur = i; tune.flow = true; tune(); return true; }
function setAuto(v) {
  auto = v; message(auto ? "自動輪播" : "手動轉台"); renderMode();
  if (auto && on && CHANNELS[cur].done) goNextChannel();   // 已經停在彩條，就接著播下一台
}

// 播到片段的 end 或影片結尾
function finishVideo() {
  if (!tune.playing) return;   // 已經在換下一支了，同一支的結束事件不要再算一次
  const ch = CHANNELS[cur], np = current(ch);
  if (!np) return;
  if (LIVE_SCHEDULE) {
    if (np.count === 1) { vid.currentTime = np.video.start || 0; vid.play().catch(() => {}); } else tune(true);
    return;
  }
  if (np.index + 1 < np.count) { ch.idx = np.index + 1; tune.next = true; tune(true); return; }
  // 這一台播完：自動輪播就轉到下一台；不然停下來，顯示彩條（收播畫面），轉台再回來會從頭播
  ch.done = true;
  const back = ch.restart && auto ? nextChannel() : -1;
  if (ch.powerOff && (!ch.restart || back >= 0)) {
    tune.playing = false; power();
    if (back >= 0) {   // 關機一下子，自己又打開，從下一台接著播
      cur = back; $("powerHint").hidden = true; renderNow(); renderList();
      restartTimer = setTimeout(() => { if (!on) power(); }, ch.restart * 1000);
    }
    return;
  }
  if (auto && goNextChannel()) return;
  tuneId++; tune.playing = false; vid.pause(); snow(false);
  showMsg("", true); renderNow(); renderList();
}
vid.ontimeupdate = () => {
  if (!on) return;
  const np = current(CHANNELS[cur]);
  if (!np || vid.dataset.file !== np.video.file || vid.paused) return;
  dubSync();
  if (np.video.end != null && vid.currentTime >= np.video.end - 0.05) finishVideo();
};
vid.addEventListener("loadedmetadata", () => {
  const wide = vid.videoWidth / vid.videoHeight > 4 / 3;
  vid.style.objectFit = CHANNELS[cur].fill && wide ? "cover" : "contain";
});
vid.onended = () => { if (on) finishVideo(); };
vid.onerror = () => {
  const np = current(CHANNELS[cur]);
  if (np) np.video.missing = true;
  if (np && !LIVE_SCHEDULE && playable(CHANNELS[cur]).length) {   // 這支不能播：接著播下一支，不要整台重來
    if (np.index < playable(CHANNELS[cur]).length) { tune.next = true; tune(false); }
    else { tune.playing = true; CHANNELS[cur].idx = playable(CHANNELS[cur]).length - 1; finishVideo(); }
    return;
  }
  tune(false);
};

// ---- 音量 / 電源 ----
function applyVolume() {
  vid.volume = dub.volume = volume / 100; dub.muted = muted;
  vid.muted = muted || !!dubVideo;   // 有另外的聲音檔時，影片自己的聲音關掉
  if (dubVideo && !vid.paused) dubPlay();
}
// ---- 聲音用另一個檔：跟著影片一起播、一起停 ----
function dubLoad(v) {
  dubVideo = v.audio && !v.audioBad ? v : null;
  if (!dubVideo) { dub.pause(); return; }
  if (dub.dataset.file !== v.audio) { dub.dataset.file = v.audio; dub.src = v.audio; }
}
const dubTime = () => vid.currentTime - (dubVideo.start || 0) + (dubVideo.audioStart || 0);
function dubPlay() {
  if (!dubVideo || !tune.playing || dubTime() >= dub.duration) return;   // 聲音比畫面短：後面就安靜
  if (dub.paused) dub.play().catch(e => { if (e.name === "NotAllowedError" && !muted) { muted = true; $("sound").hidden = false; applyVolume(); } });
}
function dubSync() {   // 聲音和畫面差太多就拉回來
  if (!dubVideo || !tune.playing || dubTime() >= dub.duration) return;
  if (Math.abs(dub.currentTime - dubTime()) > 0.25) dub.currentTime = dubTime();
  dubPlay();
}
vid.addEventListener("playing", dubSync);
vid.addEventListener("pause", () => dub.pause());
vid.addEventListener("waiting", () => dub.pause());
dub.onerror = () => {   // 聲音檔不能播：改用影片自己的聲音
  if (!dubVideo) return;
  dubVideo.audioBad = true; dubVideo = null; applyVolume(); renderList();
};
function probeAudio(v) {
  return new Promise(res => {
    const t = new Audio(); t.preload = "metadata";
    t.onloadedmetadata = () => res(); t.onerror = () => { v.audioBad = true; res(); };
    t.src = v.audio;
  });
}
function vol(d) { if (!on) return; volume = Math.max(0, Math.min(100, volume + d)); if (d > 0 && muted) unmute(); applyVolume(); volOsd(); }
function unmute() { muted = false; $("sound").hidden = true; applyVolume(); try { audio && audio.resume(); } catch (e) {} }
function power() {
  clearTimeout(restartTimer);
  on = !on; $("led").classList.toggle("on", on); $("powerHint").hidden = on;
  const off = $("off");
  if (on) {
    muted = false; $("sound").hidden = true;
    sfx("on");
    off.classList.add("blip", "hide"); setTimeout(() => off.classList.remove("blip"), 250);
    tune.power = true; tune.flow = auto; tune(true);
  } else {
    sfx("off"); hideCard();
    tuneId++; snow(false); vid.pause(); $("sound").hidden = true;
    if (auto) { cur = FIRST; renderNow(); renderList(); }   // 自動輪播：下次開機從第一台開始
    off.classList.remove("hide"); off.classList.add("blip"); setTimeout(() => off.classList.remove("blip"), 300);
  }
}

// ---- 畫面文字 ----
$("logo").onerror = () => { $("logo").dataset.bad = $("logo").getAttribute("src"); $("logo").hidden = true; };   // 找不到圖檔就不顯示
// 寬的和方的 logo 看起來要差不多大：照長寬比調整寬度
let logoSize = 1;
function sizeLogo() { const el = $("logo"); if (el.naturalHeight) el.style.width = 8.8 * logoSize * Math.sqrt(el.naturalWidth / el.naturalHeight) + "%"; }
$("logo").onload = sizeLogo;
// 蓋掉影片原本的 logo：每一格都拿補丁上下左右外緣的畫面往中間補，邊緣淡出
const pa = document.createElement("canvas"), pb = document.createElement("canvas");
function drawCover() {
  const cv = $("cover");
  if (cv.hidden) { drawCover.on = false; return; }
  drawCover.on = true; requestAnimationFrame(drawCover);
  const vw = vid.videoWidth, vh = vid.videoHeight, W = $("screen").clientWidth, H = $("screen").clientHeight;
  if (!vw || !W || vid.readyState < 2) return;
  const k = (vid.style.objectFit === "cover" ? Math.max : Math.min)(W / vw, H / vh);   // 螢幕上的位置換算回影片裡的位置
  const X = x => Math.min(vw - 3, Math.max(0, (x - (W - vw * k) / 2) / k)), Y = y => Math.min(vh - 3, Math.max(0, (y - (H - vh * k) / 2) / k));
  const r = cv.getBoundingClientRect(), s = $("screen").getBoundingClientRect(), q = W / s.width;
  const x0 = X((r.left - s.left) * q - $("screen").clientLeft), x1 = X((r.right - s.left) * q - $("screen").clientLeft);
  const y0 = Y((r.top - s.top) * q - $("screen").clientTop), y1 = Y((r.bottom - s.top) * q - $("screen").clientTop);
  const w = cv.width, h = cv.height, b = Math.max(2, vw * .008), g = cv.getContext("2d");
  const layer = (c, src1, src2, grad) => {   // 一邊拉滿，另一邊用漸層疊上去
    c.width = w; c.height = h; const p = c.getContext("2d");
    p.drawImage(vid, ...src2, 0, 0, w, h);
    const G = p.createLinearGradient(...grad); G.addColorStop(0, "#0000"); G.addColorStop(1, "#000");
    p.globalCompositeOperation = "destination-in"; p.fillStyle = G; p.fillRect(0, 0, w, h);
    p.globalCompositeOperation = "destination-over"; p.drawImage(vid, ...src1, 0, 0, w, h);
  };
  layer(pa, [x0, y0, b, y1 - y0], [x1 - b, y0, b, y1 - y0], [0, 0, w, 0]);   // 左右
  layer(pb, [x0, y0, x1 - x0, b], [x0, y1 - b, x1 - x0, b], [0, 0, 0, h]);   // 上下
  g.globalCompositeOperation = "copy"; g.filter = "blur(3px)"; g.drawImage(pa, -4, -4, w + 8, h + 8);
  g.globalCompositeOperation = "source-over"; g.globalAlpha = .5; g.drawImage(pb, -4, -4, w + 8, h + 8);
  g.globalAlpha = 1; g.filter = "none"; g.globalCompositeOperation = "destination-in";
  for (const e of [[0, 0, w, 0], [0, 0, 0, h]]) {
    const G = g.createLinearGradient(...e);
    G.addColorStop(0, "#0000"); G.addColorStop(.14, "#000"); G.addColorStop(.86, "#000"); G.addColorStop(1, "#0000");
    g.fillStyle = G; g.fillRect(0, 0, w, h);
  }
}
function renderLogo(ch) {
  const el = $("logo"), np = on && !tune.card ? current(ch) : null, src = np && np.video.logo || "";
  if (src && el.getAttribute("src") !== src) el.src = src;
  if (src) { el.classList.toggle("left", !!ch.logoLeft); logoSize = np.video.logoSize || 1; sizeLogo(); }
  el.hidden = !src || el.dataset.bad === src;
  const c = np && np.video.cover, cv = $("cover");
  cv.hidden = !c;
  el.classList.toggle("on-cover", !!c);
  if (c) {
    for (const k of ["top", "right", "width", "height"]) cv.style[k] = c[k] + "%";
    el.style.top = (c.logoY ?? c.top + c.height / 2) + "%"; el.style.right = (c.logoX ?? c.right + c.width / 2) + "%";
    if (!drawCover.on) drawCover();
  } else if (src) el.style.top = el.style.right = "";
}
function renderNow() {
  const ch = CHANNELS[cur];
  renderLogo(ch);
  $("nowCh").textContent = pad(ch.no);
  if (on && tune.card) { $("nowTitle").textContent = tune.card.title; $("nowInfo").textContent = "播完就進 " + ch.name; return; }
  const list = playable(ch);
  if (!list.length) { $("nowTitle").textContent = ch.name; $("nowInfo").textContent = "這一台還沒有節目，在 CHANNELS 加影片檔就會開播。"; return; }
  if (LIVE_SCHEDULE) {
    const np = nowPlaying(ch);
    $("nowTitle").textContent = np.video.title;
    $("nowInfo").textContent = ch.name + "・播到 " + clock(np.offset) + "，還剩 " + clock(np.left);
    return;
  }
  if (ch.done) { $("nowTitle").textContent = list[list.length - 1].title; $("nowInfo").textContent = ch.name + "・播映完畢，轉台再回來會從頭播"; return; }
  const np = current(ch), v = np.video;
  const t = on && vid.dataset.file === v.file ? Math.max(0, vid.currentTime - (v.start || 0)) : 0;
  $("nowTitle").textContent = v.isAd ? (v.title && v.title !== "廣告" ? "廣告時間・" + v.title : "廣告時間") : v.title;
  $("nowInfo").textContent = ch.name + (on ? "・播到 " + clock(t) + "，還剩 " + clock(Math.max(0, len(v) - t)) : "・轉到這一台就會從頭播");
}
// 這一台從轉過來到播完要幾秒（含雪花）
function channelSecs(ch) {
  const list = playable(ch);
  if (!list.length) return 0;
  return list.reduce((t, v, k) => t + len(v) + (k && snowBetween(ch, list[k-1], v) ? SNOW_MS / 1000 : 0), SNOW_MS / 1000) +
    (auto && ch.before ? cardSecs(ch.before) + SNOW_MS / 1000 : 0) + (auto && ch.restart || 0);
}
const human = s => { s = Math.round(s); return s < 60 ? s + " 秒" : Math.floor(s / 60) + " 分" + (s % 60 ? " " + s % 60 + " 秒" : ""); };
function setHtml(el, html) { if (el.shown !== html) { el.shown = html; el.innerHTML = html; } }   // 內容有變才重畫，按鈕才不會按到一半被換掉
function renderMode() {
  const all = CHANNELS.flatMap(ch => [...(ch.ads || []), ...ch.videos]);
  const total = CHANNELS.slice(FIRST).reduce((t, ch) => t + channelSecs(ch), (POWER_SNOW_MS - SNOW_MS) / 1000);
  setHtml($("mode"), "<b>" + (auto ? "自動輪播" : "手動轉台") + "</b>・" +
    (auto ? "一台播完會自動轉到下一台" : "每一台播完會停下來，等你轉台") + "，按 MENU 切換。" +
    (all.every(v => v.checked) ? "全部頻道播完約 <b>" + human(total) + "</b>。" : ""));
}
// 節目表：每一台照播放順序列出廣告和節目，點哪一個就從那一個開始播；正在播的會亮起來，找不到檔案的會劃掉
function renderList() {
  renderMode();
  setHtml($("list"), CHANNELS.map((ch, i) => {
    playable(ch);   // 先標好哪些是廣告
    const np = on && i === cur && !tune.card ? current(ch) : null, secs = channelSecs(ch);
    const before = ch.before ? '<li><button type="button" class="ad' + (on && i === cur && tune.card ? " play" : "") + '" data-k="card">' + esc(ch.before.title) + "・" + human(cardSecs(ch.before)) + "</button></li>" : "";
    const items = before + [...(ch.ads || []), ...ch.videos].map((v, k) => {
      const name = (v.isAd ? (v.title && !v.title.endsWith("廣告") ? v.title + "（廣告）" : v.title || "廣告") : v.title) + (v.end == null && v.dur ? "・" + human(v.dur) : "");
      const cls = [v.isAd ? "ad" : "", v.missing ? "miss" : "", np && np.video === v ? "play" : ""].join(" ").trim();
      return '<li><button type="button" class="' + cls + '" data-k="' + k + '"' + (v.missing ? " disabled" : "") + ">" + (k + 1) + ". " + esc(name) + (v.missing ? "（找不到檔案）" : v.audioBad ? "（找不到聲音檔）" : "") + "</button></li>";
    }).join("");
    return '<div class="row' + (i === cur ? ' cur' : '') + '" data-i="' + i + '"><div class="n">' + pad(ch.no) + '</div><div><div class="t">' +
      esc(ch.name) + '</div><ol class="order">' + items + '</ol></div><div class="tag">' +
      (ch.videos.length ? ch.videos.length + " 部" : "節目待加") + (secs ? "<br>約 " + human(secs) : "") + '</div></div>';
  }).join(""));
}
$("list").addEventListener("click", e => {
  const r = e.target.closest(".row"); if (!r) return;
  const b = e.target.closest("button");
  if (b && b.disabled) return;
  cur = +r.dataset.i;
  if (b) {   // 點了某個節目：直接播它，電視關著就順便開機
    const ch = CHANNELS[cur];
    if (b.dataset.k === "card") tune.cardPick = true;
    else tune.pick = [...(ch.ads || []), ...ch.videos][+b.dataset.k];
    if (on) tune(); else power();
  } else if (on) tune(); else { renderNow(); renderList(); }
});

// ---- 臨時換一支影片檔到現在這一台（不用改程式碼，重新整理就會恢復設定） ----
$("file").onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  const v = { file: URL.createObjectURL(f), title: f.name.replace(/\.[^.]+$/, "") };
  await probe(v);
  CHANNELS[cur].videos = [v]; vid.dataset.file = "";
  if (on) tune(); else { renderNow(); renderList(); }
};

// ---- 操作 ----
$("chUp").onclick = () => step(1);
$("chDown").onclick = () => step(-1);
$("volUp").onclick = () => vol(10);
$("volDown").onclick = () => vol(-10);
$("power").onclick = power;
$("sound").onclick = unmute;
$("menu").onclick = () => setAuto(!auto);
addEventListener("keydown", e => {
  if (e.key === "ArrowUp") { e.preventDefault(); step(1); }
  else if (e.key === "ArrowDown") { e.preventDefault(); step(-1); }
  else if (e.key === "ArrowRight") vol(10);
  else if (e.key === "ArrowLeft") vol(-10);
  else if (e.key === "p" || e.key === "P") power();
  else if ((e.key === "m" || e.key === "M") && !e.ctrlKey && !e.metaKey) setAuto(!auto);
});
setInterval(() => { renderNow(); renderList(); }, 1000);

// 一開始是關機狀態，先讀出影片長度，等使用者按 POWER
probeAll().then(() => { renderNow(); renderList(); });
}
