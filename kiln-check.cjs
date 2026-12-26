'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'kiln.html'),'utf8');
const start=source.indexOf('const rates='),end=source.indexOf('let date=',start);
assert(start>0&&end>start);
const {days,analyze}=vm.runInNewContext(source.slice(start,end)+'\n;({days,analyze})',{}, {timeout:1000});
assert.equal(days.length,14);assert.equal(days.flat().length,1344);
const output=['date,time,kiln_kW,dryer_kW,air_kW,tariff_cny_kWh'];
let checked=0;
const pad=n=>String(n).padStart(2,'0');
function refPrice(i){return i<28||i>91 ? .32 : (i>=40&&i<=47)||(i>=56&&i<=71)?1.08:.66}
for(let d=0;d<14;d++)for(let i=0;i<96;i++){
 const vals=days[d][i].map(v=>v===null?'':(v/10).toFixed(1));
 output.push(['2026-11-'+pad(d+2),pad(Math.floor(i/4))+':'+pad(15*(i%4)),...vals,refPrice(i).toFixed(2)].join(','));
}
if(process.argv[2]==='--csv'){process.stdout.write(output.join('\n')+'\n');process.exit(0)}
const close=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' vs '+b);
const fromCsv=(d,i,m)=>{
 const row=output[1+d*96+i].split(',').slice(2,5);
 const fields=m?[row[m-1]]:row;
 return fields.includes('')?null:fields.reduce((a,v)=>a+Number(v),0);
};
for(let d=7;d<14;d++)for(let m=0;m<4;m++){
 const a=analyze(d,m,100);
 let peak=0,kwh=0,pay=0,total=0,old=0,now=0,over=0;
 for(let i=0;i<96;i++){
  checked++;const p=fromCsv(d,i,m),prev=fromCsv(d-7,i,m);
  if(p===null){assert.equal(a.a[i],null);continue}
  peak=Math.max(peak,p);if(Math.round(p*10)>1000)over++;
  kwh+=p/4;pay+=p*refPrice(i)/4;total++;
  if(prev!==null){now+=p;old+=prev}
 }
 close(a.kwh,kwh);close(a.yuan,pay);close(a.max,peak);assert.equal(a.slots,total);assert.equal(a.violations.length,over);close(a.delta,(now-old)/old*100);
}
assert.equal(analyze(11,0,100).violations.length,6);
assert.equal(analyze(9,0,100).slots,93);assert.equal(analyze(9,1,100).slots,96);assert.equal(analyze(11,0,129.2).violations.length,0);
console.log('PASS '+checked+' intervals, 28 daily summaries, 4 exception checks');
