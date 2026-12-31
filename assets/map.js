/* الخارطة: الشبكة والشجرة والبحث. يقرأ window.MAP من ملف بيانات الكتاب، ولا يعرف كتابًا بعينه.
   بنية البيانات: layers[{id,o,t,q,nx,z:[{id,t,n,p,c:[فروع],e:[أمثلة]}]}] و pillars[{t,t2,i,s,ids,st}] */
function MAPBOOT(M,root){
// الشبكة والبطاقة تُطلب من داخل الخارطة نفسها، فقد يكون في الصفحة أكثر من خارطة
var IN={'#net':'.net','#pil':'.pil','#card':'.card'},FULL=root.dataset.mode==='full',MAPURL=root.dataset.map||'',$=function(s){return IN[s]?root.querySelector(IN[s]):document.querySelector(s)};
var EN=M.lang==='en',L=EN?{kn:['Example','Principle','Evidence','Objection','Reply','Upshot','Definition','Excludes'],p:'p. ',c:', ',ex:'The example told: ',lim:'Where the example stops:',x:'Close',inp:['On the pillar “','”:'],first:'From the top of this pillar',next:'Next on this pillar',more:'Another example',copy:'Copy link',tree:'In the tree',br:'Its branches on the map',at:'Its place on the map',copyq:'Copy link to this question',net:'In the network',nx:'The churning ends with a question: ',one:'One question through the churnings',eg:[', example “','”'],none:'No match. Try a shorter word.',ok:'Link copied',keep:'Save this question',kept:'Saved'}
  :{kn:['مثال','قاعدة','دليل','اعتراض','جواب','ثمرة','الحد','يخرج به'],p:'ص ',c:'، ',ex:'المثال مضروبًا: ',lim:'أين يقف المثال:',x:'إغلاق',inp:['في ركيزة «','»:'],first:'من أول الركيزة',next:'التالية',more:'مثال آخر هنا',copy:'نسخ الرابط',tree:'في الشجرة',br:'فروعها في الخارطة',at:'موضعها في الخارطة',copyq:'نسخ رابط المسألة',net:'في الشبكة',nx:'تنتهي المَخضة بسؤال: ',one:'المسألة الواحدة بين المَخضات',eg:['، مثال «','»'],none:'لم نجد هذه الكلمة. جرّب كلمة أقصر.',ok:'نُسخ الرابط',keep:'احفظ المسألة',kept:'محفوظة'};
if(M.id!=='taht-al-raghwa'){L.nx=EN?'It ends with a question: ':'وينتهي القسم بسؤال: ';L.one=EN?'One pillar through the book':'الركيزة الواحدة في الكتاب كله'}
var GR=EN?['Revelation: ','Medicine: ','Caution: ']:['النقل: ','الطب: ','تنبيه: '];
var KN={};['م','ق','د','ع','ج','ث','ح','خ'].forEach(function(k,i){KN[k]=L.kn[i]});var KC={'م':'mi','ن':'no','ق':'qa','د':'da','ع':'ei','ج':'ja','ث':'tt','ف':'fa','ح':'ha','خ':'kh'};
var Z={},ORD=[],P=0,S='',K=0,VIEW='net';
M.layers.forEach(function(l,i){l.z.forEach(function(z){z.L=i;Z[z.id]=z;ORD.push(z.id)})});
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ar(n){return EN?String(n):String(n).replace(/\d/g,function(d){return'٠١٢٣٤٥٦٧٨٩'[d]})}
// الآيات في الملف برسم مصحف المدينة. والتنوين المتتابع له في الخط رموز أخرى، فتُبدَّل عند العرض وحده.
function tx(s){return esc(s).replace(/﴿[^﴾]*﴾/g,function(a){return'<span class="q">'+a.replace(/\u0657/g,'\u08F0').replace(/\u065E/g,'\u08F1').replace(/\u0656/g,'\u08F2')+'</span>'})}
function br(c,p){return c&&c.length?'<ul'+(p?'':' class="br"')+'>'+c.map(function(x){return'<li><div class="n '+KC[x.k]+'">'+(KN[x.k]?'<b>'+KN[x.k]+':</b> ':'')+(x.a?'<span class="ay" lang="ar" dir="rtl">'+tx(x.a)+'</span>':'')+'<span>'+tx(x.t)+'</span><small>'+(x.s?esc(x.s)+' · ':'')+L.p+ar(x.p)+'</small></div>'+br(x.c,1)+'</li>'}).join('')+'</ul>':''}
function story(e){return'<div class="s">'+e.s.map(function(p){return'<p>'+tx(p)+'</p>'}).join('')+'</div><dl>'+e.x.map(function(x){return'<div><dt>'+tx(x[0])+'</dt> <dd>'+tx(x[1])+'</dd></div>'}).join('')+'</dl>'+(e.l?'<p class="lim"><b>'+L.lim+'</b> '+tx(e.l)+'</p>':'')}
function exs(z){return(z.e||[]).map(function(e){return'<details class="ex" data-e="'+e.id+'"><summary>'+L.ex+esc(e.t)+'</summary><div class="in">'+story(e)+'</div></details>'}).join('')}
// درجة المسألة، والتنبيه. لا يظهران إلا في كتاب فيه g وw
function gr(z){return z.g?'<dl class="gr">'+[z.g.naql,z.g.tibb].map(function(t,i){return t?'<div><dt>'+GR[i]+'</dt> <dd>'+tx(t)+'</dd></div>':''}).join('')+'</dl>':''}
function wr(z){return z.w?'<p class="wr"><b>'+GR[2]+'</b>'+tx(z.w)+'</p>':''}
function sv(id){var h=window.SA&&SA.has(id);return'<button data-save="'+id+'" aria-pressed="'+!!h+'">'+(h?L.kept:L.keep)+'</button>'}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}

