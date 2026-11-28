/** Chiptune bed and spawn blips. Silent until the listener asks. */
export class MythicAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer = 0;
  enabled = false;

  toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) this.start();
    else this.stop();
    return this.enabled;
  }

  blip(freq = 520): void {
    if (!this.enabled || !this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.8, t + 0.08);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.05, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    osc.connect(gain).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.18);
  }

  private start(): void {
    if (this.ctx) {
      void this.ctx.resume();
      if (this.master) this.master.gain.value = 0.2;
      if (!this.timer) this.timer = window.setInterval(() => this.pluck(), 2800);
      return;
    }
    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = 0.2;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 680;
    filter.Q.value = 0.7;
    filter.connect(master).connect(ctx.destination);
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.07;
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start();
    const notes = [110, 164.81, 220];
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = index === 2 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = index === 0 ? -6 : 7;
      gain.gain.value = 0.08;
      osc.connect(gain).connect(filter);
      osc.start();
    });
    this.ctx = ctx;
    this.master = master;
    this.timer = window.setInterval(() => this.pluck(), 2800);
  }

  private pluck(): void {
    if (!this.enabled || !this.ctx || !this.master) return;
    const scale = [220, 261.63, 329.63, 392, 440];
    const freq = scale[Math.floor(Math.random() * scale.length)];
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.03, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    osc.connect(gain).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.5);
  }

  private stop(): void {
    if (this.master) this.master.gain.value = 0;
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = 0;
    }
  }
}
