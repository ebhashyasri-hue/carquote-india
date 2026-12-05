import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {catalogue} from '../src/db.mjs';
const media=new URL('../public/media/',import.meta.url);
test('release media matches the active catalogue and has per-file attribution',async()=>{
 const expected=catalogue.flatMap(c=>c[8].map(n=>n+'.webp'));assert.equal(catalogue.length,26);assert.equal(new Set(catalogue.map(c=>c[1])).size,10);assert.equal(expected.length,26);
 const actual=(await readdir(media)).filter(n=>/\.(webp|mp4)$/i.test(n));assert.deepEqual(actual.sort(),[...expected,'carquote-poster.webp','carquote-montage.mp4'].sort());
 const md=await readFile(new URL('../MEDIA_CREDITS.md',import.meta.url),'utf8'),html=await readFile(new URL('credits.html',media),'utf8');
 for(const name of expected){assert.ok(md.includes('### `'+name+'`'),name);assert.ok(html.includes('<code>'+name+'</code>'),name);const data=await readFile(new URL(name,media));assert.equal(data.subarray(0,4).toString(),'RIFF');assert.equal(data.subarray(8,12).toString(),'WEBP');}
 assert.doesNotMatch(md,/Siddharth Antre/);assert.match(md,/Audi lighting detail/);assert.match(md,/Explorer Rider/);assert.match(html,/https:\/\/creativecommons\.org\/licenses/);
});
