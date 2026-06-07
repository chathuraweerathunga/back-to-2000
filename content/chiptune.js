const B2KChiptune = (() => {
  let audioCtx = null;
  let timerId = null;
  let step = 0;
  let active = false;

  const MELODY = [
    { f: 659.25, d: 0.12 },
    { f: 587.33, d: 0.12 },
    { f: 523.25, d: 0.12 },
    { f: 587.33, d: 0.12 },
    { f: 659.25, d: 0.12 },
    { f: 698.46, d: 0.24 },
    { f: 523.25, d: 0.36 },
    { f: 659.25, d: 0.12 },
    { f: 587.33, d: 0.12 },
    { f: 523.25, d: 0.12 },
    { f: 587.33, d: 0.12 },
    { f: 659.25, d: 0.12 },
    { f: 523.25, d: 0.24 },
    { f: 392.0, d: 0.36 },
    { f: 523.25, d: 0.12 },
    { f: 392.0, d: 0.12 },
    { f: 329.63, d: 0.24 },
    { f: 440.0, d: 0.12 },
    { f: 493.88, d: 0.12 },
    { f: 523.25, d: 0.36 },
  ];

  const BASS = [
    { f: 164.81, d: 0.48 },
    { f: 146.83, d: 0.48 },
    { f: 130.81, d: 0.48 },
    { f: 146.83, d: 0.48 },
    { f: 164.81, d: 0.48 },
    { f: 174.61, d: 0.48 },
    { f: 130.81, d: 0.96 },
    { f: 164.81, d: 0.48 },
    { f: 146.83, d: 0.48 },
    { f: 130.81, d: 0.48 },
    { f: 146.83, d: 0.48 },
    { f: 164.81, d: 0.48 },
    { f: 130.81, d: 0.48 },
    { f: 98.0, d: 0.96 },
    { f: 130.81, d: 0.48 },
    { f: 98.0, d: 0.48 },
    { f: 82.41, d: 0.48 },
    { f: 110.0, d: 0.48 },
    { f: 123.47, d: 0.48 },
    { f: 130.81, d: 0.96 },
  ];

  function ensureCtx() {
    if (!audioCtx) {
      audioCtx = new AudioContext();
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = "square", volume = 0.04) {
    const ctx = ensureCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = volume;
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  }

  function tick() {
    const note = MELODY[step % MELODY.length];
    const bass = BASS[step % BASS.length];

    playTone(note.f, note.d, "square", 0.035);
    playTone(bass.f, bass.d, "triangle", 0.06);
    playTone(bass.f * 2, bass.d * 0.5, "square", 0.015);

    timerId = setTimeout(tick, note.d * 1000);
    step += 1;
  }

  function start() {
    if (active) return;
    active = true;
    step = 0;
    ensureCtx().resume().then(() => tick());
  }

  function stop() {
    active = false;
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
    if (audioCtx) {
      audioCtx.suspend();
    }
  }

  function isPlaying() {
    return active;
  }

  return { start, stop, isPlaying };
})();
