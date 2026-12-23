// A small music box for the season, played by the browser itself: no audio files, nothing downloaded or stored.
// It is silent until the visitor taps the button. All three tunes are in the public domain:
// Silent Night (Gruber, 1818), Jingle Bells (Pierpont, 1857), Auld Lang Syne (traditional Scottish).
(() => {
  'use strict';
  // a tune: one letter per note (capital = an octave higher, - = rest) then its length in beats; | ends a bar; one chord per bar
  const SONGS = {
    noel: [
      { name: 'Silent Night', bpm: 92, beats: 3, tune: 'g1.5 a.5 g1|e3|g1.5 a.5 g1|e3|D2 D1|b3|C2 C1|g3|a2 a1|C1.5 b.5 a1|g1.5 a.5 g1|e3|a2 a1|C1.5 b.5 a1|g1.5 a.5 g1|e3|D2 D1|F1.5 D.5 b1|C3|E3|C1 g1 e1|g1.5 f.5 d1|c3|c3', chords: 'C C C C G G C C F F C C F F C C G G C C C G C C' },
      { name: 'Jingle Bells', bpm: 126, beats: 4, bells: true, tune: 'e1 e1 e2|e1 e1 e2|e1 g1 c1.5 d.5|e4|f1 f1 f1.5 f.5|f1 e1 e1 e.5 e.5|e1 d1 d1 e1|d2 g2|e1 e1 e2|e1 e1 e2|e1 g1 c1.5 d.5|e4|f1 f1 f1.5 f.5|f1 e1 e1 e.5 e.5|g1 g1 f1 d1|c4', chords: 'C C C C F C G G C C C C F C G C' }],
    'nam-moi': [
      { name: 'Auld Lang Syne', bpm: 88, beats: 4, pops: true, tune: '-3 c1|f1.5 f.5 f1 a1|g1.5 f.5 g1 a1|f1.5 f.5 a1 C1|D3 D1|C1.5 a.5 a1 f1|g1.5 f.5 g1 a1|f1.5 d.5 d1 c1|f3 D1|C1.5 a.5 a1 f1|g1.5 f.5 g1 D1|C1.5 a.5 a1 C1|D3 D1|C1.5 a.5 a1 f1|g1.5 f.5 g1 a1|f1.5 d.5 d1 c1|f4', chords: 'F F C F Bb F C Bb F F C F Bb F C Bb F' }]
  };
  const STEP = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, CHORD = { C: [48, 52, 55], F: [53, 57, 60], G: [43, 47, 50], Bb: [46, 50, 53] };
  const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

  // every sound of a song as { at, kind, hz, long, loud }, in seconds
  const score = (song) => { const beat = 60 / song.bpm, out = [], chords = song.chords.split(' '); let t = 0;
    song.tune.split('|').forEach((bar, n) => { let b = 0;
      for (const word of bar.split(' ')) { const long = +word.slice(1), k = word[0], low = k.toLowerCase();
        if (k !== '-') out.push({ at: t + b * beat, kind: 'box', hz: hz(72 + STEP[low] + (k === low ? 0 : 12)), long: Math.max(1.2, long * beat * 1.4), loud: b === 0 ? .3 : .24 });
        b += long; }
      const [root, third, fifth] = CHORD[chords[n]];
      if (!(n === 0 && bar[0] === '-')) { out.push({ at: t, kind: 'low', hz: hz(root), long: song.beats * beat, loud: .2 });
        [fifth, third + 12, fifth].slice(0, song.beats - 1).forEach((m, k) => out.push({ at: t + (k + 1) * beat, kind: 'box', hz: hz(m + 12), long: 1.1, loud: .07 })); }
      if (song.bells) for (let k = 0; k < song.beats; k++) out.push({ at: t + k * beat, kind: 'bell', long: .12, loud: k % 2 ? .018 : .03 });
      if (song.pops && n % 4 === 3) out.push({ at: t + 1.5 * beat, kind: 'pop', long: 1.1, loud: .16 });
      t += song.beats * beat; });
    return { out: out.sort((a, b) => a.at - b.at), long: t }; };

  // the room: everything goes through one volume and a soft echo
  const room = (ctx) => { const main = ctx.createGain(), wet = ctx.createGain(), echo = ctx.createConvolver(), rate = ctx.sampleRate;
    const tail = ctx.createBuffer(2, rate * 1.8, rate), hiss = ctx.createBuffer(1, rate * 1.5, rate);
    for (let c = 0; c < 2; c++) { const d = tail.getChannelData(c); for (let k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * (1 - k / d.length) ** 3; }
    { const d = hiss.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1; }
    echo.buffer = tail; wet.gain.value = .22; main.connect(ctx.destination); main.connect(echo).connect(wet).connect(ctx.destination);
    return { ctx, main, hiss }; };
  const sound = ({ ctx, main, hiss }, s, at) => { const env = ctx.createGain(), end = at + s.long; env.connect(main);
    env.gain.setValueAtTime(0, at); env.gain.linearRampToValueAtTime(s.loud, at + (s.kind === 'low' ? .06 : .006)); env.gain.exponentialRampToValueAtTime(.0004, end);
    if (s.kind === 'bell' || s.kind === 'pop') { const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(); n.buffer = hiss; f.type = s.kind === 'bell' ? 'highpass' : 'lowpass'; f.frequency.value = s.kind === 'bell' ? 7000 : 260; n.connect(f).connect(env); n.start(at); n.stop(end); return; }
    // a music box comb: the note, its octave, and a short bright tick on top
    for (const [times, level, short] of s.kind === 'low' ? [[1, 1, 1], [2, .25, 1]] : [[1, 1, 1], [2, .22, .6], [5.4, .07, .12]]) { const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = s.hz * times; g.gain.setValueAtTime(level, at); if (short < 1) g.gain.exponentialRampToValueAtTime(.0005, at + s.long * short); o.connect(g).connect(env); o.start(at); o.stop(end); } };

  window.YenMusic = { SONGS, score, room, sound };
  const theme = window.YenSeason && window.YenSeason.theme, list = SONGS[theme], beside = document.querySelector('.season-btn, #season');
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!list || !beside || !Ctx) return;

  let now = null, on = false;
  const start = () => { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; // plays along with the visitor's own music and obeys the silent switch
    const ctx = new Ctx(), r = room(ctx), me = { ctx, r }; now = me; ctx.resume();
    r.main.gain.setValueAtTime(0, ctx.currentTime); r.main.gain.linearRampToValueAtTime(1, ctx.currentTime + 1.2);
    let song = 0, part = score(list[0]), k = 0, from = ctx.currentTime + .15;
    const ahead = () => { for (;;) { const s = part.out[k]; if (s) { if (from + s.at > ctx.currentTime + 1.5) return; sound(r, s, from + s.at); k++; }
      else { from += part.long + 2.5; part = score(list[++song % list.length]); k = 0; } } };
    ahead(); me.tick = setInterval(ahead, 400); };
  const stop = () => { if (!now) return; const { ctx, r, tick } = now; now = null; clearInterval(tick);
    r.main.gain.cancelScheduledValues(ctx.currentTime); r.main.gain.setTargetAtTime(0, ctx.currentTime, .12); setTimeout(() => ctx.close(), 700); };

  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'season-music';
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17.500V5l10-2v12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><ellipse cx="6.3" cy="17.8" rx="3" ry="2.4" fill="currentColor"/><ellipse cx="16.3" cy="15.8" rx="3" ry="2.4" fill="currentColor"/><path class="off" d="M3 3l18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span></span>';
  const set = (want) => { if (want === on && btn.lastChild.textContent) return; on = want; if (on) start(); else stop(); btn.setAttribute('aria-pressed', on); btn.lastChild.textContent = on ? 'Tắt nhạc' : 'Bật nhạc'; };
  set(false); beside.after(btn); btn.addEventListener('click', () => set(!on));
  // no music without the decorations, on a hidden tab, or after leaving the page
  beside.addEventListener('click', () => setTimeout(() => { btn.hidden = beside.getAttribute('aria-pressed') !== 'true'; if (btn.hidden) set(false); }, 60));
  document.addEventListener('visibilitychange', () => { if (now) document.hidden ? now.ctx.suspend() : now.ctx.resume(); });
  addEventListener('pagehide', () => set(false));
})();
