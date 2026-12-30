/* التطبيق: العمل دون إنترنت، والتثبيت، والمحفوظات، وآخر موضع، وحجم الخط. كل ما يُحفظ هنا يبقى في جهاز القارئ. */
(function(){
var ROOT=new URL('../',document.currentScript.src).href,R=document.documentElement,ask=null,EN=R.lang==='en',HOME=ROOT+(EN?'en/':'');
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function list(){var a=get('saved',[]);return Array.isArray(a)?a:[]}
function app(){return matchMedia('(display-mode:standalone)').matches||navigator.standalone===true}
function key(id){return(window.MAP?MAP.id:'')+'#'+id}
function has(id){return list().some(function(x){return x.k===key(id)})}
function item(id){var r=null;window.MAP&&MAP.layers.forEach(function(l){l.z.forEach(function(z){if(z.id===id)r={k:key(id),t:z.t,w:MAP.name+(EN?', ':'، ')+l.t,u:location.pathname+'#'+id}})});return r}
function last(id){var x=item(id);if(x)set('last',x)}
window.SA={has:has,last:last};

function size(z){R.style.setProperty('--z',z)}
size(+get('size',1)||1);
if(app())R.classList.add('app');
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',function(){navigator.serviceWorker.register(ROOT+'sw.js').catch(function(){})});
addEventListener('beforeinstallprompt',function(e){e.preventDefault();ask=e;inst()});
addEventListener('appinstalled',function(){ask=null;inst(true)});

function bar(){ // لون شريط الهاتف يتبع الليلي والنهاري
  var m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(R).getPropertyValue('--bg').trim()}
new MutationObserver(bar).observe(R,{attributes:true,attributeFilter:['data-t']});

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function safe(u){return typeof u==='string'&&/^\/[^\/\\]/.test(u)?u:'/'}
function link(x){return'<a href="'+esc(safe(x.u))+'"><b>'+esc(x.t)+'</b> <span>'+esc(x.w)+'</span></a>'}
function reading(){
  var c=document.getElementById('cont'),s=document.getElementById('sav');if(!c||!s)return;
  var l=get('last',null),a=list();if(l&&String(l.k)[0]==='/')l=null;
  c.innerHTML=l?link(l):'<p>'+(EN?"You have not opened a question yet.":"لم تفتح مسألة بعد.")+' <a class="go" href="'+HOME+'taht-al-raghwa/map/">'+(EN?"Enter the map":"ادخل الخارطة")+'</a></p>';
  s.innerHTML=a.length?a.map(function(x){return'<li>'+link(x)+'<button data-del="'+esc(x.k)+'" aria-label="'+esc((EN?'Remove: ':'أزل: ')+x.t)+'">'+(EN?'Remove':'أزل')+'</button></li>'}).join(''):'<li><p>'+(EN?"Open a question on the map and press “Save this question,” and you will find it here.":"افتح مسألة في الخارطة واضغط «احفظ المسألة»، تجدها هنا.")+'</p></li>';
  document.querySelectorAll('[data-size]').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.size===(+get('size',1)||1)))})}
function inst(done){
  var b=document.getElementById('inst');if(!b)return;
  var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
  b.innerHTML=done||app()?'<p>'+(EN?"The app is installed on your device.":"التطبيق مثبّت على جهازك.")+'</p>'
    :ask?'<p>'+(EN?"It appears among your apps with its own icon, and opens without the internet.":"يظهر بأيقونته بين تطبيقاتك، ويفتح دون إنترنت.")+'</p><button class="big" data-inst>'+(EN?"Install the app":"ثبّت التطبيق")+'</button>'
    :ios?'<ol><li>'+(EN?"Press the browser’s share button, a square with an arrow pointing up.":"اضغط زر المشاركة في المتصفح، وهو مربع يخرج منه سهم إلى أعلى.")+'</li><li>'+(EN?"Choose “Add to Home Screen.”":"اختر «إضافة إلى الشاشة الرئيسية».")+'</li><li>'+(EN?"Press “Add.”":"اضغط «إضافة».")+'</li></ol><p class="muted">'+(EN?"What you saved in the browser does not move to the app, so install it first and then save.":"ما حفظتَه في المتصفح لا ينتقل إلى التطبيق، فثبّته أولًا ثم احفظ.")+'</p>'
    :'<ol><li>'+(EN?"Open the browser menu.":"افتح قائمة المتصفح.")+'</li><li>'+(EN?"Choose “Install app” or “Add to Home screen.”":"اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».")+'</li></ol>'}
document.addEventListener('click',function(e){
  var s=e.target.closest('.zq>summary');if(s)last(s.parentNode.id.slice(2));
  var b=e.target.closest('button');if(!b)return;var d=b.dataset;
  if(d.save){var k=key(d.save),a=list(),was=has(d.save),ok=set('saved',was?a.filter(function(x){return x.k!==k}):[item(d.save)].concat(a));
    if(!ok){b.textContent=EN?'Could not save in this browser':'تعذّر الحفظ في هذا المتصفح';return}
    document.querySelectorAll('[data-save="'+d.save+'"]').forEach(function(x){x.textContent=was?(EN?'Save this question':'احفظ المسألة'):EN?'Saved':'محفوظة';x.setAttribute('aria-pressed',String(!was))})}
  else if(d.del){set('saved',list().filter(function(x){return x.k!==d.del}));reading();document.getElementById('savh').focus()}
  else if(d.size){set('size',+d.size);size(+d.size);reading()}
  else if('inst' in d&&ask){var p=ask;ask=null;p.prompt();p.userChoice.then(function(){inst()})}});
document.addEventListener('DOMContentLoaded',function(){
  bar();reading();inst();
  var n=document.createElement('nav');n.className='tabs';n.setAttribute('aria-label',EN?'App':'التطبيق');
  n.innerHTML=[['',EN?'Home':'الرئيسية'],['taht-al-raghwa/map/',EN?'Map':'الخارطة'],['reading/',EN?'My reading':'قراءتي'],['about/',EN?'Author':'الكاتب']].map(function(t){var u=HOME+t[0];return'<a href="'+u+'"'+(location.href.split(/[?#]/)[0]===u?' aria-current="page"':'')+'>'+t[1]+'</a>'}).join('');
  document.body.append(n)});
addEventListener('pageshow',reading);
})();
