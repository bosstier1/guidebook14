// Only small preferences go into cookies. An uploaded image never leaves the device.
window.guidePrefs=(()=>{
 const app=location.hostname==='chemistry-ss14.example',base=new URL(window.guideBase36);
 const path=base.pathname,root=document.documentElement;
 const cookie=k=>{try{return document.cookie.split('; ').find(x=>x.startsWith(k+'='))?.slice(k.length+1)}catch{}};
 const write=(k,v,ttl=31536000)=>{try{document.cookie=k+'='+v+'; Path='+path+'; SameSite=Lax; Max-Age='+ttl+(location.protocol==='https:'?'; Secure':'')}catch{}};
 let mode=app?'keep':cookie('gb40_choice');
 try{mode=sessionStorage.getItem('gb40_mode')||mode}catch{}
 if(!['keep','session','essential'].includes(mode))mode='';
 const store=()=>mode==='keep'?localStorage:sessionStorage;
 const key=k=>mode==='keep'?k:'gb40_temp:'+k;
 const profile='chemistry.ss14.ru.v1',fx='guidebook38.effects';
 const storage={
   getItem(k){return store().getItem(key(k))},
   setItem(k,v){store().setItem(key(k),v)}
 };
 const prefs={meteors:true,classic:false,scenes:true,palette:null};
 const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('gb-style-40'):null;
const basePalette=['#070709','#191918','#f9f8f6','#efcd97'];
 const keys=['back','panel','ink','accent'],labels=['Фон','Панели','Текст','Акцент'];
 const presets=[['Орбита','#060e21','#162844','#edf7ff','#7bdcff'],['Туманность','#120e1d','#251a38','#fff1ff','#daa1ff'],['Тайга','#051915','#10312b','#eafff5','#81e9b1']];
 const valid=color=>typeof color==='string'&&/^#[0-9a-f]{6}$/i.test(color);
 const rgb=color=>color.slice(1).match(/../g).map(x=>parseInt(x,16));
 const lum=color=>rgb(color).reduce((s,n,i)=>{const x=n/255;return s+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},0);
 function paintPalette(){
  const colors=prefs.palette;
  root.classList.toggle('custom41',!!colors);
  if(!colors)return;
  keys.forEach((name,i)=>root.style.setProperty('--user-'+name,colors[i]));
  root.style.setProperty('--user-rgb',rgb(colors[3]).join(' '));
  root.style.setProperty('--user-button',lum(colors[3])>.179?'#080b11':'#ffffff');
 }
 function editor(el,persist){
  const area=document.createElement('details');area.className='palette41';
  area.innerHTML=`<summary>Цветовая палитра <span class="dots41"></span></summary>
   <div class="samples41">${presets.map(([n,...v],i)=>`<button type="button" data-sample="${i}" style="--a:${v[3]};--b:${v[1]}">${n}</button>`).join('')}</div>
   <div class="picks41">${labels.map((n,i)=>`<div><label for="pick41${i}">${n}</label><input type="color" id="pick41${i}" data-color="${i}"><input type="text" data-hex="${i}" aria-label="${n} HEX" maxlength="7" autocomplete="off" spellcheck="false"></div>`).join('')}</div>
   <div class="sample41"><b>Guide Book 14</b> · Пример текста <span>Акцент</span></div>
   <small role="status"></small><button type="button" id="restorePalette41">Вернуть стандартные цвета</button>`;
  el.querySelector('.prefsActions40').before(area);
  function sync(){
   let c=prefs.palette||basePalette;
   area.querySelector('.dots41').innerHTML=c.map(v=>'<i style="background:'+v+'"></i>').join('');
   c.forEach((v,i)=>{
    let x=area.querySelector('[data-color="'+i+'"]'),y=area.querySelector('[data-hex="'+i+'"]');
    if(x.value!==v)x.value=v;
    if(document.activeElement!==y)y.value=v.toUpperCase()
   });
   const L=lum(c[2]),ratio=Math.min(...c.slice(0,2).map(v=>(Math.max(lum(v),L)+.05)/(Math.min(lum(v),L)+.05)));
   area.querySelector('small').textContent=ratio<4.5?'Слабый контраст текста. Измените фон, панели или текст.':'Выберите цвет или введите HEX. Изменения применяются сразу.';
   const prev=area.querySelector('.sample41');prev.style.background=c[1];prev.style.color=c[2];prev.style.borderColor=c[3];prev.querySelector('span').style.color=c[3]
  }
  function update(c){prefs.palette=c;paintPalette();sync()}
  area.addEventListener('input',e=>{
   const x=e.target,i=x.dataset.color??x.dataset.hex;
   if(i==null)return;
   const v='#'+x.value.trim().replace(/^#/,'');
   if(valid(v)){let c=[...prefs.palette||basePalette];c[i]=v.toLowerCase();update(c)}
   else area.querySelector('small').textContent='Введите шесть цифр HEX, например #77BBDD.'
  });
  area.addEventListener('focusout',()=>sync());
  area.addEventListener('change',e=>{e.stopPropagation();sync();persist()});
  area.onclick=e=>{
   const s=e.target.dataset.sample;
   if(s!=null||e.target.id==='restorePalette41'){update(s==null?null:presets[s].slice(1));persist()}
  };
  sync()
 }


 function load(){
   try{
    let p=JSON.parse(storage.getItem(fx));
    if(mode==='keep'&&cookie('gb40_style'))p=JSON.parse(decodeURIComponent(cookie('gb40_style')));
    prefs.palette=Array.isArray(p?.palette)&&p.palette.length===4&&p.palette.every(valid)?p.palette:null;
    for(const k of ["classic","scenes","meteors"])if(typeof p?.[k]==='boolean')prefs[k]=p[k];
   }catch{}
 }
 load();paintPalette();
 let objectUrl='',request=0;
 function wallpaper(src){
  if(objectUrl)URL.revokeObjectURL(objectUrl);
  objectUrl=src instanceof Blob?URL.createObjectURL(src):'';
  root.classList.toggle('wall40',!!src);
  root.style.setProperty('--wall40',src?'url("'+(objectUrl||src)+'")':'none');
 }
 function database(action,file){
  return new Promise((resolve,reject)=>{
   const open=indexedDB.open('guidebook14-style',1);
   open.onupgradeneeded=()=>open.result.createObjectStore('images');
   open.onerror=()=>reject(open.error);
   open.onsuccess=()=>{
    const db=open.result,tx=db.transaction('images',action==='get'?'readonly':'readwrite'),os=tx.objectStore('images');
    const op=action==='put'?os.put(file,'wall'):os[action]('wall');
    tx.oncomplete=()=>{db.close();resolve(op.result)};
    tx.onabort=()=>{db.close();reject(tx.error)}
   }
  })
 }
 async function restore(){
  const n=++request;
  try{
   const image=mode==='keep'?await database('get'):sessionStorage.getItem('gb40_wall');
   if(request===n)wallpaper(image instanceof Blob||/^data:image\/(png|gif);base64,/i.test(image)?image:null)
  }catch{}
 }
 if(mode)restore();
 if(location.hash==='#brew'){
  root.classList.toggle('common40',!prefs.classic);
  if(channel)channel.onmessage=()=>{if(mode==='keep')restore()};
  window.addEventListener('storage',e=>{if(e.key===fx&&mode==='keep'){load();paintPalette();root.classList.toggle('common40',!prefs.classic)}});
 }
 async function put(file){
  ++request;
  if(mode==='keep')await database(file?'put':'delete',file);
  else if(file){
   const data=await new Promise((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=fail;r.readAsDataURL(file)});
   sessionStorage.setItem('gb40_wall',data)
  }else sessionStorage.removeItem('gb40_wall');
  wallpaper(file);
  channel?.postMessage('wall')
 }

 function attach({getState,save,applyTheme,options,refresh,notice}){
  function apply(){
   paintPalette();
   root.classList.toggle('common40',!prefs.classic);
   root.classList.toggle('actors40',prefs.scenes);
   refresh()
  }
  function persist(){
   const str=JSON.stringify({...prefs,motion:getState().motion});
   if(mode==='keep')write('gb40_style',encodeURIComponent(str));
   try{storage.setItem(fx,str)}catch{notice('Браузер не разрешил сохранить оформление.','info')}
   apply()
  }
  function consent(edit=false){
   const box=document.createElement('dialog');
   box.id='consent40';box.setAttribute('aria-labelledby','choiceTitle40');
   box.innerHTML='<img src="'+new URL('assets/guide.svg',base)+'" width="44" alt=""><h2 id="choiceTitle40">Запомнить настройки?</h2>'+
   '<p>Cookie и хранилище браузера сохраняют оформление и избранное во всех разделах. Фон остаётся на устройстве.</p>'+
   '<p>Выбор запоминается на год. В режиме сеанса изменения действуют до закрытия вкладки. При отказе запомним только ваш выбор. Для онлайна нужен случайный код сеанса.</p>'+
   '<button value="keep">Принять и сохранить</button><button value="session">Только на этот сеанс</button><button value="essential">Только необходимые</button>';
   document.body.append(box);
   const choose=async choice=>{
    const old=mode;
    let restoreProfile=false;
    mode=choice;
    try{
     if(choice==='session')sessionStorage.setItem('gb40_mode',choice);
     else sessionStorage.removeItem('gb40_mode');
     write('gb40_choice',choice,choice==='session'?0:31536000);
     if(choice!=='keep')write('gb40_style','',0);
     if(location.protocol==='file:'||(!cookie('gb40_choice')&&choice!=='session'))sessionStorage.setItem('gb40_mode',choice);
     if(choice==='keep'&&old!=='keep'){
      const current=localStorage.getItem(profile);
      restoreProfile=!old&&(!!current||Object.keys(localStorage).some(k=>k.startsWith('guidebook21.')));
      if(old&&current){
       // A previous saved profile may contain plans. Preserve them when opting back in.
       const saved=validate(JSON.parse(current));
       const active=getState();
       for(const plan of saved.plans)if(!active.plans.some(p=>p.id===plan.id))active.plans.push(plan);
       active.pins=[...new Set([...saved.pins,...active.pins])];
       active.notes={...saved.notes,...active.notes};
       save()
      }
      if(!old&&current&&!sessionStorage.getItem('gb40_temp:'+profile))Object.assign(getState(),validate(JSON.parse(current)));
      else if(!current)save();
      if(!old)load();
      // Carry across in-tab choices without replacing any existing recipe collection.
      for(const key of Object.keys(sessionStorage)){
       if(!key.startsWith('gb40_temp:guidebook'))continue;
       const name=key.slice('gb40_temp:'.length);
       if(!localStorage.getItem(name))localStorage.setItem(name,sessionStorage.getItem(key));
      }
      const temp=sessionStorage.getItem('gb40_wall');
      if(temp){await put(fetchData(temp));sessionStorage.removeItem('gb40_wall')}
     }
     if(old==='keep'&&choice!=='keep'){
      save();
      await database('delete').catch(()=>{});
      localStorage.removeItem(fx)
     }
    }catch{notice('Не удалось сохранить часть настроек. Проверьте разрешения браузера.','info')}
    persist();applyTheme();restore();box.close();box.remove();
    if(restoreProfile&&cookie('gb40_choice')==='keep'){location.reload();return}
    if(edit)options()
   };
   box.onclick=e=>{if(e.target.value)choose(e.target.value)};
   box.oncancel=e=>{e.preventDefault();if(edit){box.remove();options()}else choose('session')};
   box.showModal()
  }
  function fetchData(url){
   const [type,data]=url.split(',');
   const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
   return new Blob([bytes],{type:type.slice(5).split(';')[0]})
  }
  function bind(el){
   editor(el,persist);
   const file=el.querySelector('#image40'),status=el.querySelector('#feedback40');
   el.querySelector('#choose40').onclick=()=>file.click();
   el.querySelector('#forget40').onclick=async()=>{
    try{await put(null);status.textContent='Стандартный фон восстановлен.'}catch{status.textContent='Не удалось удалить фон.'}
   };
   file.onchange=async()=>{
    const f=file.files[0];if(!f)return;
    file.value='';
    if(!['image/png','image/gif'].includes(f.type)||f.size>16*1024*1024){status.textContent='Выберите PNG или GIF до 16 МБ.';return}
    const src=URL.createObjectURL(f),img=new Image();img.src=src;
    try{
     await img.decode();
     if(img.width*img.height>32000000)throw Error();
     await put(f);status.textContent='Фон установлен во всех разделах.'
    }catch{status.textContent='Файл не читается или не хватает места. Попробуйте изображение поменьше.'}
    finally{URL.revokeObjectURL(src)}
   };
   const choice=el.querySelector('#choice40');
   if(app)choice.remove();else choice.onclick=()=>{document.getElementById('modal').close();consent(true)};
  }
  document.addEventListener('click',e=>{if(e.target.closest('[data-settings40]'))options()});
  window.addEventListener('storage',e=>{
   if(e.key===fx&&mode==='keep'&&e.newValue){
    load();const p=JSON.parse(e.newValue);
    if(typeof p.motion==='boolean')getState().motion=p.motion;
    applyTheme();apply()
   }
  });
  if(channel)channel.onmessage=()=>{if(mode==='keep')restore()};
  apply();
  if(!mode&&location.hash!=='#brew')consent();
  return {persist,bind}
 }
 return {storage,prefs,attach,app,get persistent(){return mode==='keep'}}
})();
