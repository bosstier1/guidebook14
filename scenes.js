// Lobby vignettes. Coordinates are percentages of the stage and pixels above its floor.
window.crewScenes=(home,art,library,pics,images)=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement;
 const prop=k=>new URL('assets/crew/'+k+'.png',window.guideBase36).href;
 const src=k=>art[k]||library.pics[k]||pics[images[k]?.[0]]?.[2]||prop(k);
 const scripts={
  service:['Мим бросает пирог. Клоун добивает оперативника битой.', '114','115', add=>{
   add('73',82,0,46,[[0,116],[17,82],[32,82],[39,86,1,16],[48,82],[55,87,4,24],[61,82],[69,85,0,30],[78,85,0,30,0,.25]]);
   add('whippedcream',25,14,31,[[0,25,14,0,0],[11,25,14],[22,51,33,170],[32,82,25,330],[39,83,19,360,0]]);
   add('baseball_bat',54,14,35,[[0,54,14,0,0],[27,54,14,-80],[41,61,22,-100],[50,74,14,37],[57,65,20,-100],[65,75,11,45],[78,64,18,0,0]]);
   for(let [i,k] of ['brain','heart-off','liver'].entries())add(k,82,16,23,[[0,82,16,0,0],[67,82,16,0,0],[76,76+i*6,28-i*4,170],[87,69+i*11,0,300],[91,69+i*11,4,337],[95,69+i*11,0,360]]);
  }],
  med:['Хирург оперирует ассистента. Гамлет взлетает, кружится и взрывается.','67','role61',add=>{
   add('table41',51,0,33,[[0,51,0,0,0],[9,51],[92,51],[99,51,0,0,0]]);
   add('knife41',38,23,17,[[0,36,20,-35,0],[11,38,33,-30],[16,45,17,12],[21,42,29,-28],[26,48,17,9],[31,45,27,-25],[36,51,16,8],[44,37,33,-35],[55,26,18,-60,0]]);
   add('hamlet41',51,22,18,[[0,51,19,0,0,.1],[36,51,19,0,0,.1],[45,51,26,0,1,.88],[58,51,51,0,1,1.15],[66,51,52,310],[76,51,52,1140,1,1.3],[79,51,52,1440,0,.15]]);
   add('boom25',51,43,39,[[0,51,44,0,0,0],[76,51,44,0,0,.1],[80,51,38,12,1,1.22],[89,51,35,30,0,1.35]]);
   for(let i=0;i<10;i++){
    const t=i*Math.PI/5;
    add(i%2?'✦':'✧',51,54,11,[[0,51,54,0,0],[76,51,54,0,0],[80,51+10*Math.cos(t),54+8*Math.sin(t),80,1,1.4],[94,51+29*Math.cos(t),39+25*Math.sin(t),200,0,.25]]);
   }
  }],
  engi:['Инженеры запускают питание. Разряд подбрасывает обоих.','42','role41',add=>{
   add('wrench',30,0,33,[[0,30,0,0,0],[19,42,9,40],[30,50,12,180],[42,50,6,330],[57,51,33,540],[82,52,0,720]]);
   add('ϟ',50,0,44,[[0,50,0,0,0],[40,50,0,0,0],[45,50,0,0,1,1.35],[49,50,0,0,0],[54,50,0],[62,50,0,0,0]]);
  }],
  science:['Учёные открывают портал, меняются местами и возвращаются.','role34','role35',add=>{
   add('◉',50,4,41,[[0,50,4,0,0,.1],[22,50,4,180,1,1.25],[65,50,4,460,1,1.2],[84,50,4,720,0,.1]]);
   add('avava',50,0,34,[[0,50,6,0,0],[50,50,6,0,0],[67,50,23,360],[81,50],[97,51]]);
  }],
  general:['Командование ЦК и ОБР перехватывают ядерного оперативника.','91','98',add=>{
   add('73',50,0,42,[[0,116],[25,50],[48,51,0,-15],[61,50,15,25],[72,51,0,85],[89,52,0,85]]);
   add('99',86,0,42,[[0,120],[24,115],[39,85],[58,76],[87,80]]);
   add('!',51,24,18,[[0,51,24,0,0],[35,51,24,0,0],[47,51,39],[58,51,42,0,0]]);
  }],
  training:['Капитан выдаёт пассажиру инструкцию. Тот поскальзывается на кожуре.','role1','role61',add=>{
   add('paper',28,16,27,[[0,28,16,0,0],[13,32,18],[34,68,17,345],[48,68,21],[61,64,34,630],[84,57,0,730]]);
   add('TrashBananaPeel',66,0,28,[[0,66,0,0,0],[23,66],[47,66],[66,84,15,180],[87,91,0,360]]);
  }]
 };
 const moves={
  service:[[[0,34],[10,26,5,-18],[18,27,0,20],[40,21],[83,26]],[[0,66],[13,48,5],[22,46],[32,55,6],[43,57,0,-14],[50,62,0,19],[57,57,0,-14],[65,62,0,19],[82,52]]],
  med:[[[0,34],[10,31],[16,35,0,11],[21,31],[26,35,0,12],[31,31],[36,35,0,14],[45,29],[65,25,0,-13],[77,25],[82,14,10,-29],[91,21],[99,34]],[[0,66],[7,62,12,38],[13,51,10,90],[76,51,10,90],[81,53,16,102],[88,51,10,90],[99,66,0,0]]],
  engi:[[[0,34],[40,34,0,20],[52,19,18,-29],[66,21],[85,29]],[[0,66],[40,66,0,-20],[52,81,18,29],[66,79],[85,71]]],
  science:[[[0,34],[19,29],[39,49,4,270,0,.1],[56,54,4,270,0,.1],[72,77,9,360],[86,71,0,360]],[[0,66],[19,71],[39,51,4,-270,0,.1],[56,46,4,-270,0,.1],[72,23,9,-360],[86,29,0,-360]]],
  general:[[[0,34],[21,14],[42,13],[62,19],[86,19]],[[0,66],[20,28],[40,28],[60,34,6,16],[80,32]]],
  training:[[[0,34],[23,24],[50,25],[70,31,0,15],[84,28]],[[0,66],[20,82],[46,66],[55,73,15,56],[66,73,0,90],[81,73,0,90],[94,70]]]
 };
 for(const button of home.querySelectorAll('.entry38')){
  const k=button.dataset.section,[hint,a,b,setup]=scripts[k],stage=button.querySelector('.stage40');
  const objects=[];
  function add(key,x,y,h,frames,actor=false){
   let el=document.createElement('span');
   if(key.length===1)el.textContent=key;
   else{const img=new Image();img.alt='';img.draggable=false;img.src=src(key);el.append(img)}
   el.className=actor?'actor40':'prop40';
   el.style.cssText='left:'+x+'%;height:'+h+'px;font-size:'+h+'px;bottom:'+y+'px';
   stage.append(el);objects.push({el,frames,actor})
  }
  add(a,34,0,47,moves[k][0],true);add(b,66,0,47,moves[k][1],true);
  setup(add);button.setAttribute('aria-description',hint);
  let running=[];
  const stop=()=>{for(const anim of running)anim.cancel();running=[];stage.classList.remove('playing40')};
  function play(){
   if(!root.classList.contains('actors40')||root.dataset.motion==='off'||reduce.matches||home.hidden||document.hidden)return;
   stop();stage.classList.add('playing40');
   for(const {el,frames,actor} of objects){
    const keys=frames.map(([time,x,y=0,rot=0,opacity=1,scale=1])=>({
      offset:time/100,left:x+'%',bottom:y+'px',opacity,transform:'translateX(-50%) rotate('+rot+'deg) scale('+scale+')'
    }));
    if(!actor)keys.push({...keys.at(-1),offset:1,opacity:0});
    running.push(el.animate(keys,{duration:k==='med'?4750:3400,iterations:Infinity,easing:'linear'}))
   }
  }
  button.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')play()});
  button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))play()});
  for(const e of ['pointerleave','blur','click'])button.addEventListener(e,stop);
  document.addEventListener('visibilitychange',stop);reduce.addEventListener('change',stop);
  new MutationObserver(stop).observe(home,{attributes:true,attributeFilter:['hidden']});
  new MutationObserver(stop).observe(root,{attributes:true,attributeFilter:['data-motion','class']})
 }
};
