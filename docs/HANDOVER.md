# 懷舊電視台 交接文件（2026-12-26）

## 這個專案在做什麼
一個 2000 年代初期映像管電視造型的網頁：有轉台、音量、電源鍵，轉台有雪花雜訊和沙沙聲，開關機有音效，螢幕裡播節目。分成兩個版本，程式架構相同、只差影片來源。

| 版本 | 影片來源 | 位置 |
|---|---|---|
| 公開版 | YouTube 嵌入（IFrame Player API） | GitHub repo `ian50413/retro-tv`（public），GitHub Pages：https://ian50413.github.io/retro-tv/ |
| 私人版 | 本機影片檔（`<video>`），放在 `videos/` 資料夾 | 程式碼在 repo 的 `local/`（不含影片檔）；實際播放在 Ian 電腦上的 retro-tv-local 資料夾 |

兩個版本都是單一檔案 `index.html`（CSS、JS 全部寫在裡面，沒有 build step）。

## repo 結構
- `index.html`：公開版（GitHub Pages 首頁）。
- `local/index.html`、`local/README.txt`、`local/videos/PUT-VIDEOS-HERE.txt`：私人版。影片檔（*.mp4 等）被 .gitignore 擋掉，絕對不要提交。
- `tools/make_local.py`：從公開版產生私人版。外觀改在公開版 `index.html`，播放邏輯改在 `tools/local_script.js`，再跑 `python3 tools/make_local.py index.html local/index.html`。
- `tools/sfx.js`：開關機合成音效那段程式（兩版共用，已內嵌在兩個 index.html 裡）。
- `docs/HANDOVER.md`：本文件。

## 設定（在 `<script>` 最上面）
- `CHANNELS`：頻道清單，每台 `{ no, name, videos: [...] }`。
  - 公開版影片：`{ id: "YouTube ID", title, dur }`，或用 `start` / `end`（秒）只播一段。
  - 私人版影片：`{ file: "videos/xxx.mp4", title }`，長度自動讀取，也可加 `start` / `end`。
  - 私人版另有 `ads: [ { file, title } ]`：節目前先播的廣告，照順序播完直接切進節目（中間不跑雪花），找不到檔案自動跳過。節目和節目之間會跑一段雪花（`SNOW_MS`），右上角同時顯示 CH 字樣。
