const interval = 0.325;
const harmonics = [
  [1, 1, 1],
  [1.498, 0.34, 0.7],
  [3, 0.14, 0.35],
  [5, 0.045, 0.16],
];
const patterns = [
  [0, -1, -1, 2, 3, -1, 1, -1],
  [2, -1, 0, -1, -1, 3, -1, 1],
  [0, 1, -1, -1, 3, 2, -1, -1],
];
const score = [
  [82.41, 164.81, 246.94, 369.99, 392],
  [65.41, 196, 246.94, 329.63, 493.88],
  [98, 146.83, 220, 293.66, 369.99],
  [92.5, 185, 277.18, 369.99, 440],
];

/** Clocked in audio time. Each phrase shares a filtered stereo echo. */
export class MythicAudio {
  private ctx?: AudioContext;
  private bus?: GainNode;
  private echo?: DelayNode;
  private timer = 0;
  private next = 0;
  private beat = 0;
  private lastCue = -1;
  enabled = false;

  toggle(): boolean {
    if (!window.AudioContext) return false;
    const ctx = (this.ctx ??= new AudioContext());
    if (!this.bus) {
      const bus = (this.bus = ctx.createGain());
      bus.gain.value = 0;
      bus.connect(ctx.destination);
      this.echo = ctx.createDelay();
      this.echo.delayTime.value = interval * 1.5;
      const damping = ctx.createBiquadFilter();
      damping.frequency.value = 2100;
      const wet = ctx.createGain();
      wet.gain.value = 0.26;
      this.echo.connect(damping).connect(wet).connect(bus);
      wet.connect(this.echo);
    }
    this.enabled = !this.enabled;
    const t = ctx.currentTime;
    this.bus.gain.cancelScheduledValues(t);
    this.bus.gain.setTargetAtTime(this.enabled ? 0.64 : 0, t, 0.035);
    clearInterval(this.timer);
    if (this.enabled) {
      void ctx.resume();
      this.next = t + 0.04;
      this.beat = 0;
      this.schedule();
      this.timer = window.setInterval(() => this.schedule(), 90);
    }
    return this.enabled;
  }

  private note(hz: number, time: number, duration: number, level: number, pan: number, soft = false) {
    if (!this.ctx || !this.bus || !this.echo) return;
    const c = this.ctx;
    const stereo = c.createStereoPanner();
    stereo.pan.value = pan;
    stereo.connect(this.bus);
    stereo.connect(this.echo);
    for (const [ratio, volume, sustain] of soft
      ? [
          [1, 1, 1],
          [1.005, 0.45, 0.92],
        ]
      : harmonics) {
      const osc = c.createOscillator();
      osc.frequency.value = hz * ratio;
      const amp = c.createGain();
      const end = time + duration * sustain;
      amp.gain.setValueAtTime(0, time);
      amp.gain.linearRampToValueAtTime(level * volume, time + (soft ? 0.38 : 0.012));
      amp.gain.exponentialRampToValueAtTime(0.00001, end);
      osc.connect(amp).connect(stereo);
      osc.start(time);
      osc.stop(end + 0.01);
    }
  }

  blip(hz = 659.26) {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    if (t - this.lastCue < 0.12) return;
    this.lastCue = t;
    this.note(hz, t, 0.46, 0.075, -0.24);
    this.note(hz * 1.5, t + 0.085, 0.6, 0.036, 0.24);
  }

  private schedule() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.next < now) this.next = now + 0.02;
    while (this.next < now + 0.25) {
      const step = this.beat % 8;
      const bar = Math.floor(this.beat / 8);
      const [root, ...chord] = score[bar % score.length];
      if (!step) {
        this.note(root, this.next, interval * 11, 0.095, 0, true);
        this.note(root * 1.5, this.next, interval * 9, 0.038, -0.32, true);
      }
      const degree = patterns[bar % patterns.length][step];
      if (degree >= 0) {
        const octave = bar % 8 === 6 && step > 3 ? 2 : 1;
        this.note(
          chord[degree] * octave,
          this.next,
          interval * 5,
          step % 2 ? 0.044 : 0.085,
          Math.sin(this.beat * 1.7) * 0.45,
        );
      }
      this.next += interval;
      this.beat++;
    }
  }
}
