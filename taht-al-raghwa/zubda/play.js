// المرئية مشفّرة، وتُفك في جهاز الزائر بكلمة السر. لا تُحفظ الكلمة في أي مكان.
(function(){
const $=i=>document.getElementById(i),f=$('lk'),p=$('pw'),m=$('msg'),v=$('v'),b=$('go'),T=f.dataset,D=new URL('.',document.currentScript.src).href;
const say=x=>{m.textContent=x},u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),te=new TextEncoder();
const open1=(k,a,i)=>crypto.subtle.decrypt({name:'AES-GCM',iv:a.subarray(0,12),additionalData:te.encode(String(i))},k,a.subarray(12));
async function part(i,on){
  for(let n=0;;n++){try{
    const r=await fetch(D+i+'.bin');if(!r.ok)throw Error(r.status);
    const q=r.body.getReader(),a=[];let k=0;
    for(;;){const{done,value}=await q.read();if(done)break;a.push(value);k+=value.length;on(k)}
    const o=new Uint8Array(k);let t=0;for(const c of a){o.set(c,t);t+=c.length}return o;
  }catch(e){if(n>2)throw e;await new Promise(r=>setTimeout(r,1000*(n+1)))}}
}
f.addEventListener('submit',async e=>{
  e.preventDefault();if(!p.value.trim()){p.focus();return}
  b.disabled=true;say(T.wait);
  try{
    const r=await fetch(D+'lock.json');if(!r.ok)throw Error(r.status);const L=await r.json();
    const raw=await crypto.subtle.importKey('raw',te.encode(p.value.normalize('NFKC').trim().toLowerCase()),'PBKDF2',false,['deriveKey']);
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:u8(L.salt),iterations:L.n},raw,{name:'AES-GCM',length:256},false,['decrypt']);
    try{await open1(key,u8(L.check),'check')}catch(x){say(T.bad);b.disabled=false;p.select();return}
    const out=[];let got=0;
    for(let i=0;i<L.parts;i++){
      const c=await part(i,k=>say(T.load+' '+Math.min(100,Math.round((got+k)/L.size*100)).toLocaleString(document.documentElement.lang==='ar'?'ar-EG':'en')+(document.documentElement.lang==='ar'?'٪':'%')));
      got+=c.length;out.push(new Blob([await open1(key,c,i)]));
    }
    v.src=URL.createObjectURL(new Blob(out,{type:'video/mp4'}));v.controls=true;f.hidden=true;say('');
    v.play().catch(()=>say(T.ready));
  }catch(x){say(T.err);b.disabled=false}
});
b.disabled=false;
v.addEventListener('error',()=>say(T.err));
v.addEventListener('playing',()=>say(''));
})();