- 目前頻道：CH 02、CH 03 空的（顯示雪花＝無訊號），CH 06 民視戲劇台＝《飛龍在天》第 1 集前 10 秒（公開版 YouTube ID `xGk9xcaVfso`，私人版 `videos/feilong-01.mp4`，廣告 `videos/ad-06.mp4`）；私人版依首播時間播三個節目、各前 13 秒（《台灣奇案》《玫瑰瞳鈴眼》已拿掉）：《飛龍在天》（2000）、《藍色水玲瓏》（2002，`videos/shuilinglong-01.mp4`）、《意難忘》（2004，`videos/yinanwang-01.mp4`，右上角有民視浮水印 `videos/logo-06.png`），廣告在最前面，每個節目之間都有雪花。私人版已拿掉 CH 02、CH 03，另有 CH 08 台視：先播御茶園廣告（`videos/ad-08.mp4`），雪花後接《王子變青蛙》整支影片（`videos/wangzi-01.mp4`，有加台視浮水印 `videos/logo-08.png`）；這一台設了 `adSnow: true`，所以廣告和節目之間也有雪花。這一台設了 `fill: true`，寬螢幕影片會放大填滿螢幕。CH 10 中視設定相同：先播 QOO 廣告（`videos/ad-10.mp4`，有加中視浮水印），雪花後接《綜藝大哥大》前 13 秒（`videos/zongyi-01.mp4`，有加中視浮水印）、《我猜我猜我猜猜猜》整支影片（`videos/wocai-01.mp4`，不加浮水印）；個別影片加 `logo: "videos/logo-10.png"` 就會在右上角顯示中視浮水印（圖檔只放在 Ian 的電腦，不進 repo），影片自帶 logo 的不加，由 Ian 逐支指定。CH 11 霹靂衛星電視台：沒有廣告，直接播《霹靂劍蹤》前 13 秒（`videos/pili-01.mp4`），浮水印 `videos/logo-11.png` 放左上角（`logoLeft: true`）。CH 12 華視：第一檔《華視新聞》整支影片（`videos/xinwen-01.mp4`），雪花後接《哆啦A夢》整支影片（`videos/duola-01.mp4`，右上角有華視浮水印 `videos/logo-12.png`）；《包青天》已拿掉（它用 `cover` 補掉原本的 logo，設定看 git 紀錄）；CH 13 公視、CH 18 國家地理頻道為了控制總長度已拿掉（要加回來看 git 紀錄）；CH 23 迪士尼頻道：《動手玩創意》（`videos/dongshou-01.mp4`）、《麻辣女孩》（`videos/mala-01.mp4`）、《飛哥與小佛》（`videos/feige-01.mp4`），都整支播完，中間有雪花，沒有浮水印；CH 24 卡通頻道（依台灣首播時間）：《玩偶遊戲》（`videos/wanou-01.mp4`）、《飛天小女警》（`videos/feitian-01.mp4`）、《膽小狗英雄》（`videos/danxiaogou-01.mp4`）、《魔法咪路咪路》（`videos/milu-01.mp4`）、《探險活寶》（`videos/tanxian-01.mp4`），都整支播完，右上角有卡通頻道浮水印 `videos/logo-24.png`，《探險活寶》不加；CH 25 東森幼幼台：先播進場廣告整支（`videos/ad-25.mp4`），之後依東森幼幼台開播時間：《小魔女DoReMi》整支（`videos/doremi-01.mp4`）、《神奇寶貝》整支（`videos/shenqi-01.mp4`，有浮水印）、《哈姆太郎》前 23 秒（畫面用 `videos/hamu-01.mp4`、聲音用 `videos/hamu-01-audio.mp4`（`audio` 設定），有浮水印）、《海綿寶寶》整支（`videos/haimian-01.mp4`）；浮水印是右上角的東森幼幼 `videos/logo-25.png`；CH 26 緯來綜合台：《不可思議的世界》（`videos/buke-01.mp4`，右上角有緯來綜合浮水印 `videos/logo-26.png`，用 `logoSize: 2` 放大兩倍）、《電玩快打》前 15 秒（`videos/dianwan-01.mp4`，不加浮水印），《不可思議的世界》整支播完；CH 28 八大綜合台：廣告（`videos/ad-28.mp4`）、《娛樂百分百》（`videos/yule-01.mp4`）、《麻辣鮮師》（`videos/xianshi-01.mp4`）、《惡作劇之吻》（`videos/ezuoju-01.mp4`）、《終極一班》（`videos/zhongji-01.mp4`），依在八大綜合台開播時間排，後兩個節目右上角有八大綜合浮水印 `videos/logo-28.png`，都整支播完，中間有雪花；《海派甜心》已先拿掉；CH 29 三立台灣台：廣告（`videos/ad-29.mp4`）、《戲說台灣》（`videos/xishuo-01.mp4`）；CH 31 衛視中文台：廣告（`videos/ad-31.mp4`）、《烏龍派出所》（`videos/wulong-01.mp4`，右上角有衛視中文台浮水印 `videos/logo-31.png`）；CH 32 東森綜合台：《我們這一家》（`videos/yijia-01.mp4`，右上角有東森綜合浮水印 `videos/logo-32.png`）；CH 36 中天綜合台：《康熙來了》（`videos/kangxi-01.mp4`）；CH 45（台名待 Ian 確認）：《超級變變變》（`videos/chaoji-01.mp4`）；最後跳回 CH 41（台名待 Ian 確認），只播廣告（`videos/ad-41.mp4`）。這六台都整支播完，除了 CH 31、CH 32 的節目都沒有浮水印。
- `START_CH = 6`：開機先停的台。
- 私人版 `AUTO_PLAY = true`：一台播完自動轉到 `CHANNELS` 裡的下一台（照排列順序，不照數字），最後一台播完停在彩條；`false` 就是手動轉台。節目表的每個節目都是按鈕，點了就從那一支開始播。
- `LIVE_SCHEDULE = false`：切到哪一台才從第一支的開頭播，全部播完停在彩條（「播映完畢」），轉台回來重播。改成 `true` 就變回照 `EPOCH`（2027/1/1 00:00 台北）24 小時輪播。
- `SNOW_MS = 750`（轉台雪花）、`POWER_SNOW_MS = 1200`（開機雪花）：雪花跑完才開始播影片。
- `SFX_FILES = { on: "", off: "" }`：開關機音效檔路徑；留空用 WebAudio 合成音效（開機：喀＋消磁嗡聲＋劈啪＋15.7kHz 高頻；關機：喀＋往下掉的咻聲）。

