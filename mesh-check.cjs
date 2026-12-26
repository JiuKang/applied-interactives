'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname,'mesh.html'),'utf8');
const mathStart = html.indexOf('function calculate(');
const mathEnd = html.indexOf('function outline(');
assert(mathStart>0 && mathEnd>mathStart);
const constants = html.match(/, PI=Math\.PI, (.+?);\n/);
assert(constants);
const calculate = vm.runInNewContext('const PI=Math.PI, '+constants[1]+';\n'+html.slice(mathStart,mathEnd)+'\ncalculate',{}, {timeout:500});
function close(x,y) {assert(Number.isFinite(x) && Math.abs(x-y)<1e-8, x+' differs from '+y)}
let cases=0, min=Infinity, max=-Infinity;
for(const z1 of [18,19,24,40,53,54]) for(const z2 of [18,25,38,53,80]) for(const m of [1,1.25,2,3.5,4]) for(const dir of [-1,1]){
 const r=calculate([z1,z2,m,75,2.5,91],dir),theta=Math.PI/9;
 // Dimensionless expression from tooth counts, independent of the module.
 const span=z=>Math.sqrt((z+2)**2-(z*Math.cos(theta))**2)-z*Math.sin(theta);
 const ratio=(span(z1)+span(z2))/(2*Math.PI*Math.cos(theta));
 close(r.eps,ratio);
 close(r.a,m*(z1+z2)/2);
 close(r.n1,dir*75);
 close(r.n1*z1,-r.n2*z2);
 close(Math.abs(r.n2)*r.t2,75*2.5*.91);
 close(r.meshHz,75*z1/60);
 close(r.A.ra,r.A.r+m);
 close(r.B.rf,r.B.r-1.25*m);
 assert(r.eps>1 && r.eps<2);
 min=Math.min(min,r.eps);max=Math.max(max,r.eps);cases++;
}
const a=calculate([24,48,2,60,3,96],1);
close(a.n2,-30);close(a.t2,5.76);close(a.a,72);
const b=calculate([54,18,2.5,30,6,93],-1);
close(b.n2,90);close(b.t2,1.86);close(b.a,90);
const c=calculate([18,80,4,0,1,100],1);
close(c.n2,0);close(c.meshHz,0);
console.log('PASS '+cases+' configurations + 3 fixtures | contact ratio '+min.toFixed(6)+' .. '+max.toFixed(6));
