import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ringtones} from '../src/catalog.js';
test('every released catalog entry points to a valid PCM WAV',()=>{for(const item of ringtones){assert.equal(item.status,'ready',item.id);const data=fs.readFileSync(item.asset);assert.equal(data.toString('ascii',0,4),'RIFF');assert.equal(data.toString('ascii',8,12),'WAVE');assert.equal(data.readUInt16LE(20),1);assert.equal(data.readUInt16LE(22),1);assert.equal(data.readUInt32LE(24),22050);assert.equal(data.readUInt16LE(34),16);assert.equal(item.license,'CC0-1.0')}});
