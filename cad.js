/* PlanLine CAD - MIT */
(function(root){
'use strict';
const num = x => {const n=Number(x); if(!Number.isFinite(n)) throw Error('Invalid coordinate'); return n;};
function measure(e){
 if(e.type==='LINE') return {length:Math.hypot(e.x2-e.x1,e.y2-e.y1)};
 if(e.type==='CIRCLE') return {length:2*Math.PI*e.r,area:Math.PI*e.r*e.r};
 throw Error('Unsupported entity');
}
function exportDXF(entities){
 const out=[];const p=(a,b)=>out.push(a,b);
 p(0,'SECTION');p(2,'HEADER');p(9,'$ACADVER');p(1,'AC1009');p(0,'ENDSEC');
 p(0,'SECTION');p(2,'ENTITIES');
 for(const e of entities){
  if(e.type==='LINE'){p(0,'LINE');p(8,'0');p(10,num(e.x1));p(20,num(e.y1));p(30,0);p(11,num(e.x2));p(21,num(e.y2));p(31,0);}
  if(e.type==='CIRCLE'&&e.r>0){p(0,'CIRCLE');p(8,'0');p(10,num(e.x));p(20,num(e.y));p(30,0);p(40,num(e.r));}
 }
 p(0,'ENDSEC');p(0,'EOF');return out.join('\n')+'\n';
}
function importDXF(source){
 const rows=source.replace(/^\uFEFF/,'').replace(/\r/g,'').trim().split('\n');
 if(rows.length%2)throw Error('Malformed ASCII DXF: unpaired group code');
 let section='',entity=null,entities=[],skipped=0;
 function finish(){
  if(!entity)return;
  const d=entity.d; try {
   if(entity.type==='LINE'&&[10,20,11,21].every(k=>d[k]!==undefined))entities.push({type:'LINE',x1:num(d[10]),y1:num(d[20]),x2:num(d[11]),y2:num(d[21])});
   else if(entity.type==='CIRCLE'&&[10,20,40].every(k=>d[k]!==undefined)&&num(d[40])>0)entities.push({type:'CIRCLE',x:num(d[10]),y:num(d[20]),r:num(d[40])});
   else skipped++;
  }catch{skipped++;}
  entity=null;
 }
 let sawEntities=false;
 for(let i=0;i<rows.length;i+=2){
  let code=rows[i].trim(),value=rows[i+1].trim();
  if(code==='0'&&value==='SECTION'){finish();section='pending';continue;}
  if(section==='pending'&&code==='2'){section=value;if(value==='ENTITIES')sawEntities=true;continue;}
  if(code==='0'&&value==='ENDSEC'){finish();section='';continue;}
  if(section!=='ENTITIES')continue;
  if(code==='0'){finish();entity={type:value,d:{}};}else if(entity)entity.d[code]=value;
 }
 finish();if(!sawEntities)throw Error('No DXF ENTITIES section found');return {entities,skipped};
}
function rectangle(x1,y1,x2,y2){
 return [[x1,y1,x2,y1],[x2,y1,x2,y2],[x2,y2,x1,y2],[x1,y2,x1,y1]].map(([x1,y1,x2,y2])=>({type:'LINE',x1,y1,x2,y2}));
}
const api={measure,exportDXF,importDXF,rectangle};
if(typeof module!=='undefined')module.exports=api;else root.CAD=api;
})(typeof globalThis!=='undefined'?globalThis:this);
