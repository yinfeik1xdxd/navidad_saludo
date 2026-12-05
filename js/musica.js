// "Jingle Bells" (dominio público) sintetizado con Web Audio: no necesita archivos mp3.
const Musica = (() => {
  const NOTAS = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
  const BPM = 150;
  const BEAT = 60 / BPM;

  // [nota, duración en tiempos]
  const parte = (final) => [
    ['E5', 1], ['E5', 1], ['E5', 2],
    ['E5', 1], ['E5', 1], ['E5', 2],
    ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5],
    ['E5', 4],
    ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
    ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
    ...final,
  ];
  const MELODIA = [
    ...parte([['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2]]),
    ...parte([['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4]]),
  ];
  // Un acorde (bajo) por compás de 4 tiempos
  const BAJOS = ['C4', 'C4', 'C4', 'C4', 'F4', 'C4', 'D4', 'G4', 'C4', 'C4', 'C4', 'C4', 'F4', 'C4', 'G4', 'C4'];

  let ctx, master, sonando = false, timer;

  function campana(t, frec, dur, vol) {
    [1, 2, 3.01].forEach((mult, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.value = frec * mult;
      const v = vol / (i + 1) ** 1.5;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, 0.4) * (1.2 - i * 0.3));
      osc.connect(g).connect(master);
      osc.start(t);
      osc.stop(t + dur + 1);
    });
  }

  function cascabel(t) {
    const largo = 0.08;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * largo, ctx.sampleRate);
    const d = buffer.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'highpass';
    filtro.frequency.value = 7000;
    const g = ctx.createGain();
    g.gain.value = 0.12;
    src.connect(filtro).connect(g).connect(master);
    src.start(t);
  }

  function programarVuelta(inicio) {
    let t = inicio;
    for (const [nota, tiempos] of MELODIA) {
      campana(t, NOTAS[nota], tiempos * BEAT, 0.25);
      t += tiempos * BEAT;
    }
    BAJOS.forEach((n, i) => {
      const tc = inicio + i * 4 * BEAT;
      campana(tc, NOTAS[n] / 2, 4 * BEAT, 0.15);
      campana(tc + 2 * BEAT, NOTAS[n] / 2 * 1.5, 2 * BEAT, 0.08);
      for (let b = 0; b < 8; b++) cascabel(tc + b * BEAT / 2);
    });
    return t - inicio;
  }

  function bucle(inicio) {
    const dur = programarVuelta(inicio);
    const siguiente = inicio + dur + BEAT * 2;
    timer = setTimeout(() => bucle(siguiente), (siguiente - ctx.currentTime - 1) * 1000);
  }

  return {
    iniciar() {
      if (ctx) return;
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
      sonando = true;
      bucle(ctx.currentTime + 0.1);
    },
    alternar() {
      if (!ctx) { this.iniciar(); return true; }
      sonando = !sonando;
      sonando ? ctx.resume() : ctx.suspend();
      return sonando;
    },
  };
})();
