/* 全部声音实时合成，没有音频文件。 */
(() => {
  let ac, out, noise, pour, on = false, want = true;
  const A = {
    get on() { return on && want; }, get want() { return want; },
    unlock() {
      if (!want) return; try {
        if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); build(); }
        if (ac.state !== 'running') ac.resume(); on = true;
      } catch { }
    },
    toggle(v) { want = v; try { if (v && navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { } if (v) A.unlock(); if (out) out.gain.setTargetAtTime(v ? .9 : 0, ac.currentTime, .03); if (!v && ac) setTimeout(() => { if (!want && ac.state === 'running') ac.suspend().catch(() => { }); }, 200); },
    pause() { if (pour) pour.set(0, 0); if (ac && ac.state === 'running') ac.suspend().catch(() => { }); }, resume() { if (ac && on && want && ac.state !== 'running') ac.resume().catch(() => { }); },
  };
  function build() {
    out = ac.createGain(); out.gain.value = want ? .9 : 0; const cp = ac.createDynamicsCompressor(); cp.threshold.value = -16; out.connect(cp).connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource(); src.buffer = noise; src.loop = true; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.1; const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 300; const g = ac.createGain(); g.gain.value = 0; src.connect(bp).connect(hp).connect(g).connect(out); src.start();
    let next = 0; pour = { set(flow, fill) {
      const t = ac.currentTime, f = 420 + fill * 1150; bp.frequency.setTargetAtTime(f * 1.5, t, .05); g.gain.setTargetAtTime(flow * .10, t, flow ? .04 : .05);
      if (flow > .05) while (next < t + .06) { next = Math.max(next, t) + (.012 + Math.random() * .05) / (.4 + flow); blip(f * (.55 + Math.random() * 1.5), .03 + Math.random() * .05, .045 * flow * Math.random(), next, 1.25 + Math.random() * .5); } } };
  }
  function blip(f, len, vol, t = ac.currentTime, bend = 1, type = 'sine') { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (bend !== 1) o.frequency.exponentialRampToValueAtTime(f * bend, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .003); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02); }
  function hiss(f, q, len, vol, t = ac.currentTime, type = 'bandpass') { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(b).connect(g).connect(out); s.start(t, Math.random() * 1.5, len + .05); }
  const ok = f => (...a) => { if (A.on && ac && ac.state === 'running') f(...a); };
  let last = 0;
  Object.assign(A, {
    pour: (flow, fill) => { if (pour && ac.state === 'running') pour.set(A.on ? flow : 0, fill); },
    clink: ok((v = .5, glass) => { const t = ac.currentTime; if (t - last < .035) return; last = t; const b = (glass ? 2300 : 3100) * (.86 + Math.random() * .3), k = Math.min(1, v); for (const [m, a, l] of [[1, 1, .16], [1.52, .6, .11], [2.31, .5, .08], [3.4, .3, .05]]) blip(b * m, l * (glass ? 1.7 : 1), .11 * k * a, t); hiss(5200, .8, .03, .1 * k); }),
    splash: ok((v = 1) => { hiss(900, .7, .16, .22 * v); for (let i = 0; i < 5; i++) blip(500 + Math.random() * 900, .06, .06 * v, ac.currentTime + i * .022, 1.5); }),
    shake: ok(v => { hiss(1900, .8, .10, .34 * v); blip(180, .07, .12 * v, ac.currentTime, .7, 'triangle'); for (let i = 0; i < 3; i++) blip(2400 + Math.random() * 2600, .05, .05 * v, ac.currentTime + Math.random() * .05); }),
    thud: ok(() => { blip(150, .12, .3, ac.currentTime, .55, 'triangle'); hiss(500, .8, .07, .15); }),
    tick: ok(() => { blip(1500, .035, .07); }),
    pop: ok(() => { blip(420, .09, .2, ac.currentTime, 2.1); }),
    fizz: ok(() => { hiss(7200, .4, .5, .045, ac.currentTime, 'highpass'); }),
    good: ok(() => { const t = ac.currentTime; [1318, 1976].forEach((f, i) => blip(f, .32, .10, t + i * .07)); }),
    cheers: ok(() => { const t = ac.currentTime; for (const [f, a, l] of [[2093, .16, 1.9], [3140, .10, 1.4], [4705, .07, .9], [5588, .05, .7], [6900, .04, .4]]) { blip(f, l, a, t); blip(f * 1.004, l, a * .6, t + .012); } hiss(6000, .7, .04, .12); }),
  });
  window.SND = A;
})();
