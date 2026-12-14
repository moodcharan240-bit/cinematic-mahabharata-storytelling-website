/* Procedural audio: no downloaded assets, so no licensing issues (see docs/DECISIONS.md). */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let ambientNodes: AudioNode[] = [];
let ambientOn = false;
let vol = 0.5;
let muted = true;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : vol;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return { ctx: ctx!, master: master! };
}

export function setVolume(v: number) {
  vol = v;
  if (master && !muted) master.gain.setTargetAtTime(v, master.context.currentTime, 0.1);
}
export function setMuted(m: boolean) {
  muted = m;
  if (m) {
    if (master && ctx) master.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
  } else {
    const { master: mg, ctx: c } = ensure();
    mg.gain.setTargetAtTime(vol, c.currentTime, 0.2);
    startAmbient();
  }
}

/** Soft tanpura-like drone + breathing wind noise. */
export function startAmbient() {
  if (ambientOn || muted) return;
  const { ctx: c, master: m } = ensure();
  ambientOn = true;
  const base = 73.42; // D2
  [1, 1.5, 2, 3].forEach((mult, i) => {
    const o = c.createOscillator();
    o.type = i === 0 ? "sawtooth" : "sine";
    o.frequency.value = base * mult;
    const g = c.createGain();
    g.gain.value = i === 0 ? 0.035 : 0.05 / (i + 1);
    const f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 600;
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.08 + i * 0.03;
    const lg = c.createGain();
    lg.gain.value = g.gain.value * 0.6;
    lfo.connect(lg).connect(g.gain);
    o.connect(f).connect(g).connect(m);
    o.start(); lfo.start();
    ambientNodes.push(o, lfo, g, f, lg);
  });
  const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const n = c.createBufferSource();
  n.buffer = buf; n.loop = true;
  const nf = c.createBiquadFilter();
  nf.type = "bandpass"; nf.frequency.value = 420; nf.Q.value = 0.6;
  const ng = c.createGain(); ng.gain.value = 0.012;
  const nl = c.createOscillator(); nl.frequency.value = 0.11;
  const nlg = c.createGain(); nlg.gain.value = 0.01;
  nl.connect(nlg).connect(ng.gain);
  n.connect(nf).connect(ng).connect(m);
  n.start(); nl.start();
  ambientNodes.push(n, nf, ng, nl, nlg);
  // sparse pluck
  const loop = () => {
    if (!ambientOn) return;
    if (!muted) pluck(base * 4 * [1, 1.125, 1.333, 1.5][Math.floor(Math.random() * 4)], 0.04);
    window.setTimeout(loop, 4000 + Math.random() * 6000);
  };
  window.setTimeout(loop, 3000);
}

export function stopAmbient() {
  ambientOn = false;
  ambientNodes.forEach((n) => {
    try { (n as OscillatorNode).stop?.(); } catch { /* already stopped */ }
    try { n.disconnect(); } catch { /* ignore */ }
  });
  ambientNodes = [];
}

export function pluck(freq = 196, gain = 0.25) {
  if (muted) return;
  const { ctx: c, master: m } = ensure();
  const o = c.createOscillator();
  o.type = "triangle";
  o.frequency.setValueAtTime(freq, c.currentTime);
  o.frequency.exponentialRampToValueAtTime(freq * 0.985, c.currentTime + 1.5);
  const g = c.createGain();
  g.gain.setValueAtTime(gain, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 2.2);
  o.connect(g).connect(m);
  o.start(); o.stop(c.currentTime + 2.3);
}

export function conch() {
  const { ctx: c, master: m } = ensure();
  if (muted) return;
  [146.8, 220, 293.7].forEach((f, i) => {
    const o = c.createOscillator();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(f * 0.96, c.currentTime);
    o.frequency.linearRampToValueAtTime(f, c.currentTime + 1.2);
    const filt = c.createBiquadFilter();
    filt.type = "lowpass"; filt.frequency.value = 900;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.12 / (i + 1), c.currentTime + 1);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 3.6);
    o.connect(filt).connect(g).connect(m);
    o.start(); o.stop(c.currentTime + 3.7);
  });
}

export function chime() { pluck(880, 0.06); }
export const isMuted = () => muted;
