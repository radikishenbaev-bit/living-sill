// Процедурный звук (порт SoundEngine.swift): вода, колокольчик роста, мурлыканье, ножницы, шорох грунта,
// тихий фон комнаты и птицы днём. Никаких аудиофайлов — всё синтезируется здесь, на аудиопотоке.
class LivingSillSynth extends AudioWorkletProcessor {
  constructor() {
    super();
    this.p = { water: 0, purr: 0, ambience: 0.5, birds: 0, master: 0.8 };
    this.seed = 12345;
    this.water = 0; this.purr = 0; this.amb = 0;
    this.lp1 = 0; this.lp2 = 0; this.hp = 0; this.brown = 0; this.purrLP = 0;
    this.t = 0;
    this.chimes = [];
    this.clickT = 10;
    this.crunchT = 10; this.crunchAmp = 0;
    this.bird = { phase: 0, age: 0 };
    this.birdTimer = 3; this.birdNotes = 0;
    this.port.onmessage = (e) => {
      const m = e.data;
      if (m.type === 'set') Object.assign(this.p, m.values);
      else if (m.type === 'chime') m.freqs.forEach((f, i) => this.chimes.push({ freq: f, phase: 0, age: 0, delay: i * 0.09 }));
      else if (m.type === 'snip') this.clickT = 0;
      else if (m.type === 'crunch') { this.crunchT = 0; this.crunchAmp = m.amount; }
    };
  }
  noise() {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0;
    return (this.seed >>> 8) / (1 << 24) * 2 - 1;
  }
  process(_inputs, outputs) {
    const out = outputs[0];
    const ch0 = out[0];
    const dt = 1 / sampleRate;
    const p = this.p;
    const TAU = Math.PI * 2;
    for (let i = 0; i < ch0.length; i++) {
      this.t += dt;
      const t = this.t;
      this.water += (p.water - this.water) * 0.0008;
      this.purr += (p.purr - this.purr) * 0.0005;
      this.amb += (p.ambience - this.amb) * 0.0002;
      const n = this.noise();
      this.lp1 += (n - this.lp1) * 0.35;
      this.hp = this.lp1 - this.lp2;
      this.lp2 += (this.lp1 - this.lp2) * 0.04;
      const gurgle = 0.75 + 0.25 * Math.sin(t * TAU * (6 + 3 * Math.sin(t * 1.3)));
      let s = this.hp * this.water * 0.5 * gurgle;
      this.brown = (this.brown + n * 0.02) * 0.995;
      s += this.brown * this.amb * 0.25;
      this.purrLP += (n - this.purrLP) * 0.02;
      const m = 0.5 + 0.5 * Math.sin(t * TAU * 24);
      s += this.purrLP * m * m * this.purr * 1.6;
      for (let ci = 0; ci < this.chimes.length;) {
        const c = this.chimes[ci];
        if (c.delay > 0) { c.delay -= dt; ci++; continue; }
        c.age += dt;
        c.phase += c.freq * dt;
        const env = Math.exp(-c.age * 2.6) * Math.min(1, c.age * 200);
        s += (Math.sin(c.phase * TAU) + 0.3 * Math.sin(c.phase * 2 * TAU + 0.3)) * env * 0.09;
        if (c.age > 2.2) this.chimes.splice(ci, 1); else ci++;
      }
      if (this.clickT < 0.12) {
        this.clickT += dt;
        const e = this.clickT < 0.01 ? 1 : (this.clickT > 0.06 && this.clickT < 0.07 ? 0.8 : 0);
        s += n * e * 0.5;
      }
      if (this.crunchT < 0.5) {
        this.crunchT += dt;
        const grain = this.noise() > 0.97 ? 1 : 0.1;
        s += n * grain * this.crunchAmp * (1 - this.crunchT / 0.5) * 0.6;
      }
      if (p.birds > 0) {
        this.birdTimer -= dt;
        if (this.birdTimer < 0 && this.birdNotes === 0) {
          this.birdNotes = Math.floor(2 + Math.abs(this.noise()) * 4);
          this.birdTimer = 0;
        }
        if (this.birdNotes > 0) {
          const b = this.bird;
          b.age += dt;
          const dur = 0.09;
          const f = 3200 + 1400 * (b.age / dur);
          b.phase += f * dt;
          const env = Math.sin(Math.min(1, b.age / dur) * Math.PI);
          s += Math.sin(b.phase * TAU) * env * 0.025 * p.birds;
          if (b.age > dur + 0.05) {
            b.age = 0;
            this.birdNotes -= 1;
            if (this.birdNotes === 0) this.birdTimer = 4 + Math.abs(this.noise()) * 10;
          }
        }
      }
      ch0[i] = Math.max(-1, Math.min(1, s * p.master));
    }
    for (let c = 1; c < out.length; c++) out[c].set(ch0);
    return true;
  }
}
registerProcessor('living-sill-synth', LivingSillSynth);
