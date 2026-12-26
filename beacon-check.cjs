'use strict';
const {readFileSync}=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=readFileSync(path.join(__dirname,'beacon.html'),'utf8');
const first=src.indexOf('const clamp='),last=src.indexOf('for(let i=0;i<25',first);
assert(first>0&&last>first);
const pose=vm.runInNewContext(src.slice(first,last)+'\npose',{}, {timeout:1000});
const count=[0,0,0,0,0];let lastPose;
for(let i=0;i<=180;i++){
 const p=pose(i);
 assert(Object.values(p).every(Number.isFinite));
 if(i<180) count[p.phase]++;
 assert(p.x>=276&&p.x<=500&&p.mask>=0&&p.mask<=395);
 if(i>=153)assert.deepEqual(p,pose(180));
 if(lastPose){assert(p.x<=lastPose.x);assert(p.mask>=lastPose.mask);assert(p.diskY<=lastPose.diskY)}
 lastPose=p;
}
assert.deepEqual(count,[32,40,43,38,27]);
assert.equal(pose(0).diskAlpha,0);assert.equal(pose(72).diskY,-30);
assert.equal(pose(115).waveY,0);assert.equal(pose(115).secondY,0);
assert.equal(pose(148).x,276);assert.equal(pose(153).mask,395);
console.log('PASS 181 poses | 180 frame intervals | final hold 27 frames');
