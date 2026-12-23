const sites={"main":"大学生成长实验室","sim":"虚拟实验室","lab":"高中实验台","net":"协议实验室","edu":"课堂工具箱","onebox":"工具箱","shijuan":"试卷库","word":"单词实验室","media":"快闪","chatgpt":"图文登录教程"};
// One-way messages, exact origin allowlist. No profile data sent back.
addEventListener('message',e=>{
 const {site,key,counts}=e.data||{};
 if(e.source!==parent||typeof site!=='string'||!Object.hasOwn(sites,site)||site==='main'||e.origin!=='https://'+site+'.dxsczsys.com')return;
 try{
  if(localStorage.getItem('dx.pause'))return;
  const file=e.data.download;
  if(site==="shijuan"&&typeof file==="string"&&/^p[0-9]+$/.test(file)){
   const list=JSON.parse(localStorage.getItem("dx.files")||"[]"),id=site+":"+file;
   localStorage.setItem("dx.files",JSON.stringify([id,...list.filter(k=>k!==id)].slice(0,8)));
  }
  if(typeof key==='string'&&/^[a-zA-Z0-9_\u4e00-\u9fff-]{0,40}$/.test(key)){
   const name='dx.history.'+site;
   const prev=JSON.parse(localStorage.getItem(name)||'[]');
   localStorage.setItem(name,JSON.stringify([[site+':'+key,Date.now()],...prev.filter(v=>v[0]!==site+':'+key)].slice(0,10)));
  }
  if(Array.isArray(counts)&&counts.length===2&&counts.every(n=>Number.isSafeInteger(n)&&n>=0&&n<1e7))
   localStorage.setItem('dx.stats.'+site,JSON.stringify(counts));
 }catch{}
});
