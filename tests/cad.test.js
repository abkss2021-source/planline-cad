const test=require('node:test'),assert=require('node:assert/strict'),CAD=require('../cad.js');
test('rectangle creates four lines with correct perimeter',()=>{const r=CAD.rectangle(0,0,3000,2000);assert.equal(r.length,4);assert.equal(r.reduce((a,e)=>a+CAD.measure(e).length,0),10000)});
test('circle measurements',()=>{let m=CAD.measure({type:'CIRCLE',x:0,y:0,r:1000});assert.equal(m.area,Math.PI*1e6);assert.equal(m.length,2000*Math.PI)});
test('DXF round trip',()=>{let e=[...CAD.rectangle(-300,400,1200,2300),{type:'CIRCLE',x:200,y:-400,r:500}];assert.deepEqual(CAD.importDXF(CAD.exportDXF(e)),{entities:e,skipped:0})});
test('invalid or unsupported entities are counted',()=>{let a=CAD.importDXF('0\nSECTION\n2\nENTITIES\n0\nTEXT\n1\nhello\n0\nCIRCLE\n10\n0\n20\n0\n40\n-1\n0\nENDSEC\n0\nEOF\n');assert.equal(a.skipped,2);assert.equal(a.entities.length,0)});
test('reject malformed input',()=>assert.throws(()=>CAD.importDXF('not dxf')));
