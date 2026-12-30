// Holt neue Versionen von selbst, aber nie mitten im Training oder während etwas offen ist
{
const V=window.APPV,get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const f=document.createElement('p');f.className='m';f.style.cssText='text-align:center;padding:4px 16px 20px;max-width:760px;margin:auto';f.textContent=`Version ${V}, aktualisiert am ${window.APPD}`;document.querySelector('main').after(f);
const old=get('appv');
if(old!==String(V)){if(old||get('pobeine1')&&get('geschenk1')){const t=document.createElement('div');t.setAttribute('role','status');t.style.cssText='position:fixed;left:16px;right:16px;bottom:calc(76px + env(safe-area-inset-bottom,0px));max-width:480px;margin:auto;z-index:50;background:var(--ink);color:var(--card);border-radius:14px;padding:13px 16px;font-size:15px';const b=document.createElement('b');b.textContent='App aktualisiert';t.append(b,document.createElement('br'),'Neu: '+window.APPN);t.onclick=()=>t.remove();document.body.append(t);setTimeout(()=>t.remove(),9000)}set('appv',V)}
const busy=()=>{if(document.querySelector('dialog[open],#gift')||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return true;try{const s=JSON.parse(get('pobeine1')||'{}');return!!(s.act||s.rn||s.jd&&s.jd.run)}catch(e){return true}};
let neu=0,last=0;
const check=async()=>{if(neu){if(!busy()){if(sessionStorage.getItem('neu')===String(neu))return;sessionStorage.setItem('neu',neu);location.reload()}return}if(Date.now()-last<6e4||!navigator.onLine)return;last=Date.now();try{const r=await fetch('version.json?'+last,{cache:'no-store'});if(r.ok){const v=(await r.json()).v;if(v>V){neu=v;check()}}}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});setInterval(check,15000);setTimeout(check,1500);
}