## 兩個版本的行為差異
- 公開版：打開網頁電視就是開著的（瀏覽器規定先靜音自動播，出現「按一下開聲音」）。有 MENU 鍵（15 秒觸控模式，可按 YouTube 自己的略過廣告）和「登入 YouTube 帳號」連結。
- 私人版：打開時是關機狀態，螢幕外下方有「電視目前關著，按右下角的 POWER 開機」提示，開機後消失；按 POWER 這一下取得帶聲音播放的權限。有「臨時換一支影片檔到現在這一台」的檔案選擇。

## 外觀（Ian 已確認的方向）
- 灰黑色金屬灰機殼（參考 TECO 映像管電視），品牌字 SUNRISE（自創，不用真實品牌）。
- 螢幕四角大圓弧、往前凸的玻璃（中亮邊暗、左上反光）、掃描線、外框往內凹一階。
- 做舊：大大小小的刮痕（SVG 產生，機殼和外框都有）＋淡淡的灰色污漬。不要泛黃、不要側面厚度（試過，Ian 取消了）。
- 下方面板：左喇叭孔、中間品牌、右邊 POWER / VOL− / VOL＋ / CH▼ / CH▲（公開版的 MENU 是觸控模式；私人版的 MENU 是切換自動輪播／手動轉台）。

## 試過但放棄的做法
- 放大裁切畫面藏 YouTube 介面：Ian 不要裁切（會切到燒在畫面下方的字幕）。
- 雪花蓋住 YouTube 開頭介面、跳時間對齊：手機上開機和循環時還是會閃出介面，已還原。結論是 YouTube 嵌入一定會露出自己的介面，要完全乾淨只能用私人版的本機影片。

## 限制和注意事項
- 版權：《飛龍在天》是民視的作品，影片檔只能留在私人版、Ian 自己的電腦，不能放進公開 repo 或公開網站。
- 公開版要加廣告，廣告影片得先上傳到 YouTube（不公開也可以）。
- GitHub Pages 免費帳號只能用 public repo。
- claude.ai 的 artifact 預覽頁不允許嵌入 YouTube，只能在 GitHub Pages 這類一般網站上測。
- 雲端瀏覽器常被 YouTube 當成機器人擋（顯示「不允許嵌入」），實際能不能播要用 Ian 的手機或電腦確認。
- Ian 的習慣：私人版小改動只給 `index.html` 讓他蓋掉舊的，要完整發布時再給整包壓縮檔。用繁體中文溝通。

## 還沒做的點子
- 換成真實錄音的開關機音效：BigSoundBank 的「Cathode screen off」#1–#4 是 CC0（可免費使用、轉發，不用標註），Ian 要試聽後挑；開機聲還沒找到確定授權的。
- 公開版加廣告。
