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

