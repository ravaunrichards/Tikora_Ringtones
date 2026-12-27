let audioContext;
let activeSource = null;
let activeGain = null;
const decoded = new Map();

function getAudioContext() {
 const C = globalThis.AudioContext || globalThis.webkitAudioContext;
 if (!C) throw new Error('Audio preview is not supported by this browser.');
 audioContext ??= new C();
 return audioContext;
}

export async function previewRingtone(ringtone, { volume = 0.75, loop = false } = {}) {
 const item = typeof ringtone === 'string' ? (await import('./catalog.js')).getRingtone(ringtone) : ringtone;
 if (!item?.asset) throw new Error('Ringtone was not found in the catalog.');
 const context = getAudioContext();
 if (context.state === 'suspended') await context.resume();
 let buffer = decoded.get(item.id);
 if (!buffer) {
  const url = new URL('../' + item.asset, import.meta.url);
  const response = await fetch(url);
  if (!response.ok) throw new Error('Unable to load ringtone audio: ' + item.name);
  buffer = await context.decodeAudioData(await response.arrayBuffer());
  decoded.set(item.id, buffer);
 }
 stopRingtone();
 const source = context.createBufferSource();
 const gain = context.createGain();
 source.buffer = buffer;
 source.loop = Boolean(loop);
 gain.gain.value = Math.max(0, Math.min(1, Number(volume)));
 source.connect(gain);
 gain.connect(context.destination);
 activeSource = source;
 activeGain = gain;
 source.onended = () => { if (activeSource === source) { activeSource = null; activeGain = null; } };
 source.start();
 return { stop: stopRingtone };
}

export function setPreviewVolume(value) {
 if (activeGain && audioContext) activeGain.gain.setTargetAtTime(Math.max(0, Math.min(1, Number(value))), audioContext.currentTime, 0.025);
}

export function stopRingtone() {
 if (activeSource) { try { activeSource.stop(); } catch {} }
 activeSource = null;
 activeGain = null;
}
