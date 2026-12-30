/* ما يعمل في كل صفحة: الليل والنهار، والصورة خلف زرها، ورغوة السطح */
(function(){
var R=document.documentElement;
try{var t=localStorage.getItem('t');if(t==='dark'||t==='light')R.dataset.t=t}catch(e){}
try{var w=sessionStorage.getItem('sw');sessionStorage.removeItem('sw');if(w)window.SW=JSON.parse(w)}catch(e){}
function dark(){return R.dataset.t?R.dataset.t==='dark':matchMedia('(prefers-color-scheme:dark)').matches}
document.addEventListener('DOMContentLoaded',function(){
  var b=document.getElementById('th');
  function name(){b.textContent=dark()?b.dataset.day:b.dataset.night}
  if(b){name();b.onclick=function(){R.dataset.t=dark()?'light':'dark';try{localStorage.setItem('t',R.dataset.t)}catch(e){}name()}}
  // الصورة لا تُطلب من الخادم إلا بعد النقر
  var p=document.getElementById('pb');
  if(p)p.onclick=function(){var i=document.getElementById('ph');
    if(!i){i=new Image();i.id='ph';i.className='ph';i.alt=p.dataset.alt;i.src=p.dataset.src;i.hidden=true;p.parentNode.after(i)}
    i.hidden=!i.hidden;p.setAttribute('aria-expanded',String(!i.hidden))};
  // زر اللغة: الصفحة المقابلة، في الموضع نفسه
  var g=document.getElementById('lg'),D=document.documentElement;
  if(g)g.addEventListener('click',function(){var o=window.PLACE?window.PLACE():{};o.y=scrollY/Math.max(1,D.scrollHeight-innerHeight);try{sessionStorage.setItem('sw',JSON.stringify(o))}catch(e){}
    g.href=g.href.split('#')[0]+(o.h?'#'+o.h:'')});
  if(window.SW&&!location.hash)addEventListener('load',function(){scrollTo(0,SW.y*(D.scrollHeight-innerHeight))});
  // من فتح المجلد من جهازه مباشرة، لا من خادم
  if(location.protocol==='file:')document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(/^[.\w\/-]*\/(#.*)?$/.test(h)&&h[0]!=='/')a.setAttribute('href',h.replace(/\/(#|$)/,'/index.html$1'))});
});
})();
