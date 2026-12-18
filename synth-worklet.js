// Процедурный звук (порт SoundEngine.swift): вода, колокольчик роста, мурлыканье, ножницы, шорох грунта,
// тихий фон комнаты и птицы днём. Никаких аудиофайлов — всё синтезируется здесь, на аудиопотоке.
// Все звуки мягкие: без белого шума и резких атак, а весь выход проходит через тёплый фильтр и мягкое ограничение.
class LivingSillSynth extends AudioWorkletProcessor {
  constructor() {
    super();
    this.p = { water: 0, purr: 0, ambience: 0.5, birds: 0, master: 0.8 };
    this.seed = 12345;
    this.water = 0; this.purr = 0; this.amb = 0;
    // Вода: два фильтра нижних частот дают мягкую «струйку» вместо шипения.
    this.wA = 0; this.wB = 0; this.wC = 0;
    this.drops = []; this.dropTimer = 0;
    this.brown = 0; this.purrLP = 0; this.purrLP2 = 0; this.purrBand = 0; this.breath = 0; this.purrPh = 0;
    this.t = 0;
    this.chimes = [];
    this.snips = [];
    this.crunchT = 10; this.crunchAmp = 0; this.crA = 0; this.crB = 0;
    this.bird = { phase: 0, age: 0 };
    this.birdTimer = 3; this.birdNotes = 0;
    this.outLP = 0; this.outLP2 = 0;
    this.port.onmessage = (e) => {
      const m = e.data;
      if (m.type === 'set') Object.assign(this.p, m.values);
      else if (m.type === 'chime') m.freqs.forEach((f, i) => this.chimes.push({ freq: f, phase: 0, age: 0, delay: i * 0.11 }));
      else if (m.type === 'snip') {
        // Ножницы: два тихих деревянных «тук» вместо щелчков шума.
        this.snips.push({ age: 0, delay: 0, freq: 1150, phase: 0 }, { age: 0, delay: 0.075, freq: 900, phase: 0 });
      } else if (m.type === 'crunch') { this.crunchT = 0; this.crunchAmp = m.amount; }
    };
  }
  noise() {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0;
    return (this.seed >>> 8) / (1 << 24) * 2 - 1;
  }
  rnd() { return (this.noise() + 1) / 2; }
  process(_inputs, outputs) {
    const out = outputs[0];
    const ch0 = out[0];
    const dt = 1 / sampleRate;
    const p = this.p;
    const TAU = Math.PI * 2;
    for (let i = 0; i < ch0.length; i++) {
      this.t += dt;
      const t = this.t;
      this.water += (p.water - this.water) * 0.0004;
      this.purr += (p.purr - this.purr) * 0.0004;
      this.amb += (p.ambience - this.amb) * 0.0002;
      const n = this.noise();

      // Вода: полоса примерно 150–900 Гц, тихо и плавно «журчит».
      this.wA += (n - this.wA) * 0.12;
      this.wB += (this.wA - this.wB) * 0.12;
      this.wC += (this.wB - this.wC) * 0.012;
      const flow = (this.wB - this.wC) * (0.8 + 0.2 * Math.sin(t * TAU * (2.2 + 1.1 * Math.sin(t * 0.7))));
      let s = flow * this.water * 0.55;
      // Редкие мягкие капли-пузырьки: синус с поднимающимся тоном и плавным затуханием.
      if (this.water > 0.02) {
        this.dropTimer -= dt;
        if (this.dropTimer < 0) {
          this.drops.push({ age: 0, phase: 0, f0: 380 + this.rnd() * 420, amp: 0.025 + this.rnd() * 0.03 });
          this.dropTimer = (0.06 + this.rnd() * 0.22) / (0.3 + this.water);
        }
      }
      for (let di = 0; di < this.drops.length;) {
        const d = this.drops[di];
        d.age += dt;
        d.phase += d.f0 * (1 + d.age * 9) * dt;
        const env = Math.min(1, d.age * 250) * Math.exp(-d.age * 32);
        s += Math.sin(d.phase * TAU) * env * d.amp * Math.min(1, this.water * 2);
        if (d.age > 0.18) this.drops.splice(di, 1); else di++;
      }

      // Тихий фон комнаты.
      this.brown = (this.brown + n * 0.02) * 0.995;
      s += this.brown * this.amb * 0.22;

      // Мурлыканье: шум в полосе ~200–900 Гц (её слышно и в динамике телефона), пульсирует ~25 раз в секунду;
      // вдох тише и чуть медленнее, выдох громче.
      if (this.purr > 0.002) {
        this.purrLP += (n - this.purrLP) * 0.11;
        this.purrLP2 += (this.purrLP - this.purrLP2) * 0.025;
        this.purrBand += ((this.purrLP - this.purrLP2) - this.purrBand) * 0.3;
        this.breath += dt / 2.1;
        if (this.breath >= 1) this.breath -= 1;
        const exhale = this.breath > 0.45;
        this.purrPh += (exhale ? 27 : 23) * dt;
        if (this.purrPh >= 1) this.purrPh -= 1;
        const pulse = Math.pow(Math.max(0, Math.sin(this.purrPh * TAU)), 3);
        const bEnv = exhale ? Math.sin(((this.breath - 0.45) / 0.55) * Math.PI) : 0.55 * Math.sin((this.breath / 0.45) * Math.PI);
        s += this.purrBand * pulse * (0.25 + 0.75 * bEnv) * this.purr * 1.5;
      }

      // Колокольчик: почти чистый синус, плавная атака.
      for (let ci = 0; ci < this.chimes.length;) {
        const c = this.chimes[ci];
        if (c.delay > 0) { c.delay -= dt; ci++; continue; }
        c.age += dt;
        c.phase += c.freq * dt;
        const env = Math.exp(-c.age * 2.4) * Math.min(1, c.age * 60);
        s += (Math.sin(c.phase * TAU) + 0.12 * Math.sin(c.phase * 2 * TAU + 0.3)) * env * 0.065;
        if (c.age > 2.4) this.chimes.splice(ci, 1); else ci++;
      }

      // Ножницы.
      for (let si = 0; si < this.snips.length;) {
        const k = this.snips[si];
        if (k.delay > 0) { k.delay -= dt; si++; continue; }
        k.age += dt;
        k.phase += k.freq * (1 - k.age * 2) * dt;
        const env = Math.min(1, k.age * 900) * Math.exp(-k.age * 70);
        s += Math.sin(k.phase * TAU) * env * 0.14;
        if (k.age > 0.08) this.snips.splice(si, 1); else si++;
      }

      // Шорох грунта: приглушённый, без треска.
      if (this.crunchT < 0.45) {
        this.crunchT += dt;
        const grain = this.noise() > 0.985 ? 1 : 0.25;
        this.crA += (n * grain - this.crA) * 0.18;
        this.crB += (this.crA - this.crB) * 0.18;
        const e = Math.sin(Math.min(1, this.crunchT / 0.45) * Math.PI);
        s += this.crB * this.crunchAmp * e * 1.5;
      }

      // Птицы днём: ниже и тише.
      if (p.birds > 0) {
        this.birdTimer -= dt;
        if (this.birdTimer < 0 && this.birdNotes === 0) {
          this.birdNotes = Math.floor(2 + Math.abs(this.noise()) * 4);
          this.birdTimer = 0;
        }
        if (this.birdNotes > 0) {
          const b = this.bird;
          b.age += dt;
          const dur = 0.1;
          const f = 2500 + 900 * (b.age / dur);
          b.phase += f * dt;
          const env = Math.sin(Math.min(1, b.age / dur) * Math.PI);
          s += Math.sin(b.phase * TAU) * env * env * 0.016 * p.birds;
          if (b.age > dur + 0.06) {
            b.age = 0;
            this.birdNotes -= 1;
            if (this.birdNotes === 0) this.birdTimer = 4 + Math.abs(this.noise()) * 10;
          }
        }
      }

      // Тёплый фильтр (~4 кГц) и мягкое ограничение вместо жёсткого среза.
      this.outLP += (s - this.outLP) * 0.42;
      this.outLP2 += (this.outLP - this.outLP2) * 0.42;
      ch0[i] = Math.tanh(this.outLP2 * p.master * 1.2) / 1.2;
    }
    for (let c = 1; c < out.length; c++) out[c].set(ch0);
    return true;
  }
}
registerProcessor('living-sill-synth', LivingSillSynth);
