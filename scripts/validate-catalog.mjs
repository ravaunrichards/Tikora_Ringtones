import fs from 'node:fs';
import path from 'node:path';
const file='catalog/catalog.json';
const catalog=JSON.parse(fs.readFileSync(file,'utf8'));
if(catalog.schemaVersion!==1||!Array.isArray(catalog.items)||catalog.items.length===0) throw new Error('Invalid ringtone catalog schema');
const ids=new Set();
for(const item of catalog.items){
 if(!item.id||ids.has(item.id)) throw new Error('Missing or duplicate ID: '+item.id);
 ids.add(item.id);
 if(!item.name||!item.category||!item.asset||!item.asset.startsWith('assets/ringtones/')) throw new Error('Invalid metadata: '+item.id);
 if(item.status==='ready'){
  const assetPath=path.resolve(item.asset);
  if(!assetPath.startsWith(path.resolve('assets/ringtones')+path.sep)) throw new Error('Asset path escapes ringtone folder: '+item.id);
  if(!fs.existsSync(assetPath)) throw new Error('Missing released audio: '+item.asset);
  const bytes=fs.readFileSync(assetPath);
  if(bytes.length<44||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WAVE') throw new Error('Invalid WAV container: '+item.asset);
  if(item.format!=='wav'||item.codec!=='pcm_s16le'||item.sampleRate!==22050||item.channels!==1) throw new Error('Unexpected audio format metadata: '+item.id);
  if(item.license!=='CC0-1.0') throw new Error('Missing or unsupported asset license: '+item.id);
 }
}
console.log('Ringtone catalog valid:',catalog.items.length,'entries;',catalog.items.filter(x=>x.status==='ready').length,'released WAV assets.');
