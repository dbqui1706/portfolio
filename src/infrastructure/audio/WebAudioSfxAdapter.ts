import type { IAudioFeedbackService } from '../../core/ports/portfolioPorts';
import type { SfxCue } from '../../core/types/portfolio';

/**
 * Lightweight Web Audio API sound synthesizer providing refined, tactile Apple-style audio cues.
 * Requires zero external MP3 assets and degrades silently in unsupported environments.
 */
export class WebAudioSfxAdapter implements IAudioFeedbackService {
  private enabled: boolean;
  private context: AudioContext | null = null;

  constructor(initialEnabled = true) {
    this.enabled = initialEnabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.play('click');
    }
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.context) {
      this.context = new AudioCtx();
    }
    if (this.context.state === 'suspended') {
      void this.context.resume().catch(() => undefined);
    }
    return this.context;
  }

  play(cue: SfxCue): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    switch (cue) {
      case 'hover':
        this.tone(ctx, 760, 880, 0.032, 0.014, 'sine', now);
        break;
      case 'click':
        this.tone(ctx, 520, 680, 0.055, 0.035, 'triangle', now);
        break;
      case 'grab':
        this.tone(ctx, 320, 460, 0.06, 0.04, 'sine', now);
        break;
      case 'release':
        this.tone(ctx, 440, 290, 0.08, 0.03, 'sine', now);
        break;
      case 'hudScan':
        this.tone(ctx, 420, 960, 0.24, 0.032, 'sine', now);
        this.tone(ctx, 840, 1280, 0.18, 0.018, 'triangle', now + 0.04);
        break;
      case 'success':
        this.tone(ctx, 523.25, 523.25, 0.12, 0.04, 'sine', now);
        this.tone(ctx, 659.25, 659.25, 0.14, 0.04, 'sine', now + 0.08);
        this.tone(ctx, 783.99, 783.99, 0.22, 0.045, 'sine', now + 0.16);
        break;
    }
  }

  private tone(
    ctx: AudioContext,
    startFreq: number,
    endFreq: number,
    duration: number,
    peakGain: number,
    type: OscillatorType,
    startTime: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  dispose(): void {
    if (this.context) {
      void this.context.close().catch(() => undefined);
      this.context = null;
    }
  }
}
