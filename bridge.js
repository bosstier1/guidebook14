(()=>{
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const types={StunSec:'Оглушение, с',KnockdownSec:'Сбивание с ног, с',SlowSec:'Замедление, с',Heat:'Термический',Piercing:'Колотый',Blunt:'Ушибы',Slash:'Порезы',Structural:'По конструкциям',Stamina:'По выносливости',Cold:'Холод',Shock:'Электрический',Radiation:'Радиация',Caustic:'Кислотный',Poison:'Токсический',Bloodloss:'Кровопотеря',Asphyxiation:'Удушье'};
function dmg(d){return Object.entries(d||{}).map(([k,v])=>'<span>'+esc(types[k]||k)+' <b>'+esc(v)+'</b></span>').join('')||'<small>Нет фиксированного значения</small>'}
window.armory39=r=>{
 if(!r)return '';
 const ammo=r.ammo.map(([id,title,values,count,bullet])=>'<div class="charge39"><div>'+esc(title)+'<small>'+esc(id)+(bullet!==id?' → '+esc(bullet):'')+'</small></div><div>'+(count?'<small>За один снаряд · группа ×'+esc(count)+'</small>':'')+dmg(values)+'</div></div>').join('');
 const stat=(t,v)=>Object.keys(v).length?'<div class="charge39">'+t+'<div>'+dmg(v)+'</div></div>':'';
 return '<div class="spec39"><a target="_blank" rel="noopener noreferrer" href="https://github.com/dead-space-server/dead-space-14/blob/'+window.catalog39.revision+'/Resources/'+encodeURI(r.path)+'">'+esc(r.id)+' ↗</a>'+
 (r.gun?'<h3>Боеприпасы и урон'+(r.ammo.length?' · '+r.ammo.length:'')+'</h3>'+ammo:'')+
 stat('Удар',r.melee)+stat('Во включённом состоянии',r.on)+
 '<p class="xFine">Базовые игровые значения без брони и дополнительных эффектов. Урон по конструкциям и выносливости показан отдельно. Сборка '+window.catalog39.revision.slice(0,8)+'.</p></div>'
};
const hosts=[['Горизонт','f1.deadspace14.net'],['Титан','f2.deadspace14.net'],['Деймос','f3.deadspace14.net'],['Эрида','erida.deadspace14.net'],['Сектор Колосс','sf.deadspace14.net'],['Луна','main.luacorp.ru']];
const repo='https://github.com/bosstier1/guidebook14app',api='https://api.github.com/repos/bosstier1/guidebook14app/releases/latest';
window.lobby39=(home,icon,host)=>{
 const $=id=>document.getElementById(id),fleet=$('fleet39'),client=$('client39');
 fleet.innerHTML='<div class="cap39">'+icon('network',17)+'<h2>Серверы</h2><button aria-label="Обновить статусы" title="Обновить">'+icon('refresh-cw',15)+'</button></div><div id="ships39"></div><div class="clock39" role="status"></div>';
 let busy=false,last=0;
 const stamp=fleet.querySelector('.clock39'),refresh=fleet.querySelector('button');
 function render(data,loading=false){
  $('ships39').innerHTML=hosts.map(([name,domain])=>{
   const x=data?.find(a=>a.address==='ss14s://'+domain||a.address==='ss14s://'+domain+'/')?.statusData;
   const reboot=x?.restarting===true||x?.status==='restarting'||x?.run_level==='restarting';
   const known=Number.isInteger(x?.players);
   const state=reboot?'Перезапуск':!known?(loading?'Проверка…':'Нет данных'):['Лобби','В игре','Конец раунда'][x.run_level]||'Онлайн';
   const line=[state,known&&!reboot&&x.preset].filter(Boolean).join(' · ');
   const hint=['ss14s://'+domain,x?.map,x?.round_id?'Раунд №'+x.round_id:'','Копировать адрес'].filter(Boolean).join(' · ');
   return '<button type="button" class="ship39 '+(reboot?'restart':known?'ready':'')+'" data-server="'+domain+'" title="'+esc(hint)+'"><i></i><span><b>'+name+'</b><small>'+esc(line)+'</small></span><strong>'+(known&&!reboot?x.players+(x.soft_max_players?'<em> / '+Number(x.soft_max_players)+'</em>':''):'—')+'</strong></button>'
  }).join('')
 }
 fleet.addEventListener('click',async e=>{
  const el=e.target.closest('[data-server]');if(!el)return;const a='ss14s://'+el.dataset.server;
  try{await navigator.clipboard.writeText(a);stamp.textContent='Скопировано · '+el.dataset.server}catch{stamp.textContent=a}
 });
 async function load(){
  if(busy||home.hidden||document.hidden||Date.now()-last<10000)return;
  last=Date.now();busy=true;refresh.disabled=true;stamp.textContent='Обновляем данные…';
  try{
   const response=await fetch('https://hub.spacestation14.com/api/servers',{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(9000)});
   if(!response.ok)throw Error();const data=await response.json();if(!Array.isArray(data))throw Error();
   render(data);stamp.textContent='SS14 Hub · '+new Date().toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})+' · нажмите для копирования'
  }catch(err){render(null);stamp.textContent='Нет связи с SS14 Hub'}
  finally{busy=false;refresh.disabled=false}
 }
 render(null,true);refresh.onclick=()=>{if(Date.now()-last<10000){stamp.textContent='Повторная проверка через несколько секунд';return}load()};
 new MutationObserver(load).observe(home,{attributes:true,attributeFilter:['hidden']});document.addEventListener('visibilitychange',load);setInterval(load,45000);setTimeout(load,200);
 const app=host&&window.chrome?.webview;
 const local=window.guideVersion39;
 const latest=repo+'/archive/refs/heads/main.zip';
 const name='GuideBook14-win-x64.zip';
 client.innerHTML='<section><div class="cap39">'+icon('monitor',18)+'<h2>Guide Book 14</h2></div>'+
  '<small class="os39">Windows 10 / 11 · x64</small>'+
  '<p>'+(app?'Установлена версия <b id="installed39">v'+esc(local)+'</b>. Закрытие окна переводит приложение в спящий режим. Автоустановка обновлений и выход доступны в меню значка в трее.':'Приложение само проверяет обновления. Установку можно отложить.')+'</p>'+
  (app?'':'<a class="primary39" id="download39" href="'+latest+'" target="_blank" rel="noopener noreferrer">'+icon('download',17)+'Скачать приложение</a>')+
  '<button type="button" id="update39" class="primary39 '+(app?'':'second39')+'">'+icon('refresh-cw',16)+'Проверить обновления</button>'+
  '<div id="checks39" role="status" aria-live="polite"><div id="site39"></div><div id="release39"></div></div>'+
  '<div class="links39"><a id="source39" target="_blank" rel="noopener noreferrer" href="'+repo+'">Исходный код ↗</a><a href="'+repo+'/releases" target="_blank" rel="noopener noreferrer">Релизы ↗</a></div>'+
  (app?'':'<p class="choice39">Распакуйте ZIP целиком и запустите GuideBook14.exe.</p>')+'</section>';
 const btn=$('update39'),out=$('release39'),web=$('site39');
 const valid=v=>typeof v==='string'&&/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(v);
 function compare(a,b){
  const l=a.split('.').map(Number),r=b.split('.').map(Number);
  return l[0]-r[0]||l[1]-r[1]||l[2]-r[2]
 }
 function spin(on){btn.disabled=on;btn.setAttribute('aria-busy',String(on))}
 async function checkSite(){
  if(!/^https?:$/.test(location.protocol)){web.textContent='Проверка сайта доступна на опубликованной странице.';return}
  try{
   const url=new URL('version.json',window.guideBase36||location.href);
   url.searchParams.set('check',String(Date.now()));
   const response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(8000)});
   if(!response.ok)throw Error();
   const {version}=await response.json();
   if(!valid(version)||!valid(local))throw Error();
   const change=compare(version,local);
   if(change>0){
    web.textContent='Доступна новая версия сайта v'+version+' ';
    const reload=document.createElement('a');
    const fresh=new URL(window.guideBase36||location.href);
    fresh.searchParams.set('v',version);
    reload.href=fresh.href;reload.textContent='Обновить сайт';web.appendChild(reload);
   }else web.textContent=change===0?'Сайт v'+local+' актуален.':'Открыта более новая сборка сайта v'+local+'.'
  }catch{web.textContent='Не удалось проверить версию сайта. Повторите позже.'}
 }
 async function checkRelease(){
  const link=$('download39');
  link.href=latest;
  try{
   const r=await fetch(api,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(12000),headers:{Accept:'application/vnd.github+json'}});
   if(r.status===404){out.textContent='Публичного релиза приложения пока нет.';return}
   if([403,429].includes(r.status)){out.textContent='GitHub ограничил запросы. Попробуйте позже.';return}
   if(!r.ok)throw Error();
   const info=await r.json(),v=info.tag_name;
   if(typeof v!=='string'||!v.startsWith('v')||!valid(v.slice(1))||info.draft||info.prerelease){out.textContent='Релиз не подходит для обновления.';return}
   const a=info.assets?.find(x=>x.name===name);
   if(!a||a.browser_download_url!==repo+'/releases/download/'+v+'/'+name||!/^sha256:[0-9a-f]{64}$/.test(a.digest)||!Number.isSafeInteger(a.size)||a.size<1||a.size>400*1024*1024){
    out.textContent='Релиз '+v+' опубликован без подходящего ZIP с SHA-256.';return
   }
   link.href=a.browser_download_url;
   out.innerHTML='Приложение для Windows · '+esc(v)+'<details><summary>SHA-256 архива</summary><code>'+esc(a.digest.slice(7))+'</code></details>'
  }catch{out.textContent='Нет ответа от GitHub. Повторите проверку позже.'}
 }
 if(!app){
  const download=$('download39');
  download.title='Резервный ZIP из ветки main. Распакуйте и откройте GuideBook14.exe';
  checkRelease().then(()=>{
   if(download.href===latest)out.textContent='Запасная ссылка · ZIP ветки main';
   else download.title='Скачать ZIP последнего релиза';
  });
  btn.onclick=async()=>{
   if(btn.disabled)return;
   spin(true);web.textContent='Проверяем сайт…';out.textContent='Запрашиваем релиз GitHub…';
   try{await Promise.all([checkSite(),checkRelease()])}finally{spin(false)}
  };
  return
 }
 const remind=document.createElement('button');remind.id='remind39';remind.hidden=true;home.append(remind);
 const request=()=>{
  if(btn.disabled)return;
  spin(true);out.textContent='Запрашиваем релиз GitHub…';
  try{app.postMessage('checkUpdate')}catch{spin(false);out.textContent='Перезапустите приложение и повторите проверку.'}
 };
 btn.onclick=request;remind.onclick=request;
 app.addEventListener('message',({data})=>{
  if(typeof data!=='string')return;
  if(data.startsWith('installed:')&&valid(data.slice(10))){
   $('installed39').textContent='v'+data.slice(10);
   const badge=home.querySelector('.version38 b');if(badge)badge.textContent='v'+data.slice(10)
  }
  if(/^later:v\d+\.\d+\.\d+$/.test(data)){remind.hidden=false;remind.textContent='Доступна '+data.slice(6)+' · Обновить приложение';out.textContent='Обновление отложено.'}
  if(data==='current')remind.hidden=true;
  if(data.startsWith('updateInfo:'))out.textContent=data.slice(11);
  if(data==='checkFinished')spin(false);
 });
 app.postMessage('ready')
};
})();
