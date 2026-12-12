// A short original chiptune. Nothing starts until the player turns on sound.
const tune = [64, 67, 72, 71, 69, 67, 64, 62, 60, 64, 67, 69, 67, 0, 62, 64,
  65, 69, 72, 76, 74, 72, 69, 65, 64, 67, 69, 62, 60, 0, 0, 0];
const bass = [48, 43, 45, 40, 41, 45, 43, 48];
let context;
let interval;
let index = 0;

function tone(midi, duration, volume, wave = 'triangle', delay = 0) {
  if (!context || !midi) return;
  const osc = context.createOscillator();
  const gain = context.createGain();
  const start = context.currentTime + delay;
  osc.type = wave;
  osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(context.destination);
  osc.start(start);
  osc.stop(start + duration);
}

export function toggleMusic() {
  if (interval) {
    clearInterval(interval);
    interval = null;
    context.suspend();
    return false;
  }
  context ||= new AudioContext();
  context.resume();
  interval = setInterval(() => {
    if (document.hidden) return;
    if (index % 4 === 0) tone(bass[index / 4], 1.1, 0.095);
    tone(tune[index], 0.42, 0.045, 'square');
    if (index % 2) tone(bass[Math.floor(index / 4)] + 19, 0.23, 0.05);
    index = (index + 1) % tune.length;
  }, 275);
  return true;
}

export function chime(success = false) {
  if (!interval) return;
  tone(76, 0.13, 0.09);
  if (success) {
    tone(79, 0.17, 0.10, 'triangle', 0.09);
    tone(84, 0.29, 0.11, 'triangle', 0.18);
  }
}