/* الشبكة */
var pos={};
function net(){
  var m=innerWidth<=800,W=m?360:660,rh=m?104:92,N=M.layers.length,H=rh*N+34,o='',lab='',fx=function(x){return EN?W-x:x};pos={};
  M.layers.forEach(function(l,i){var y=i*rh+(m?70:62),st=(W-24)/l.z.length,len=(l.t+l.q).length,long=m?len>=(EN?40:44):len>(EN?84:92);
    o+='<line class="row" x1="0" x2="'+W+'" y1="'+y+'" y2="'+y+'"/>';
    l.z.forEach(function(z,j){pos[z.id]=[fx(W-12-st*(j+.5)),y+(j%2?11:-11)]});
    lab+='<text x="'+fx(W)+'" y="'+(y-(m?36:32))+'" font-size="'+(m?19:20)+'"><tspan class="t">'+esc(l.t)+'</tspan>'+(long?'':'<tspan>\u00a0\u00a0</tspan><tspan class="m" font-size="'+(m?17:18)+'">'+esc(l.q)+'</tspan>')+'</text>'});
  M.pillars.forEach(function(t,i){var x0=fx(W-W*(i+.5)/M.pillars.length),pt=[[x0,m?-14:-10]].concat(t.ids.map(function(d){return pos[d]}),[[x0,H]]),d='M'+pt[0];
    for(var q=1;q<pt.length;q++){var a=pt[q-1],c=pt[q],h=c[1]-a[1]<30?0:(c[1]-a[1])*.45;
      d+=h?'C'+a[0]+','+(a[1]+h)+' '+c[0]+','+(c[1]-h)+' '+c:'Q'+(a[0]+c[0])/2+','+(Math.max(a[1],c[1])+24)+' '+c}
    o+='<path class="th" d="'+d+'"/>'});
  o+=lab;
  ORD.forEach(function(id){var p=pos[id],k=M.pillars.some(function(t){return t.ids.indexOf(id)>=0});
    o+='<g class="nd'+(k?' k':'')+'" data-i="'+id+'" tabindex="0" role="button" aria-label="'+esc(M.layers[Z[id].L].t+': '+Z[id].t)+'"><title>'+esc(Z[id].t)+'</title><circle class="hh" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(m?21:19)+'"/><circle class="d" cx="'+p[0]+'" cy="'+p[1]+'" r="5"/></g>'});
  var s=$('#net');s.setAttribute('viewBox','0 '+(m?-14:0)+' '+W+' '+(H+(m?14:0)));s.innerHTML=o;light()}
function light(){
  var on=M.pillars[P]?M.pillars[P].ids:[];
  root.querySelectorAll('.net .th').forEach(function(e,i){e.classList.toggle('on',i===P)});
  root.querySelectorAll('.net .nd').forEach(function(e){var i=e.dataset.i;e.classList.toggle('on',on.indexOf(i)>=0);e.classList.toggle('sel',i===S)});
  root.querySelectorAll('.pil button').forEach(function(b,i){b.setAttribute('aria-pressed',String(i===P))})}
function card(up,ex){
  var z=Z[S],l=M.layers[z.L],p=M.pillars[P],c=$('#card'),e=(z.e||[]),h='<button class="x" data-x>'+L.x+'</button><p class="k">'+esc(l.t)+'</p>',k=p?p.ids.indexOf(S):-1;
  if(FULL){h+='<h3>'+esc(z.t)+'</h3>'+(z.n?'<p class="k">'+esc(z.n)+(/[?]$/.test(z.n)?' · ':L.c)+L.p+ar(z.p)+'</p>':'');
    if(k>=0&&p.st)h+='<p class="lim"><b>'+L.inp[0]+esc(p.t)+L.inp[1]+'</b> '+tx(p.st[k].t)+'</p>';
    h+=gr(z)+wr(z)+br(z.c)+exs(z)}
  else{h+='<p class="k i">'+esc(z.t)+'</p>';var q=e[K%(e.length||1)];if(q)h+='<h3>'+esc(q.t)+'</h3>'+story(q);h+=wr(z)}
  h+='<div class="nav">'+(k>=0?'<button data-next>'+(k===p.ids.length-1?L.first:L.next)+'</button>':'')
    +(!FULL&&e.length>1?'<button data-k>'+L.more+'</button>':'')
    +(l.v?'<a href="'+(FULL?'':MAPURL)+'#'+l.v[1]+'">'+esc(l.v[0])+'</a>':'')+(FULL?sv(S)+'<button data-copy="'+S+'">'+L.copy+'</button><button data-tree>'+L.tree+'</button>':'<a href="'+MAPURL+'#'+S+'">'+(z.c&&z.c.length?L.br:L.at)+'</a>')+'</div>';
  c.innerHTML=h;c.scrollTop=0;now(z.L);
  if(ex){var d=c.querySelector('[data-e="'+ex+'"]');if(d)d.open=true}
  if(up&&innerWidth<=800){c.classList.add('up');if(up===1)c.querySelector('.x').focus({preventScroll:true})}}
function pick(id,up,ex){S=id;K=0;if(!(M.pillars[P]&&M.pillars[P].ids.indexOf(id)>=0))P=M.pillars.findIndex(function(t){return t.ids.indexOf(id)>=0});light();card(up,ex)}
function close(){var c=$('#card');if(c.classList.contains('up')){c.classList.remove('up');var g=root.querySelector('[data-i="'+S+'"]');if(g)g.focus({preventScroll:true})}}
$('#pil').innerHTML=M.pillars.map(function(t,i){return'<button data-p="'+i+'" aria-pressed="false">'+esc(t.t2&&t.t2.length<t.t.length&&t.t.length>(EN?28:20)?t.t2:t.t)+'</button>'}).join('');

/* الشجرة */
function tree(){
  $('#tree').innerHTML=M.layers.map(function(l){return'<section id="t-'+l.id+'" data-l="'+l.id+'"><div class="hd"><p>'+esc(l.o)+'</p><h2>'+esc(l.t)+'</h2><p>'+esc(l.q)+'</p></div>'
    +l.z.map(function(z){return z.c?'<details class="zq" id="t-'+z.id+'"><summary><span>'+esc(z.t)+'</span> <small>'+esc(z.n)+(/[?]$/.test(z.n)?' · ':L.c)+L.p+ar(z.p)+'</small></summary>'+gr(z)+wr(z)+br(z.c)+exs(z)+'<div class="nav">'+sv(z.id)+'<button data-copy="'+z.id+'">'+L.copyq+'</button><button data-net="'+z.id+'">'+L.net+'</button></div></details>':'<div class="zq off" id="t-'+z.id+'">'+esc(z.t)+'</div>'}).join('')
    +(l.v?'<p class="nx"><a href="#'+l.v[1]+'">'+esc(l.v[0])+'</a></p>':'')+(l.nx?'<p class="nx">'+L.nx+esc(l.nx)+'</p>':'')+'</section>'}).join('')
    +'<section><div class="hd"><h2>'+L.one+'</h2></div>'+M.pillars.map(function(p){return'<details class="pp"><summary>'+esc(p.st?p.t2:p.t)+'</summary>'+(p.i?'<p>'+esc(p.i)+'</p>':'')+'<ol>'+p.ids.map(function(id,i){var s=p.st&&p.st[i];return'<li><a href="#'+id+'">'+esc(M.layers[Z[id].L].t)+': '+esc(s?s.n:Z[id].t)+'</a>'+(s?'<p>'+tx(s.t)+' <span class="muted">'+L.p+ar(s.p)+'</span></p>':'')+'</li>'}).join('')+'</ol></details>'}).join('')+'</section>'}
function now(i){var n=$('#now');if(n)n.textContent=M.layers[i].t}
function show(v){VIEW=v;store('v',v);$('#netv').hidden=v!=='net';$('#tree').hidden=v!=='tree';$('#oc').hidden=v!=='tree';
  document.querySelectorAll('[data-v]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.v===v))})}
function inTree(id,ex){show('tree');var d=document.getElementById('t-'+id);if(!d)return;if(d.tagName==='DETAILS')d.open=true;
  if(ex){var x=d.querySelector('[data-e="'+ex+'"]');if(x){x.open=true;d=x}}d.scrollIntoView();if(Z[id]){S=id;P=Math.max(-1,M.pillars.findIndex(function(t){return t.ids.indexOf(id)>=0}));light();card();now(Z[id].L)}return d}
function inNet(id,ex){show('net');pick(id,2,ex);if(innerWidth>800)$('#netv').scrollIntoView();else{var g=root.querySelector('[data-i="'+id+'"]').getBoundingClientRect();scrollBy(0,g.top-170)}}
function setHash(id){if(FULL&&window.SA)SA.last(id);if(FULL&&location.hash!=='#'+id)try{history.replaceState(null,'','#'+id)}catch(e){}}
function go(){var h=location.hash.slice(1),msg=$('#gone');if(msg)msg.hidden=true;if(!h)return;
  if(/^m\d+$/.test(h)){var l=M.layers.filter(function(l){return l.id===h})[0];if(l){if(VIEW==='tree')inTree(h);else{pick(l.z[0].id);var g=root.querySelector('[data-i="'+S+'"]').getBoundingClientRect();scrollBy(0,g.top-170)}return}}
  if(Z[h]){if(window.SA)SA.last(h);VIEW==='tree'?inTree(h):inNet(h);return}
  if(/^[mz]\d/.test(h)&&msg)msg.hidden=false}

/* البحث: لا يفرق بين المشكول وغيره، ولا بين أ إ آ ا */
function nrm(s,d){return s.replace(/\u0640[\u064B-\u0652]*\u0654/g,'ئ').replace(/ء\u064E?ا/g,'ا').replace(/\u0670/g,d?'ا':'').replace(/[\u0610-\u061A\u064B-\u065F\u06D6-\u06ED\u08D3-\u08FF\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').toLowerCase()}
var IX=null;
function index(){IX=[];function add(id,t,w,ex,b){IX.push({id:id,t:t,w:w,ex:ex,b:b,a:nrm(t),d:/\u0670/.test(t)?nrm(t,1):''})}
  M.layers.forEach(function(l){add(l.id,l.t+' '+l.q,l.o);l.z.forEach(function(z){add(z.id,z.t+(z.n?L.c+z.n:''),l.t);
    (function f(c){(c||[]).forEach(function(x){add(z.id,x.t+(x.s?' · '+x.s:''),l.t+': '+z.t,0,x.t);if(x.a)add(z.id,x.a,l.t+': '+z.t,0,x.t);f(x.c)})})(z.c);
    if(z.w)add(z.id,z.w,l.t+': '+z.t);if(z.g)add(z.id,(z.g.naql||'')+' · '+(z.g.tibb||''),l.t+': '+z.t);
    (z.e||[]).forEach(function(e){var w=l.t+': '+z.t+L.eg[0]+e.t+L.eg[1];add(z.id,e.t,w,e.id);e.s.forEach(function(p){add(z.id,p,w,e.id)});e.x.forEach(function(x){add(z.id,x[0]+' = '+x[1],w,e.id)});if(e.l)add(z.id,e.l,w,e.id)})})})}
function snip(t,q){var a='',mp=[],i,c;for(i=0;i<t.length;i++){c=nrm(t[i]);if(c){a+=c;mp.push(i)}}var k=a.indexOf(q);if(k<0)return tx(t.slice(0,110));
  var s=mp[k],e=(mp[k+q.length]||t.length);var b=Math.max(0,s-45);while(b>0&&t[b-1]!==' ')b--;var f=Math.min(t.length,e+60);while(f<t.length&&t[f]!==' ')f++;
  return(b?'… ':'')+esc(t.slice(b,s))+'<mark>'+esc(t.slice(s,e))+'</mark>'+esc(t.slice(e,f))+(f<t.length?' …':'')}
var HITS=[];
function search(){var v=nrm($('#q').value.trim()),r=$('#res');if(v.length<2){r.hidden=true;return}if(!IX)index();
  HITS=IX.filter(function(x){return x.a.indexOf(v)>=0||(x.d&&x.d.indexOf(v)>=0)});r.hidden=false;
  r.innerHTML=HITS.length?HITS.map(function(x,i){return'<li><button data-h="'+i+'"><small>'+esc(x.w)+'</small> '+snip(x.t,v)+'</button></li>'}).join(''):'<li><p>'+L.none+'</p></li>'}
function open(x){$('#res').hidden=true;if(!Z[x.id]){location.hash==='#'+x.id?go():location.hash=x.id;return}setHash(x.id);
  var box;if(VIEW==='tree'){box=inTree(x.id,x.ex)}else{inNet(x.id,x.ex);box=$('#card')}
  document.querySelectorAll('.hit').forEach(function(e){e.classList.remove('hit')});
  var el=x.ex?box.querySelector('[data-e="'+x.ex+'"]')||(box.matches('[data-e]')?box:null):null;
  if(x.b)box.querySelectorAll('.br .n>span:not(.ay)').forEach(function(s){if(!el&&s.innerHTML===(tmp.innerHTML=tx(x.b),tmp.innerHTML))el=s.parentNode});
  if(el){if(x.b)el.classList.add('hit');el.scrollIntoView({block:x.b?'center':'start'})}}
var tmp=document.createElement('div');

root.addEventListener('click',function(e){var g=e.target.closest('.nd'),b=e.target.closest('button'),a=e.target.closest('a[href^="#"]');
  if(g){pick(g.dataset.i,1);setHash(S)}
  else if(a&&a.hash===location.hash)go();
  else if(b){var d=b.dataset;
    if(d.p){P=+d.p;S=M.pillars[P].s;K=0;light();card();setHash(S)}
    else if('next'in d){var i=M.pillars[P].ids;S=i[(i.indexOf(S)+1)%i.length];K=0;light();card();setHash(S);var n=root.querySelector('.card [data-next]');if(n)n.focus({preventScroll:true})}
    else if('k'in d){K++;card();root.querySelector('.card [data-k]').focus({preventScroll:true})}
    else if('x'in d)close();
    else if('tree'in d){$('#card').classList.remove('up');inTree(S)}
    else if(d.net){setHash(d.net);inNet(d.net)}
    else if(d.v){if(d.v!==VIEW){$('#card').classList.remove('up');if(d.v==='tree'){location.hash?inTree(S):show('tree')}else{show('net');light();card();$('#netv').scrollIntoView()}}}
    else if(d.h)open(HITS[+d.h]);
    else if(d.oc)document.querySelectorAll('#tree details').forEach(function(x){x.open=d.oc==='1'});
    else if(d.copy){var u=new URL('#'+d.copy,location.href).href,ok=function(){var t=b.textContent;b.textContent=L.ok;setTimeout(function(){b.textContent=t},1800)};
      var old=function(){var i=document.createElement('textarea');i.value=u;document.body.append(i);i.select();try{document.execCommand('copy');ok()}catch(x){}i.remove()};
      navigator.clipboard?navigator.clipboard.writeText(u).then(ok,old):old()}}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();
  var g=e.target.closest&&e.target.closest('.nd');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(g.dataset.i,1);setHash(S)}});
var small=innerWidth<=800;addEventListener('resize',function(){if((innerWidth<=800)!==small){small=!small;$('#card').classList.remove('up');net()}});

var st=M.pillars[2]||M.pillars[0];P=M.pillars.indexOf(st);S=st?st.s:ORD[0];
// من قلب اللغة يعود إلى المسألة نفسها والركيزة نفسها
var sw=FULL&&window.SW;if(sw&&Z[sw.s]){S=sw.s;P=sw.p;K=sw.k||0}
if(FULL)window.PLACE=function(){var h=location.hash.slice(1);if(FULL&&VIEW==='tree'){h='';document.querySelectorAll('#tree .zq, #tree section[data-l]').forEach(function(e){if(e.getBoundingClientRect().top<150)h=e.id.slice(2)})}
  return{s:S,p:P,k:K,h:FULL?h:''}};
net();card();
if(FULL){tree();show(store('v')==='tree'?'tree':'net');$('#q').addEventListener('input',search);
  addEventListener('hashchange',go);go();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(VIEW==='tree'&&location.hash)go()});
  addEventListener('scroll',function(){if(VIEW!=='tree')return;var c=0;document.querySelectorAll('#tree section[data-l]').forEach(function(s,i){if(s.getBoundingClientRect().top<140)c=i});now(c)},{passive:true});
  var was=[];addEventListener('beforeprint',function(){was=[];document.querySelectorAll('#tree details').forEach(function(d){if(!d.open){was.push(d);d.open=true}})});
  addEventListener('afterprint',function(){was.forEach(function(d){d.open=false})})}
}
document.addEventListener('DOMContentLoaded',function(){
  var m=document.getElementById('map');if(m&&window.MAP)MAPBOOT(window.MAP,m);
  // الرئيسية: لا تُطلب بيانات الكتاب إلا إذا فُتحت خارطته
  document.querySelectorAll('.peek .open').forEach(function(b){b.onclick=function(){
    var k=b.parentNode,s=document.createElement('script');b.disabled=true;b.textContent=b.dataset.wait;s.src=b.dataset.src;
    s.onload=function(){var M=window.MAP;k.classList.remove('peek');k.querySelector('.pv').remove();b.remove();var m=k.querySelector('.mp');m.hidden=false;MAPBOOT(M,m);var f=m.querySelector('.pil button');if(f)f.focus({preventScroll:true})};
    s.onerror=function(){s.remove();b.disabled=false;b.textContent=b.dataset.fail};document.head.append(s)}});
});
