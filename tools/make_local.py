import sys,re,os
# 用法：python3 tools/make_local.py index.html local/index.html
# 把公開版 index.html 轉成私人版：拿掉 YouTube 相關的部分，換上 tools/local_script.js 的播放程式
src,dst=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
def rep(old,new):
    global s
    assert s.count(old)==1, old[:60]; s=s.replace(old,new)
rep('<title>懷舊電視台</title>','<title>懷舊電視台（私人版）</title>')
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
s=s.replace('<link rel="preconnect" href="https://fonts.googleapis.com">\n','')
rep('#yt{pointer-events:none}\n#yt iframe{width:100%;height:100%;transform:scale(1.02)}','#vid{object-fit:contain;background:#000;pointer-events:none}\n/* 字卡：黑底白字，一行一行淡入，帶一點映像管的光暈和色偏 */\n.say{z-index:2;container-type:size;display:grid;place-items:center;text-align:center;color:#f4efe2;background:radial-gradient(ellipse at 50% 46%,#1d2226,#0a0c0e 72%)}\n.say[hidden]{display:none}\n.say p{margin:0;font:600 4.6cqw/2 "TV Serif","Noto Serif TC","Songti TC",PMingLiU,serif;letter-spacing:.09em;text-indent:.09em;white-space:nowrap;text-shadow:0 0 14px #f4efe266,1px 0 0 #ff5a4a59,-1px 0 0 #4ad0ff59;opacity:0;animation:say 1.3s ease-out forwards}\n.say div{transition:opacity var(--out,.9s)}\n.say.bye div{opacity:0}\n@keyframes say{to{opacity:1}}\n/* 電視台浮水印：跟影片一起出現，CH 字樣疊在它上面 */\n.logo{z-index:1;pointer-events:none;inset:7% 8% auto auto;width:8.5%;height:auto;opacity:.85}\n.logo.left{inset:7% auto auto 8%}\n.logo.on-cover{transform:translate(50%,-50%);opacity:1}\n/* 蓋掉影片原本 logo 的補丁 */\n.cover{position:absolute;inset:auto;z-index:1;pointer-events:none}\n.cover[hidden]{display:none}\n.logo[hidden]{display:none}')
rep('.key.menu::before{width:14px;height:8px;border-radius:2px}\n.screen.touch #yt{pointer-events:auto}\n.screen.touch{box-shadow:0 0 0 3px var(--accent)}\n.login{','.key.menu::before{width:14px;height:8px;border-radius:2px}\n.pick{')
rep('.login a{color:var(--muted)}\n.login a:hover{color:var(--ink)}','.pick label{color:var(--muted);text-decoration:underline;cursor:pointer}\n.pick label:hover{color:var(--ink)}\n.pick input{position:absolute;width:1px;height:1px;opacity:0}')
rep('<p>按頻道鈕轉台，切到哪一台就從頭播。</p>','<p>按 POWER 開機，按頻道鈕轉台，切到哪一台就從頭播。</p>')
rep('     <div id="yt"></div>','     <video id="vid" playsinline preload="auto"></video>\n     <canvas class="cover" id="cover" width="96" height="72" hidden></canvas>\n     <div class="say" id="card" hidden></div>\n     <img class="logo" id="logo" alt="" hidden>')
rep('\n    <button class="key menu" id="menu" aria-label="觸控模式：讓螢幕可以點，用來按略過廣告">MENU</button>','\n    <button class="key menu" id="menu" aria-label="切換自動輪播或手動轉台">MENU</button>')
rep('  <h2>節目表</h2>\n','  <h2>節目表</h2>\n  <p class="mode" id="mode"></p>\n')
rep('<kbd>P</kbd> 開關機。','<kbd>P</kbd> 開關機、<kbd>M</kbd> 切換自動／手動。')
rep(' <p class="login"><a href="https://www.youtube.com/" target="_blank" rel="noopener">登入 YouTube 帳號</a>（Premium 帳號才會沒有廣告）</p>',' <p class="pick"><label for="file">臨時換一支影片檔到現在這一台</label><input type="file" id="file" accept="video/*"></p>')
# off overlay hint
rep(' <div class="feet"><i></i><i></i></div>',' <div class="feet"><i></i><i></i></div>\n <p class="powerhint" id="powerHint">電視目前關著，按右下角的 POWER 開機</p>')
rep('.pick{','/* 節目表：每一台的播放順序 */\n.row{align-items:start}\n.row .order{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px}\n.row .order button{font:inherit;font-size:14px;line-height:1.3;text-align:start;color:var(--ink);padding:7px 11px;border:1px solid #ffffff26;border-radius:6px;background:#ffffff14;cursor:pointer}\n.row .order button:hover{background:#ffffff2e}\n.row .order button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.row .order .ad{color:var(--muted)}\n.row .order .play,.row .order .play:hover{background:var(--osd);border-color:var(--osd);color:#06210d;font-weight:700}\n.row .order .miss{opacity:.6;text-decoration:line-through;cursor:default}\n.guide .mode{margin:-2px 0 12px;color:var(--muted);font-size:15px}\n.guide .mode b{color:var(--ink)}\n.powerhint{text-align:center;color:var(--muted);font-size:14px;margin:12px 0 0}\n.powerhint[hidden]{display:none}\n.pick{')
i=s.index('<script>\n{'); j=s.index('</script>\n</body>')
script=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'local_script.js'),encoding='utf-8').read()
s=s[:i]+'<script>\n'+script+s[j:]
assert 'youtube' not in s.lower().replace('youtube 介面','')
open(dst,'w',encoding='utf-8').write(s)
