'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'courier.html'),'utf8');
const data=JSON.parse(fs.readFileSync(path.join(__dirname,'courier-levels.json'),'utf8'));
assert.deepEqual(data,JSON.parse(html.match(/<script id="mapdata" type="application\/json">([^<]*)<\/script>/)[1]));
const src=html.slice(html.indexOf('const dirs='),html.indexOf("const cv=$('panel')"));
const {trace,nearest}=vm.runInNewContext(src+';({trace,nearest})',{}, {timeout:500});
function independent(m,n){
 let x=-1,y=m.source,dx=1,dy=0;
 const find=arr=>arr.findIndex(([a,b])=>x===a&&y===b);
 let stamps=0;
 for(let step=0;step<200;step++){
  x+=dx;y+=dy;
  if(x<0||x>6||y<0||y>6)return x===7&&y===m.exit&&stamps===(1<<m.stations.length)-1;
  if(find(m.rocks)!==-1)return false;
  const j=find(m.mirrors),k=find(m.stations);
  if(k!==-1)stamps|=1<<k;
  if(j!==-1)[dx,dy]=(1<<j)&n?[dy,dx]:[-dy,-dx];
 }
 throw new Error('non-terminating path');
}
const dist=(x,y)=>(x^y).toString(2).replace(/0/g,'').length;
let configs=0;
for(const [i,m] of data.entries()){
 const all=[...m.mirrors,...m.stations,...m.rocks];
 assert.equal(new Set(all.map(p=>p.join(','))).size,all.length);
 assert(all.every(p=>p.length===2&&p.every(x=>Number.isInteger(x)&&x>=0&&x<=6)));
 const solutions=[];for(let n=0;n<(1<<m.mirrors.length);n++){
  const win=independent(m,n);
  assert.equal(trace(m,n).reason==='sent',win);
  if(win)solutions.push(n);configs++;
 }
 const best=n=>Math.min(...solutions.map(s=>dist(n,s)));
 assert.equal(best(m.initial),m.par);
 let n=m.initial,moves=[];
 for(let j=0;j<m.par;j++){
  const a=nearest(m,n);assert(a&&a.first>=0);
  n^=1<<a.first;
  assert.equal(best(n),m.par-j-1);moves.push(a.first);
 }
 assert(independent(m,n));
 console.log('Level',i+1,'optimal',m.par,'solutions',solutions.length,'mirror indices',moves.join(','));
}
console.log('PASS',configs,'orientations;',data.length,'optimal hint routes');
