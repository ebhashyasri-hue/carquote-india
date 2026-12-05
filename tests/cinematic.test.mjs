import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';

const app = await readFile(new URL('../public/app.js',import.meta.url),'utf8');
const setup = app.slice(app.indexOf('function setupFilm(){'),app.indexOf('async function setCity'));
function fixture({reduce=false,blocked=false,error=null}={}){
 const events=new Map(), classes=new Set(), labels={};
 const button={hidden:true,innerHTML:'',setAttribute(k,v){labels[k]=v;}};
 let plays=0;
 const v={paused:true,autoplay:!reduce,error,hidden:false,
  classList:{add:k=>classes.add(k),remove:k=>classes.delete(k)},
  addEventListener:(k,fn)=>events.set(k,fn),
  play(){plays++;if(blocked)return Promise.reject(new Error('Autoplay blocked'));this.paused=false;events.get('play')?.();events.get('playing')?.();return Promise.resolve();},
  pause(){this.paused=true;events.get('pause')?.();}
 };
 vm.runInNewContext(setup+'\nsetupFilm();',{$:s=>s==='#hero-film'?v:button,matchMedia:()=>({matches:reduce}),icon:x=>x});
 return {v,button,labels,classes,events,plays:()=>plays};
}
test('montage configures muted inline native looping and begins playback',()=>{
 const f=fixture();assert.equal(f.plays(),1);assert.equal(f.v.muted,true);assert.equal(f.v.defaultMuted,true);assert.equal(f.v.loop,true);assert.equal(f.v.playsInline,true);assert.equal(f.v.paused,false);assert.ok(f.classes.has('film-visible'));assert.equal(f.button.hidden,false);assert.equal(f.labels['aria-label'],'Pause background motion');assert.equal(f.events.has('ended'),false);
 f.v.pause();assert.equal(f.labels['aria-label'],'Resume background motion');
});
test('reduced-motion setting starts with the still image',()=>{
 const f=fixture({reduce:true});assert.equal(f.plays(),0);assert.equal(f.v.autoplay,false);assert.equal(f.v.paused,true);assert.ok(!f.classes.has('film-visible'));
});
test('autoplay rejection retains the poster and offers accessible motion control',async()=>{
 const f=fixture({blocked:true});await Promise.resolve();assert.ok(!f.classes.has('film-visible'));assert.equal(f.v.paused,true);assert.equal(f.button.hidden,false);
});
test('media error hides the video rather than covering the still image',()=>{
 const f=fixture();f.v.error={code:4};f.events.get('error')();assert.equal(f.v.hidden,true);assert.ok(!f.classes.has('film-visible'));assert.equal(f.button.hidden,true);
 const g=fixture({error:{code:4}});assert.equal(g.plays(),0);assert.equal(g.v.hidden,true);
});
