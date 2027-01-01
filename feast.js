// Dead Space 14 · Resources/Prototypes/_DeadSpace/NewYear/feast.yml
window.addFeast40 = ({list,names,pics,images,library}) => {
 const base = new URL('assets/crew/',window.guideBase36);
 const url = key => new URL(key+'.png',base).href;
 const source = '_DeadSpace/NewYear/feast.yml · 118d2a52';
 function sprite(key, label, file) {
   names[key]=label;
   images[key]=[key];
   pics[key]=[1,1,url(file)];
 }
 sprite('FoodEggBoiled','Варёное яйцо','egg');
 sprite('Paper','Лист бумаги','paper');
 for (const [key,title,file,solids] of [
   ['Olivier','Оливье','olivier','FoodBowlBig FoodPotato FoodCarrot FoodMeatCooked FoodEggBoiled'],
   ['Herring','Селёдка под шубой','herring','FoodBowlBig FoodMeatFish FoodPotato FoodOnionRedSlice FoodCarrot'],
   ['Mimosa','Салат «Мимоза»','mimosa','FoodBowlBig FoodEggBoiled FoodMeatFish FoodCheeseSlice FoodOnionSlice'],
   ['Aspic','Холодец','aspic','FoodBowlBig FoodMeatCooked FoodGarlic FoodOnionSlice'],
   ['Cookie','Новогоднее печенье с предсказанием','cookie_fortune','FoodBakedCookie Paper']
 ]) {
   const out='NewYear'+key;
   sprite(out,title,file);
   list.push({id:'Recipe'+out,out,title,source,group:'Новый год на орбите',how:'Микроволновка',
     parts:solids.split(' ').map(id=>[id,1,'шт.',false]),qty:1,unit:'шт.',sec:key==='Cookie'?5:8,t:0,bar:false});
 }
 // NewYearMidnight inherits Champagne and does not declare a dedicated drink sprite.
 const out='NewYearMidnight';
 sprite(out,'Полночь на орбите','glass');
 list.push({id:out,out,title:names[out],source,group:'Новый год на орбите',how:'Барная ложка',
   parts:[['Champagne',2],['JuiceApple',2],['Grenadine',1]].map(([id,n])=>[id,n,'унц.',false]),
   qty:5,unit:'унц.',sec:0,t:0,bar:true});
 library.roles[103]=['Авава Центкомович','','Центральное командование','Питомец администратора ЦК',
   'Вава — официальный сотрудник Центрального командования и спутница администратора. Встречайте гостей ЦК и держитесь рядом с администратором.',
   'Вава понимает общую речь, но поначалу не может на ней отвечать. В снаряжении есть фуражка, плащ, гарнитура и КПК ЦК. У Вавы установлен имплант «Щит разума».','ocean'];
 library.pics[103]=url('avava');
};
