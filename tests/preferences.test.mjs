import test from 'node:test';
import assert from 'node:assert/strict';
import {readPreferences,savePreferences,resetPreferences} from '../src/preferences.js';
function storage(){const data=new Map();return {getItem:k=>data.has(k)?data.get(k):null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}}
test('preferences save and restore selection, volume, and favorites',()=>{const s=storage();const saved=savePreferences({selectedId:'aurora-calling',volume:.42,favorites:['aurora-calling','aurora-calling']},s);assert.equal(saved.volume,.42);assert.deepEqual(saved.favorites,['aurora-calling']);assert.equal(readPreferences(s).selectedId,'aurora-calling')});
test('volume is clamped and reset restores defaults',()=>{const s=storage();savePreferences({volume:4},s);assert.equal(readPreferences(s).volume,1);assert.equal(resetPreferences(s).volume,.75)});
