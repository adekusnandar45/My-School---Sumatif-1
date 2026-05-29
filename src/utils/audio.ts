/**
 * Procedural Audio Engine using the Web Audio API.
 * This avoids external asset loading failures, is fully self-contained, 
 * and fits 100% into the client-side environment.
 */

let audioCtx: AudioContext | null = null;
let bgmInterval: number | null = null;
let activeOscillators: { osc: OscillatorNode; gain: GainNode }[] = [];
let isMutedGlobal = false;
let bgmActive = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    // Standard and prefix-free AudioContext
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  return audioCtx;
}

export function setMute(muted: boolean) {
  isMutedGlobal = muted;
  if (audioCtx) {
    if (muted) {
      audioCtx.suspend();
    } else {
      audioCtx.resume();
    }
  }
}

export function isMuted(): boolean {
  return isMutedGlobal;
}

export function playClick() {
  if (isMutedGlobal) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(600, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);

  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.1);
}

export function playSuccess() {
  if (isMutedGlobal) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume();

  const now = ctx.currentTime;
  const playNote = (freq: number, start: number, duration: number, volume = 0.05) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration - 0.02);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration);
  };

  // Upbeat arpeggio
  playNote(261.63, now, 0.15); // C4
  playNote(329.63, now + 0.1, 0.15); // E4
  playNote(392.00, now + 0.2, 0.15); // G4
  playNote(523.25, now + 0.3, 0.3, 0.08); // C5
}

export function playCorrect() {
  if (isMutedGlobal) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume();

  const now = ctx.currentTime;
  const playNote = (freq: number, start: number, duration: number, volume = 0.05) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration - 0.01);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration);
  };

  // High sweet success chime
  playNote(523.25, now, 0.15); // C5
  playNote(659.25, now + 0.08, 0.25, 0.06); // E5
}

export function playWrong() {
  if (isMutedGlobal) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume();

  const now = ctx.currentTime;
  
  const osc = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(120, now);
  osc.frequency.linearRampToValueAtTime(80, now + 0.3);

  osc2.type = "triangle";
  osc2.frequency.setValueAtTime(122, now);
  osc2.frequency.linearRampToValueAtTime(81, now + 0.3);

  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

  osc.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc2.start(now);
  osc.stop(now + 0.35);
  osc2.stop(now + 0.35);
}

export function playVoice(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  
  // Cancel any current utterances before playing
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US"; // Since the materials to speak are English sentences/rooms
  utterance.rate = 0.85; // Slightly slower, perfect for grade 3 kids learning English!
  utterance.pitch = 1.1; // Slightly higher pitch, friendly and clear
  
  // Apply a subtle volume attenuation if muted
  if (isMutedGlobal) {
    utterance.volume = 0;
  } else {
    utterance.volume = 0.8;
  }
  
  window.speechSynthesis.speak(utterance);
}

/**
 * Starts a gentle procedural ambient melody.
 * This synthesizes soft bell-like sounds on a warm pentatonic major scale 
 * that mimics a relaxing background music track.
 */
export function startBGM() {
  if (bgmActive) return;
  bgmActive = true;
  
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }

  // Pentatonic notes that sound beautiful and soft in sequence
  // C4, D4, E4, G4, A4, C5, D5, E5, G5
  const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99];
  let progressionStep = 0;

  const playBgmNote = () => {
    if (!bgmActive || isMutedGlobal) return;
    const innerCtx = getAudioContext();
    if (!innerCtx || innerCtx.state === "suspended") return;

    // Soft bells playing basic ambient patterns
    const now = innerCtx.currentTime;
    
    // Choose chord based on progression step to feel like a real track!
    // Chords: C Major (C E G), F Major (F A C), G Major (G B D), A Minor (A C E)
    // Bell notes
    const activeChords = [
      [261.63, 329.63, 392.00, 523.25], // C Major notes
      [349.23, 440.00, 523.25, 698.46], // F Major notes
      [392.00, 493.88, 587.33, 783.99], // G Major notes
      [440.00, 523.25, 659.25, 880.00], // A Minor notes
    ];

    const chord = activeChords[progressionStep % activeChords.length];
    progressionStep++;

    // Play a dual note pattern: base + high bell
    const baseFreq = chord[0];
    const bellFreq = chord[Math.floor(Math.random() * chord.length)];

    // Play base note (soft warm triangle pad)
    const baseOsc = innerCtx.createOscillator();
    const baseGain = innerCtx.createGain();
    baseOsc.type = "sine";
    baseOsc.frequency.setValueAtTime(baseFreq, now);
    baseGain.gain.setValueAtTime(0.012, now); // Extremely soft background level
    baseGain.gain.exponentialRampToValueAtTime(0.001, now + 3.5);
    baseOsc.connect(baseGain);
    baseGain.connect(innerCtx.destination);
    baseOsc.start(now);
    baseOsc.stop(now + 3.5);

    // Play high bell note (soft sine chime) after a short delay
    setTimeout(() => {
      if (!bgmActive || isMutedGlobal) return;
      const delayedCtx = getAudioContext();
      if (!delayedCtx) return;
      
      const bellOsc = delayedCtx.createOscillator();
      const bellGain = delayedCtx.createGain();
      bellOsc.type = "sine";
      bellOsc.frequency.setValueAtTime(bellFreq, delayedCtx.currentTime);
      bellGain.gain.setValueAtTime(0.008, delayedCtx.currentTime);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, delayedCtx.currentTime + 1.8);
      
      bellOsc.connect(bellGain);
      bellGain.connect(delayedCtx.destination);
      bellOsc.start(delayedCtx.currentTime);
      bellOsc.stop(delayedCtx.currentTime + 1.8);
    }, 600);
  };

  // Run immediately and then on a relaxed interval (every 4 seconds)
  playBgmNote();
  bgmInterval = window.setInterval(playBgmNote, 4000);
}

export function stopBGM() {
  bgmActive = false;
  if (bgmInterval) {
    clearInterval(bgmInterval);
    bgmInterval = null;
  }
}
