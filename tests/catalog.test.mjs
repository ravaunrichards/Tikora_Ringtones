import test from 'node:test';
import assert from 'node:assert/strict';
import {filterRingtones,getRingtone,ringtones} from '../src/catalog.js';
test('catalog exposes ten uniquely identified ringtones',()=>{assert.equal(ringtones.length,10);assert.equal(new Set(ringtones.map(x=>x.id)).size,10)});
test('search finds ringtone by name and ID',()=>{const x=ringtones[0];assert.ok(filterRingtones({query:x.name}).some(y=>y.id===x.id));assert.ok(filterRingtones({query:x.id}).some(y=>y.id===x.id))});
test('favorites and category filters compose',()=>{const x=ringtones[0];assert.deepEqual(filterRingtones({category:x.category,favorites:[x.id],favoriteOnly:true}).map(y=>y.id),[x.id])});
test('unknown ringtone lookup returns null',()=>assert.equal(getRingtone('not-a-ringtone'),null));
