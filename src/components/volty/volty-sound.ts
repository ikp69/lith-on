import { isMuted } from "./volty-storage";

/**
 * VOLTY's sound effects, synthesised with the Web Audio API (no audio files).
 *
 * Browsers only allow sound after the visitor has clicked, tapped or pressed a
 * key on the page (sticky user activation), which is also design.md §18's rule.
 * Before that, the effect is skipped silently, never queued to play late.
 */

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined" || isMuted() || !navigator.userActivation?.hasBeenActive) {
    return null;
  }
  try {
    ctx ??= new AudioContext();
  } catch {
    return null;
  }
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => null);
  }
  return ctx;
}

/** A soft, low thud: a falling sine "body" plus a short low-passed noise burst. */
export function playThud() {
  const ac = audio();
  if (!ac) {
    return;
  }
  const t = ac.currentTime;

  const body = ac.createOscillator();
  const bodyGain = ac.createGain();
  body.type = "sine";
  body.frequency.setValueAtTime(140, t);
  body.frequency.exponentialRampToValueAtTime(40, t + 0.28);
  bodyGain.gain.setValueAtTime(0.0001, t);
  bodyGain.gain.exponentialRampToValueAtTime(0.55, t + 0.012);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
  body.connect(bodyGain).connect(ac.destination);
  body.start(t);
  body.stop(t + 0.55);

  const length = Math.floor(ac.sampleRate * 0.16);
  const buffer = ac.createBuffer(1, length, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2;
  }
  const noise = ac.createBufferSource();
  const lowpass = ac.createBiquadFilter();
  const noiseGain = ac.createGain();
  noise.buffer = buffer;
  lowpass.type = "lowpass";
  lowpass.frequency.value = 800;
  noiseGain.gain.value = 0.35;
  noise.connect(lowpass).connect(noiseGain).connect(ac.destination);
  noise.start(t);
}
