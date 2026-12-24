// Embervale Atlas — tiny synthesized chimes; no audio files, no network.
let ctx = null;
function ensureContext() {
  if (!ctx && typeof window !== 'undefined' && window.AudioContext) ctx = new window.AudioContext();
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
export function chime(notes = [660, 880]) {
  const ac = ensureContext();
  if (!ac) return;
  notes.forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, ac.currentTime + i * 0.09);
    gain.gain.exponentialRampToValueAtTime(0.12, ac.currentTime + i * 0.09 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + i * 0.09 + 0.35);
    osc.connect(gain).connect(ac.destination);
    osc.start(ac.currentTime + i * 0.09);
    osc.stop(ac.currentTime + i * 0.09 + 0.4);
  });
}
export const questChime = () => chime([523, 659, 784, 1046]);
export const discoveryChime = () => chime([880, 1174]);
export const mountChime = () => chime([392, 587]);
