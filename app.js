(()=>{const site="main",sites={"main":"大学生成长实验室","sim":"虚拟实验室","lab":"高中实验台","net":"协议实验室","edu":"课堂工具箱","onebox":"工具箱","shijuan":"试卷库","word":"单词实验室","media":"快闪","chatgpt":"图文登录教程"};
const catalog=[["sim:","虚拟实验室",""],["lab:","高中实验台",""],["net:","协议实验室",""],["edu:","课堂工具箱",""],["onebox:","工具箱",""],["shijuan:","试卷库",""],["word:","单词实验室",""],["media:","快闪",""],["chatgpt:","图文登录教程",""],["sim:circuit","电路实验：串联与并联","物理"],["sim:buoyancy","浮力：沉浮之间","物理"],["sim:lever","杠杆平衡","物理"],["sim:pendulum","单摆与重力","物理"],["sim:acid","酸碱中和滴定","化学"],["sim:solution","溶液浓度与溶解","化学"],["sim:parabola","抛物线函数图像","数学"],["sim:prob","概率：大数定律","数学"],["sim:contour","等高线地形图","地理"],["sim:atmo","大气环流与风带","地理"],["sim:water","水循环","地理"],["sim:earth","地球运动：昼夜与四季","地理"],["sim:cell","细胞结构探索","生物"],["sim:optics","凸透镜成像","物理"],["sim:sound","声现象：音调、响度与音色","物理"],["sim:periodic","元素周期表探索","化学"],["sim:dna","DNA 双螺旋与碱基配对","生物"],["sim:tide","潮汐：月亮牵着海水走","地理"],["sim:typhoon","台风结构与等级","地理"],["sim:seismic","地震波：P 波与 S 波","地理"],["sim:conic","圆锥曲线：椭圆、双曲线、抛物线","数学"],["sim:functions","函数图像变换","数学"],["sim:galton","高尔顿板与正态分布","数学"],["sim:logic","逻辑门电路","信息技术"],["sim:neural","神经网络识数字","信息技术"],["sim:timeline","中国历史时间轴","历史"],["sim:wordbuild","词根词缀拼词","英语"],["sim:solar","太阳系行星轨道","天文"],["sim:color","色彩混合与配色","美术"],["sim:field","电场与磁场","物理"],["sim:wave","振动与波","物理"],["sim:gas","热力学：理想气体","物理"],["sim:photo","光电效应","物理"],["sim:spectrum","原子结构与光谱","化学"],["sim:vsepr","分子构型 VSEPR","化学"],["sim:orbital","原子轨道与电子云","化学"],["sim:electro","电化学：原电池与电解","化学"],["sim:ammonia","催化剂与合成氨","化学"],["sim:fluvial","流水地貌：侵蚀与沉积","地理"],["sim:karst","喀斯特地貌","地理"],["sim:rock","岩石循环","地理"],["sim:plate","板块运动","地理"],["sim:mendel","孟德尔杂交","生物"],["sim:immune","体液免疫","生物"],["sim:foodweb","生态系统食物网","生物"],["sim:solid","立体几何：旋转与三视图","数学"],["sim:pythagoras","勾股定理与尺规作图","数学"],["sim:fractal","分形几何","数学"],["sim:crypto","密码学：凯撒与哈希","信息技术"],["sim:cpu","从开关到 CPU","信息技术"],["sim:packet","数据包的旅程","信息技术"],["sim:battle","战役沙盘与疆域变迁","历史"],["sim:oracle","甲骨文与汉字演变","历史"],["sim:tense","英语时态开关","英语"],["sim:phonetic","发音舌位图","英语"],["sim:constellation","星座与四季星空","天文"],["sim:moonphase","月相与日月食","天文"],["sim:perspective","美术透视原理","美术"],["sim:shading","三大面五大调子","美术"],["sim:microscope","显微镜观察","生物"],["sim:evolution","植物一生与自然选择","生物"],["sim:gaslab","气体实验室与溶液晶体","化学"],["sim:pressure","压强与液体压强","物理"],["sim:density","密度测量","物理"],["sim:combustion","燃烧与灭火","化学"],["sim:photosynthesis","光合作用与呼吸作用","生物"],["sim:reflex","神经反射弧","生物"],["sim:trig","三角函数与单位圆","数学"],["sim:sequence","数列与递推","数学"],["sim:vector","向量与坐标","数学"],["sim:sorting","排序算法可视化","信息技术"],["sim:silkroad","丝绸之路","历史"],["sim:waterworks","古代水利工程","历史"],["sim:sail","大航海时代","历史"],["sim:industrial","工业革命机器演进","历史"],["sim:sentence","句子成分搭建","英语"],["sim:stellar","恒星的一生","天文"],["sim:pattern","传统纹样生成","美术"],["lab:projectile","平抛运动","物理"],["lab:pendulum","单摆周期","物理"],["lab:photoelectric","光电效应","物理"],["lab:lens","凸透镜成像","物理"],["lab:ammonia","合成氨平衡","che"],["lab:titration","酸碱中和滴定","che"],["lab:rate","化学反应速率","che"],["lab:galvanic","原电池","che"],["lab:mitosis","有丝分裂","生物"],["lab:photosynthesis","光合作用速率","生物"],["lab:enzyme","酶的活性","生物"],["lab:genetics","孟德尔分离定律","生物"],["lab:daynight","昼夜交替与晨昏线","地理"],["lab:elnino","厄尔尼诺与洋流","地理"],["lab:circulation","三圈环流与气压带","地理"],["lab:seasons","太阳直射点与四季","地理"],["onebox:pomodoro","番茄钟","效率学习"],["onebox:todo","待办清单","效率学习"],["onebox:countdown","倒计时","效率学习"],["onebox:prompter","提词器","效率学习"],["onebox:wordcount","字数统计","效率学习"],["onebox:idphoto","证件照裁剪","图片设计"],["onebox:imgcompress","图片压缩","图片设计"],["onebox:imgconvert","图片格式转换","图片设计"],["onebox:ascii","ASCII 字符画","图片设计"],["onebox:gradient","渐变生成","图片设计"],["onebox:color","颜色与配色","图片设计"],["onebox:qrcode","二维码生成","编码开发"],["onebox:base64","Base64 编解码","编码开发"],["onebox:hash","文本哈希","编码开发"],["onebox:password","密码生成器","编码开发"],["onebox:json","JSON 格式化","编码开发"],["onebox:timestamp","时间戳转换","编码开发"],["onebox:unit","单位换算","计算换算"],["onebox:loan","贷款 / 分期计算","计算换算"],["onebox:bmi","BMI 计算","计算换算"],["onebox:wheel","决策转盘","生活娱乐"],["onebox:danmaku","弹幕屏","生活娱乐"],["onebox:deadpixel","坏点检测","生活娱乐"],["onebox:ruler","屏幕尺子","生活娱乐"],["onebox:random","随机数 / 骰子","生活娱乐"],["onebox:game2048","2048 小游戏","生活娱乐"],["edu:zitie","字帖生成",""],["edu:kousuan","口算练习",""],["edu:dianming","随机点名",""],["edu:daojishi","倒计时",""],["edu:zhuanpan","抽奖转盘",""],["edu:fenzu","分组工具",""],["edu:pinyin","拼音练习",""],["edu:tingxie","英语听写",""],["edu:zuowei","座位表",""],["edu:chengji","成绩统计",""],["edu:zaoyin","课堂噪音计",""],["edu:baiban","白板",""],["net:dns","DNS","把域名翻译成 IP 地址"],["net:tcp","TCP","三次握手建连接，四次挥手断开"],["net:http","HTTP","浏览器与服务器的请求 / 响应"],["net:https","HTTPS","HTTP + TLS 加密与身份验证"],["net:udp","UDP","不握手、不重传，扔出去就不管"],["net:icmp","ICMP","Ping 背后的网络层信使"],["word:primary","小学词书","单词 英语"],["word:middle","初中词书","单词 英语"],["word:cet4","四级词书","单词 英语"],["word:cet6","六级词书","单词 英语"],["word:kaoyan","考研词书","单词 英语"],["word:ielts","雅思词书","单词 英语"],["word:toefl","托福词书","单词 英语"],["word:gre","GRE词书","单词 英语"],["word:high","高中词书","单词 英语"],["shijuan:小学","小学试卷","真题"],["shijuan:初中","初中试卷","真题"],["shijuan:高中","高中试卷","真题"],["shijuan:大学","大学试卷","真题"],["shijuan:四级","四级试卷","真题"],["shijuan:六级","六级试卷","真题"],["shijuan:考研","考研试卷","真题"],["shijuan:专项练习","专项练习试卷","真题"],["shijuan:wrong","试卷错题本",""],["word:wrong","单词错词本",""],["onebox:stitch","长图拼接",""],["onebox:tiles","九宫格切图",""],["onebox:resize","图片改尺寸",""],["onebox:watermark","文字水印",""],["onebox:compare","图片对比",""],["onebox:palette","照片取色",""],["onebox:quote","文字卡片",""],["onebox:budget","日常记账",""]];
const $=selector=>document.querySelector(selector);
const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el};
const resources={'main:exam':'kaoyan-zhongdian-fuxi.pdf','main:english':'gaopin-ci-duanyu.pdf'};
catalog.push(['main:exam','考研各科重点复习资料','PDF'],['main:english','英语高频词短语完整版','PDF']);
function rememberFile(id){if(!read('pause'))save('files',[id,...read('files').filter(k=>k!==id)].slice(0,8))}
document.querySelectorAll('#zlList a[download],#zlDownload').forEach(a=>a.addEventListener('click',()=>{
 const id=Object.keys(resources).find(key=>a.href.endsWith(resources[key]));if(id)rememberFile(id)
}));
const entry=new Map(catalog.map(row=>[row[0],row]));
const read=(key,fallback=[])=>{try{return JSON.parse(localStorage.getItem('dx.'+key)??'null')??fallback}catch{return fallback}};
const save=(key,value)=>{try{if(value===null)localStorage.removeItem('dx.'+key);else localStorage.setItem('dx.'+key,JSON.stringify(value));return true}catch{return false}};
const paperKey=k=>typeof k==='string'&&/^shijuan:p[0-9]+$/.test(k);
const favorites=new Set(read('stars').filter(key=>entry.has(key)||paperKey(key)));
let pending,loaded=false;
function fetchPapers(){
 if(pending)return;
 pending=fetch('./papers.json').then(r=>r.json()).then(data=>{
  for(const row of data){entry.set(row[0],row);catalog.push(row)}
  loaded=true;refresh();if(panel.open&&['收藏','最近'].includes(tab))drawCenter()
 }).catch(()=>{pending=null;loaded=true;refresh()})
}

const search=$('#projSearch'), hero=$('#homeHero'), hits=make('section');
hits.id='dxHits';hits.setAttribute('aria-label','搜索结果');hero.append(hits);
const panel=make('dialog');panel.id='dxCenter';panel.setAttribute('aria-labelledby','dxTitle');
document.body.append(panel);
const msg=make('p');msg.setAttribute('role','status');
function action(label,fn){const b=make('button',label);b.type='button';b.onclick=fn;return b}
function url(id){
 if(resources[id])return resources[id];
 const [k,key]=id.split(':');
 const base='https://'+k+'.dxsczsys.com/';
 return base+(key?'?item='+encodeURIComponent(key)+(k==='onebox'?'#tool/'+key:k==='edu'?'#'+key:''):'');
}
function remember(id){
 if(read('pause'))return;
 const k='history.'+id.split(':')[0];
 save(k,[[id,Date.now()],...read(k).filter(x=>x[0]!==id)].slice(0,10))
}
function renderRow([id,title,hint]){
 const site=id.split(':')[0],row=make('div',null,'dxRow'),a=make('a');
 a.href=url(id);a.onclick=()=>remember(id);
 if(resources[id]){a.download='';a.onclick=()=>{remember(id);rememberFile(id)}}
 const detail=id.endsWith(':')?'进入站点':sites[site]+(hint?' · '+hint:'');
 a.append(make('b',title),make('small',detail));
 const star=action('',()=>{
  if(favorites.has(id))favorites.delete(id);else favorites.add(id);
  if(!save('stars',[...favorites]))msg.textContent='请允许浏览器保存数据。';
  paint();if(panel.open)drawCenter();
 });
 function paint(){const on=favorites.has(id);star.textContent=on?'★':'☆';star.setAttribute('aria-label',(on?'取消收藏':'收藏')+title);star.setAttribute('aria-pressed',on)}
 paint();row.append(a,star);return row
}
const normalize=t=>t.toLowerCase().replace(/\s+/g,'').replace(/图片压缩/g,'压缩').replace(/背单词/g,'单词').replace(/高中物理/g,'物理');
function lookup(q){
 const terms=q.trim().split(/\s+/).map(normalize);
 return catalog.filter(row=>{
  const [id,title,h]=row;
  if(paperKey(id)&&q.length<2)return false;
  row.index??=normalize(title+h+(paperKey(id)?'':sites[id.split(':')[0]]+id));
  return terms.every(t=>row.index.includes(t))
 })
 .sort((a,b)=>Number(b[1].includes(q))-Number(a[1].includes(q)))
}
function refresh(){
 const q=search.value.trim();hero.classList.toggle('dxSearching',!!q);hits.replaceChildren();
 if(!q)return;
 if(q.length>=2&&!loaded)fetchPapers();
 const matches=lookup(q);
 if(!matches.length&&!loaded&&q.length>=2){$('#matchStatus').textContent='正在检索试卷…';return}
 $('#matchStatus').textContent=matches.length?matches.length+' 个结果':'未找到结果，试试「单摆」或「四级」';
 let i=0;
 function more(){hits.querySelector(':scope > button')?.remove();matches.slice(i,i+8).forEach(x=>hits.append(renderRow(x)));i+=8;if(i<matches.length)hits.append(action('查看更多',more))}
 more()
}
search.addEventListener('input',refresh);
search.addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&hits.querySelector('a')){e.preventDefault();hits.querySelector('a').focus()}});
hits.onkeydown=e=>{if(e.key==='Escape'){search.focus();$('#searchClear').click()}};
function historyRows(){
 return Object.keys(sites).flatMap(k=>read('history.'+k)).filter(x=>entry.has(x[0])).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([id])=>entry.get(id));
}
const labels={lab:['项实验','条记录'],sim:['项完成','条记录'],word:['词掌握','个错词'],shijuan:['份收藏','道错题']};
let tab='最近',install;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e});
function drawCenter(){
 panel.replaceChildren();const head=make('div',null,'dxHead'),heading=make('h2','个人中心');heading.id='dxTitle';
 const close=action('×',()=>panel.close());close.setAttribute('aria-label','关闭个人中心');head.append(heading,close);panel.append(head);
 const tabs=make('div',null,'dxTabs');
 for(const name of ['最近','收藏','进度','学习助手','设置']){
  const b=action(name,()=>{tab=name;msg.textContent='';drawCenter();panel.querySelector('[aria-pressed=true]')?.focus()});b.setAttribute('aria-pressed',name===tab);tabs.append(b)
 }
 panel.append(tabs);
 const recent=historyRows();
 if(tab==='最近'||tab==='收藏'){
  const rows=tab==='最近'?recent:[...favorites].map(id=>entry.get(id)).filter(Boolean);
  if(!rows.length)panel.append(make('p',tab==='最近'?'访问过的实验和工具会显示在这里。':'在搜索结果或最近使用中点 ☆ 收藏。'));
  rows.forEach(r=>panel.append(renderRow(r)));
  if(tab==='最近'){
   const files=read('files').map(id=>entry.get(id)).filter(Boolean);
   if(files.length){panel.append(make('p','最近发起的下载 · 试卷链接返回练习详情'));files.forEach(r=>panel.append(renderRow(r)))}
  }
 }
 if(tab==='进度'){
  for(const [k,text] of Object.entries(labels)){
   const n=read('stats.'+k);const id=['word','shijuan'].includes(k)&&n[1]?k+':wrong':k+':';
   const row=renderRow(entry.get(id));row.querySelector('small').textContent=n.length?n.map((v,i)=>v+' '+text[i]).join(' · '):'打开站点后更新';panel.append(row)
  }
  panel.append(make('p','仅显示本浏览器近期汇总，数据以各站点为准。'))
 }
 if(tab==='学习助手'){
  const topic=make('input');topic.placeholder='想学习什么？例如「物理」';topic.setAttribute('aria-label','学习目标');topic.maxLength=120;
  const results=make('div');
  function suggest(){
   results.replaceChildren();
   const q=topic.value.trim(),seed=recent.find(x=>x[0].split(':')[1]);
   const choices=q?lookup(q):catalog.filter(r=>seed&&r[0]!==seed[0]&&r[0].startsWith(seed[0].split(':')[0]+':')&&!r[0].endsWith(':'));
   results.append(make('p',q?(choices.length?'建议从这些项目开始':'试试「数学」「英语」或「网络」'):seed?'根据最近使用推荐':'从一次实验开始'));
   (choices.length||q?choices:[entry.get('sim:pendulum'),entry.get('lab:projectile')]).slice(0,4).forEach(r=>results.append(renderRow(r)))
  }
  topic.oninput=suggest;panel.append(topic,results);suggest();
  const result=make('p');
  if(window.LanguageModel){
   const plan=action('用设备端 AI 制定学习计划',async()=>{
    if(!topic.value.trim()){topic.focus();return}
    let model;plan.disabled=true;
    try{
     if(await LanguageModel.availability()!=='available')throw Error();
     model=await LanguageModel.create();
     result.textContent=await model.prompt('用中文给出三步自学计划，每步一句，包含练习和自测。学习目标：'+topic.value);
    }catch{result.textContent='本机暂无可用语言模型，可使用上面的目录推荐。'}
    finally{model?.destroy();plan.disabled=false}
   });panel.append(plan,result)
  }
 }
 if(tab==='设置'){
  panel.append(make('p','最近使用、收藏和学习计数保存在本浏览器，共用设备可暂停记录。'));
  panel.append(action(read('pause')?'恢复记录':'暂停记录',()=>{save('pause',read('pause')?null:true);drawCenter()}),
   action('清空最近与进度摘要',()=>{save('files',null);for(const k in sites){save('history.'+k,null);save('stats.'+k,null)}msg.textContent='已清空摘要，原站学习记录已保留。'}));
  panel.append(make('p','跨设备收藏同步会合并本机和当前账号的收藏。取消收藏后再次合并，云端仍有的项目会恢复。'));
  panel.append(action('合并账号收藏',syncStars));
  if(install)panel.append(action('安装到设备',async()=>{await install.prompt();install=null;drawCenter()}));
  else panel.append(make('p','可通过浏览器菜单添加到主屏幕。已缓存的站点可离线打开，账号与在线内容需要网络。'))
 }
 panel.append(msg)
}
async function syncStars(){
 const a=window.dxAccount?.();
 if(!a?.user||!a.client){msg.textContent='请先登录。';return}
 const uid=a.user.id;
 try{
  const db=a.client.from('dx_saved');
  const r=await db.select('item').eq('owner',uid);
  if(r.error||window.dxAccount().user?.id!==uid)throw Error();
  if(favorites.size){
   const w=await a.client.from('dx_saved').upsert([...favorites].map(item=>({owner:uid,item})),{onConflict:'owner,item',ignoreDuplicates:true});
   if(w.error)throw Error()
  }
  r.data.forEach(x=>{if(entry.has(x.item)||paperKey(x.item))favorites.add(x.item)});
  save('stars',[...favorites]);drawCenter();msg.textContent='收藏已合并。'
 }catch{msg.textContent='同步不可用，请检查网络或账号数据表配置。'}
}
function openCenter(){if(!loaded)fetchPapers();msg.textContent='';drawCenter();panel.showModal()}
$('#dxMe').onclick=openCenter;
panel.onclose=()=>{refresh();if(location.hash==='#me')history.replaceState(null,'',location.pathname+location.search)};
if(location.hash==='#me')openCenter();
addEventListener('hashchange',()=>{if(location.hash==='#me'&&!panel.open)openCenter()});
refresh();

})();
if('serviceWorker'in navigator&&isSecureContext&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});