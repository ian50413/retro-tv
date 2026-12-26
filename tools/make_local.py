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
rep('#yt{pointer-events:none}\n#yt iframe{width:100%;height:100%;transform:scale(1.02)}','#vid{object-fit:contain;background:#000;pointer-events:none}\n/* 電視台浮水印：CH 字樣出現時先讓開 */\n.logo{z-index:1;pointer-events:none;inset:7% 8% auto auto;width:8.5%;height:auto;opacity:.85;transition:opacity .3s}\n.logo[hidden]{display:none}\n.screen:has(.osd.on) .logo{opacity:0}')
rep('.key.menu::before{width:14px;height:8px;border-radius:2px}\n.screen.touch #yt{pointer-events:auto}\n.screen.touch{box-shadow:0 0 0 3px var(--accent)}\n.login{','.pick{')
rep('.login a{color:var(--muted)}\n.login a:hover{color:var(--ink)}','.pick label{color:var(--muted);text-decoration:underline;cursor:pointer}\n.pick label:hover{color:var(--ink)}\n.pick input{position:absolute;width:1px;height:1px;opacity:0}')
rep('<p>按頻道鈕轉台，切到哪一台就從頭播。</p>','<p>按 POWER 開機，按頻道鈕轉台，切到哪一台就從頭播。</p>')
rep('     <div id="yt"></div>','     <video id="vid" playsinline preload="auto"></video>\n     <img class="logo" id="logo" alt="" hidden>')
rep('\n    <button class="key menu" id="menu" aria-label="觸控模式：讓螢幕可以點，用來按略過廣告">MENU</button>','')
rep(' <p class="login"><a href="https://www.youtube.com/" target="_blank" rel="noopener">登入 YouTube 帳號</a>（Premium 帳號才會沒有廣告）</p>',' <p class="pick"><label for="file">臨時換一支影片檔到現在這一台</label><input type="file" id="file" accept="video/*"></p>')
# off overlay hint
rep(' <div class="feet"><i></i><i></i></div>',' <div class="feet"><i></i><i></i></div>\n <p class="powerhint" id="powerHint">電視目前關著，按右下角的 POWER 開機</p>')
rep('.pick{','/* 節目表：每一台的播放順序 */\n.row{align-items:start}\n.row .order{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px}\n.row .order li{font-size:14px;line-height:1.3;padding:4px 9px;border-radius:6px;background:#ffffff14}\n.row .order li.ad{color:var(--muted)}\n.row .order li.play{background:var(--osd);color:#06210d;font-weight:700}\n.row .order li.miss{opacity:.6;text-decoration:line-through}\n.powerhint{text-align:center;color:var(--muted);font-size:14px;margin:12px 0 0}\n.powerhint[hidden]{display:none}\n.pick{')
i=s.index('<script>\n{'); j=s.index('</script>\n</body>')
script=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'local_script.js'),encoding='utf-8').read()
s=s[:i]+'<script>\n'+script+s[j:]
assert 'youtube' not in s.lower().replace('youtube 介面','')
open(dst,'w',encoding='utf-8').write(s)
