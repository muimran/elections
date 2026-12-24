(function(){var W='https://bd-election-2026-api.imran271828.workers.dev/api/',D='/elections-data/bd/',o=window.fetch;
function b(k,n){var h=0x811c9dc5;for(var i=0;i<k.length;i++){h^=k.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h%n}
function J(x,s){return new Response(JSON.stringify(x),{status:s,headers:{'content-type':'application/json'}})}
window.fetch=function(input,init){var u=typeof input==='string'?input:input&&input.url||String(input);
if(u.indexOf(W)!==0||u.indexOf(W+'llm')===0)return o.apply(window,arguments);
var U=new URL(u),q=U.searchParams,p=U.pathname.slice(5),bn=q.get('lang')==='bn',opt=init&&init.signal?{signal:init.signal}:undefined;
function get(rel){return o.call(window,D+rel,opt)}
function file(rel){return bn?get('bn/'+rel).then(function(r){return r.status===404?get(rel):r}):get(rel)}
function pick(rel,key){return file(rel).then(function(r){return r.ok?r.json():null}).then(function(d){return d&&d[key]!==undefined?J(d[key],200):null})}
var none=function(){return J({error:'Not found'},404)};
switch(p){
case 'meta':case 'summary':case 'admin/search-index':case 'stations/turnout3d':return file(p+'.json');
case 'stations/points':return file(q.get('minimal')==='1'?'stations/points-minimal.json':'stations/points.json');
case 'admin/layer':var l=q.get('level')||'District',t=q.get('part');return file('admin/layer/'+l+(l==='Union'&&t!==null&&/^[0-7]$/.test(t)?'-part-'+t:'')+'.json');
case 'query-data':return file('query-data/'+(q.get('level')||'Constituency')+'.json');
case 'admin/feature':var id=q.get('id')||'';return pick('admin/feature/'+b(id,128)+'.json',id).then(function(r){return r||none()});
case 'stations/detail':var i=Number(q.get('i'));return pick('stations/detail/'+Math.floor(i/200)+'.json',i).then(function(r){return r||none()});
case 'ridgeline':var a=q.get('unit'),m=q.get('name');if(!a&&!m)return get('ridgeline.json');var k=(a||'')+'|'+(m||'');
return get('ridgeline/'+b(k,128)+'.json').then(function(r){return r.ok?r.json():null}).then(function(d){return d&&k in d?J(d[k],200):get('ridgeline/empty.json')});
}return Promise.resolve(none())}})();
