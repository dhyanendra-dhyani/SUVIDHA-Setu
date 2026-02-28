/* ─── Audio Earcons via Web Audio API ─── */
let audioCtx = null;

function getCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}

function playTone(freq, duration, type = 'sine', gain = 0.15) {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.value = gain;
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
}

/** Soft 880Hz — "I'm listening" */
export function playListeningSound() {
    playTone(880, 0.15, 'sine', 0.1);
}

/** Ascending 523→659→784 — "Done / Success" */
export function playSuccessSound() {
    const ctx = getCtx();
    [523, 659, 784].forEach((f, i) => {
        setTimeout(() => playTone(f, 0.15, 'sine', 0.12), i * 150);
    });
}

/** Descending 300→200 — "Error" */
export function playErrorSound() {
    playTone(300, 0.2, 'sawtooth', 0.1);
    setTimeout(() => playTone(200, 0.2, 'sawtooth', 0.1), 200);
}

/** 440Hz pulsing 3 times — "Working on it" */
export function playProcessingSound() {
    [0, 200, 400].forEach((delay) => {
        setTimeout(() => playTone(440, 0.1, 'sine', 0.08), delay);
    });
}

/** Short 600Hz click — "Page changed" */
export function playNavigationSound() {
    playTone(600, 0.1, 'sine', 0.1);
}

/** Simple 440Hz chime for page narration start */
export function playChime() {
    playTone(440, 0.2, 'triangle', 0.12);
}
