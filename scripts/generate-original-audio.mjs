import fs from 'node:fs';
import path from 'node:path';
const rate=22050,noteSeconds=.36,tailSeconds=.22;
const melodies=[
 ['aurora-calling',[523.25,659.25,783.99,1046.5,783.99,659.25]],['prism-pulse',[659.25,783.99,987.77,783.99,659.25,523.25]],
 ['golden-hour',[392,493.88,587.33,659.25,587.33,493.88]],['ocean-current',[440,554.37,659.25,554.37,493.88,440]],
 ['midnight-drive',[329.63,392,493.88,587.33,493.88,392]],['soft-horizon',[523.25,587.33,659.25,783.99,659.25,587.33]],
 ['creator-loop',[587.33,698.46,783.99,880,783.99,698.46]],['calm-signal',[392,440,523.25,659.25,523.25,440]],
 ['neon-bloom',[659.25,830.61,987.77,1174.66,987.77,830.61]],['morning-light',[440,523.25,659.25,783.99,659.25,523.25]]
];
function makeWav(notes){const count=Math.floor(rate*(notes.length*noteSeconds+tailSeconds)),pcm=Buffer.alloc(count*2);for(let i=0;i<count;i++){const t=i/rate,k=Math.floor(t/noteSeconds);let s=0;if(k<notes.length){const local=t-k*noteSeconds,f=notes[k],env=Math.max(0,Math.min(1,local/.018)*Math.min(1,(noteSeconds-local)/.075));s=(Math.sin(2*Math.PI*f*t)+.22*Math.sin(4*Math.PI*f*t)+.06*Math.sin(6*Math.PI*f*t))*env*.2}const v=Math.max(-1,Math.min(1,s));pcm.writeInt16LE(v<0?Math.round(v*32768):Math.round(v*32767),i*2)}const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+pcm.length,4);h.write('WAVE',8);h.write('fmt ',12);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(rate,24);h.writeUInt32LE(rate*2,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);return Buffer.concat([h,pcm])}
for(const [id,notes] of melodies){const file=path.join('assets/ringtones',id+'.wav');fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,makeWav(notes))}
console.log('Generated',melodies.length,'original ringtone WAV files at',rate,'Hz.');
