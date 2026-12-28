/**
 * Tiny Web Audio API retro sound effects — zero external audio files.
 * Gracefully no-ops if AudioContext is unavailable or muted.
 */

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function playTone(
  frequency: number,
  durationSec: number,
  type: OscillatorType = "square",
  gainValue = 0.05,
) {
  const ctx = getContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gain.gain.setValueAtTime(gainValue, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationSec);
  } catch {
    // Audio playback blocked or unavailable
  }
}

export function playEatSound() {
  playTone(580, 0.07, "triangle", 0.07);
  window.setTimeout(() => playTone(820, 0.08, "triangle", 0.06), 45);
}

export function playGameOverSound() {
  playTone(240, 0.14, "sawtooth", 0.05);
  window.setTimeout(() => playTone(160, 0.2, "sawtooth", 0.05), 110);
}
