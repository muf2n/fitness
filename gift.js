// Hier kannst du Name und Gruß ändern. Achtung: Auf GitHub ist das öffentlich lesbar.
const NAME = '';
const GRUSS = 'Das ist deine eigene Fitness-App. Kein Abo, keine Werbung, nur für dich gebaut.';

{
const K='geschenk1',done=()=>{try{return localStorage.getItem(K)}catch(e){return 1}},mark=()=>{try{localStorage.setItem(K,'1')}catch(e){}};
const home=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches,ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
const st=document.createElement('style');st.textContent=`
#gift{position:fixed;inset:0;z-index:99;background:#111317;color:#fff;overflow:auto;display:grid;place-items:center;text-align:center;padding:max(28px,env(safe-area-inset-top)) 22px max(28px,env(safe-area-inset-bottom))}
#gift>div{max-width:400px;width:100%;display:grid;gap:18px;justify-items:center;position:relative}#gift h1{font-size:38px}#gift p{font-size:18px}
#gift button{font-weight:500}#gift .go{background:#1f5eff;color:#fff;border-radius:14px;padding:12px 24px;width:100%}#gift .lt{color:#b9bec7}
#gift .box{padding:0;width:min(250px,65vw)}#gift .box svg{width:100%;overflow:visible;display:block}#gift .lid{transition:transform .7s cubic-bezier(.3,1.5,.5,1),opacity .5s .3s;transform-origin:170px 80px}#gift .open .lid{transform:translate(50px,-120px) rotate(38deg);opacity:0}
#gift .rg{opacity:0;transform:translateY(60px);transition:all .7s .25s}#gift .open .rg{opacity:1;transform:none}
#gift i{position:absolute;top:35%;left:50%;width:10px;height:16px;border-radius:3px;animation:kf 2.4s ease-out forwards}@keyframes kf{to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
#gift ol{list-style:none;margin:0;padding:0;display:grid;gap:10px;width:100%;text-align:left}#gift li{background:#23262b;border-radius:14px;padding:13px 16px}#gift label{width:100%;text-align:left}#gift input{background:#fff;color:#14161a}
@media(prefers-reduced-motion:reduce){#gift i{display:none}}`;document.head.append(st);
const show=h=>{let g=document.getElementById('gift');if(!g){g=document.createElement('div');g.id='gift';g.setAttribute('role','dialog');g.setAttribute('aria-modal','true');g.setAttribute('aria-label','Geschenk');document.body.append(g);document.body.style.overflow='hidden'}g.innerHTML='<div>'+h+'</div>';return g};
const close=()=>{document.getElementById('gift')?.remove();document.body.style.overflow=''};
const BOX='<svg viewBox="0 0 200 200" aria-hidden="true"><g class="rg" fill="none" stroke-linecap="round" stroke-width="9"><circle cx="100" cy="62" r="46" stroke="#5b8aff"/><circle cx="100" cy="62" r="32" stroke="#3ccdbd"/><circle cx="100" cy="62" r="18" stroke="#fff"/></g><path d="M26 98H174V180a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10Z" fill="#1f5eff"/><path d="M130 98H174V180a10 10 0 0 1-10 10H130Z" fill="#174bd1"/><path d="M86 98H114V190H86Z" fill="#fff"/><g class="lid"><path d="M100 64C70 20 40 40 62 62ZM100 64C130 20 160 40 138 62Z" fill="#fff" stroke="#cfd4dc" stroke-width="4"/><rect x="16" y="62" width="168" height="40" rx="8" fill="#3d74ff"/><path d="M86 62H114V102H86Z" fill="#fff"/></g></svg>';
function gift(){const g=show(`<h1></h1><button class="box" aria-label="Geschenk öffnen">${BOX}</button><p>Tippe auf das Geschenk.</p>`);g.querySelector('h1').textContent='Alles Gute zum Geburtstag'+(NAME?', '+NAME:'')+'!';
 const b=g.querySelector('.box');b.onclick=()=>{if(b.classList.contains('open'))return;b.classList.add('open');const w=g.firstChild;for(let i=0;i<46;i++){const c=document.createElement('i'),a=Math.random()*6.28,d=110+Math.random()*190;c.style.cssText=`background:${['#5b8aff','#3ccdbd','#fff','#f7d154'][i%4]};--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d+90}px;--r:${Math.random()*900}deg`;w.append(c)}
  setTimeout(()=>{g.querySelector('p').textContent=GRUSS;const l=document.createElement('label');l.textContent='Wie soll dich die App nennen?';const n=document.createElement('input');n.id='gn';n.maxLength=30;n.autocomplete='off';n.value=NAME;l.append(n);const o=document.createElement('button');o.className='go';o.textContent='App starten';o.onclick=()=>{mark();const v=n.value.trim();if(v){try{const s=JSON.parse(localStorage.getItem('pobeine1')||'{}');s.it=s.it||{};s.it.set={k:'s',days:[0,2,4],...s.it.set,name:v,u:Date.now()};localStorage.setItem('pobeine1',JSON.stringify(s));location.reload();return}catch(e){}}close()};w.append(l,o)},900)}}
function install(){const g=show(`<svg viewBox="0 0 150 150" width="130" aria-hidden="true" fill="none" stroke-width="13"><circle cx="75" cy="75" r="62" stroke="#5b8aff"/><circle cx="75" cy="75" r="44" stroke="#3ccdbd"/><circle cx="75" cy="75" r="26" stroke="#fff"/></svg><h1>Hier ist etwas für dich drin</h1><p>Hol es dir zuerst auf deinen Home-Bildschirm:</p><ol><li>Öffne diese Seite in <b>Safari</b>.</li><li>Tippe auf <b>Teilen</b>, das Quadrat mit dem Pfeil nach oben. Siehst du es nicht, tippe zuerst auf die drei Punkte.</li><li>Wähle <b>Zum Home-Bildschirm</b> und dann <b>Hinzufügen</b>.</li><li>Öffne das neue Symbol <b>Fitness</b>.</li></ol><button class="lt">Ohne Installation ansehen</button>`);g.querySelector('.lt').onclick=close}
if(ios&&!home)install();else if(!done())gift();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
try{navigator.storage?.persist?.()}catch(e){}
}
