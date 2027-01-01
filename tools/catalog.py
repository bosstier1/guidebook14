from pathlib import Path
import re,json,yaml,collections,functools,sys
root=Path(sys.argv[1] if len(sys.argv)>1 else 'ds')/'Resources'
class Loader(yaml.CSafeLoader):pass
Loader.add_multi_constructor('!',lambda loader,tag,n:loader.construct_mapping(n) if isinstance(n,yaml.MappingNode) else loader.construct_sequence(n) if isinstance(n,yaml.SequenceNode) else loader.construct_scalar(n))
entities={};paths={}; names={}
for f in sorted((root/'Locale/ru-RU').rglob('*.ftl')):
 for key,n in re.findall(r'^ent-([\w.-]+)\s*=[ \t]*(.+)$',f.read_text(encoding='utf-8-sig'),re.M):
  if '{' not in n:names[key]=n.strip()
for f in sorted((root/'Prototypes').rglob('*.yml')):
 raw=f.read_text(encoding='utf-8-sig')
 if 'type: entity' not in raw:continue
 try: data=yaml.load(raw,Loader=Loader)
 except Exception as err:print(f,err);continue
 for obj in data or []:
  if not isinstance(obj,dict) or obj.get('type')!='entity' or not obj.get('id'):continue
  key=obj['id'];entities[key]=obj;paths[key]=str(f.relative_to(root))
def arr(x):return x if isinstance(x,list) else [x] if x else []
def merge(a,b):
 res=a.copy()
 for k,v in b.items():res[k]=merge(a[k],v) if k not in ('damage','activatedDamage','whitelist','blacklist') and k in a and isinstance(a[k],dict) and isinstance(v,dict) else v
 return res
@functools.cache
def comp(k):
 e=entities.get(k,{});d={}
 for parent in reversed(arr(e.get('parent'))):d=merge(d,comp(parent))
 for c in e.get('components') or []:
  if isinstance(c,dict) and 'type' in c:
   d=merge(d,{c['type']:c})
 return d
def name(k):
 return names.get(k) or entities.get(k,{}).get('name') or k
live={k:comp(k) for k,v in entities.items() if not v.get('abstract')}
import base64
base=Path(__file__).resolve().parents[1]
s=(base/'content.js').read_text()
s=json.JSONDecoder().raw_decode(s[s.index('"afterbegin",')+13:])[0]
old=json.loads(s.split('id="book22"')[1].split('>',1)[1].split('</script>')[0])['guns']
tags=collections.defaultdict(list)
for k,c in live.items():
 for t in c.get('Tag',{}).get('tags',[]) or []:tags[t].append(k)
selected=json.loads((base/'tools'/'weapons.json').read_text())
def ammo(c):
 types=set()
 def feed(d,mag=False):
  if not d:return
  start=d.get('startingItem') or d.get('proto')
  allowed=set([start]) if start else set()
  for t in (d.get('whitelist') or {}).get('tags',[]) or []:allowed.update(tags[t])
  for x in allowed:
   obj=live.get(x,{})
   if mag:feed(obj.get('BallisticAmmoProvider'))
   elif 'BallisticAmmoProvider' not in obj and 'Gun' not in obj: types.add(x)
 for slot,d in c.get('ItemSlots',{}).get('slots',{}).items():
  if slot in ['gun_chamber','gun_magazine','projectiles']:feed(d,slot=='gun_magazine')
 for p in ['BallisticAmmoProvider','RevolverAmmoProvider']:feed(c.get(p))
 if 'ContainerAmmoProvider' in c:
  whitelist=c.get('Storage',{}).get('whitelist') or {}
  for tag in whitelist.get('tags',[]):types.update(tags[tag])
  for component in whitelist.get('components',[]):types.update(k for k,v in live.items() if component in v)
 if 'Emitter' in c:
  types.add(c['Emitter'].get('boltType','EmitterBolt'))
  types.update(c['Emitter'].get('selectableTypes',[]))
 for p in ['BasicEntityAmmoProvider','BatteryAmmoProvider','SolutionAmmoProvider','NinjaAmmoProvider']:
  if c.get(p,{}).get('proto'):types.add(c[p]['proto'])
 for d in (c.get('BatteryWeaponFireModes',{}).get('fireModes') or [])+(c.get('GunAmmoModes',{}).get('modes') or []):
  if d.get('proto'):types.add(d['proto'])
 return sorted(x for x in types if not live.get(x,{}).get('CartridgeAmmo',{}).get('spent'))
def damage(x):
 bullet=live.get(x,{}).get('CartridgeAmmo',{}).get('proto') or x
 c=live.get(bullet,{})
 spread=c.get('ProjectileSpread',{});count=spread.get('count')
 if spread.get('proto'):c=live.get(spread['proto'],c)
 vals={}
 for p in ['Projectile','HitscanBasicDamage','DamageOtherOnHit']:
  vals=c.get(p,{}).get('damage',{}).get('types',{})
  if vals:break
 vals=vals.copy()
 for p in ['HitscanStaminaDamage','StaminaDamageOnCollide']:
  if 'staminaDamage' in c.get(p,{}):vals['Stamina']=c[p]['staminaDamage']
 stun=c.get('StunOnCollide',{})
 for field,key in [('stunAmount','StunSec'),('knockdownAmount','KnockdownSec'),('slowdownAmount','SlowSec')]:
  if stun.get(field):vals[key]=stun[field]
 return [x,name(x),vals,count,bullet]
credits={}
def sprite(c):
 sp=c.get('Sprite',{}); folder=sp.get('sprite')
 if not isinstance(folder,str):return ''
 path=root/'Textures'/folder.lstrip('/')
 for n in ['base',sp.get('state'),'icon','item','gun','unlit','off']:
  if not n or not isinstance(n,str):continue
  p=path/(n+'.png')
  if p.is_file() and p.stat().st_size<8000:
   data=p.read_bytes()
   if int.from_bytes(data[16:20],'big')<=64 and int.from_bytes(data[20:24],'big')<=64:
    try: meta=json.loads((path/'meta.json').read_text(encoding='utf-8-sig'))
    except: continue
    if not meta.get('license') or not meta.get('copyright'):continue
    if not re.match('^(CC-|MIT|Public|PD)',meta['license']):continue
    credits[str(p.relative_to(root))]=(meta['license'],meta['copyright'])
    return 'data:image/png;base64,'+base64.b64encode(data).decode()
 return ''
items={
 'WeaponLauncherRPG70':['РПГ-70','Пусковые устройства',['Синдикат'],['Синдикат · аплинк. Одноразовый гранатомёт.'],{},'WeaponLauncherRPG70'],
 'WeaponTemperatureGun':['Термопушка','Энергетическое',['Создание'],['Изготовление в отделе безопасности после исследования технологии.'],{},'WeaponTemperatureGun']
}
pics={};rows={}
assert set(selected)==set(old)|set(items)
for key,k in selected.items():
 c=live[k]
 if key in items:
  image=sprite(c)
  if image:pics[key]=image
 rows[key]={'id':k,'path':paths[k],'ammo':[damage(x) for x in ammo(c)] if 'Gun' in c else [],'rate':c.get('Gun',{}).get('fireRate'),'gun':'Gun' in c,'melee':c.get('MeleeWeapon',{}).get('damage',{}).get('types',{}),'on':c.get('ItemToggleMeleeWeapon',{}).get('activatedDamage',{}).get('types',{})}
result=dict(items=items,rows=rows,pics=pics,revision='447d25f7c73bf97b70e3cc3420edf1058847d60f')
(base/'catalog.js').write_text('window.catalog39='+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(items),len(rows),len(pics),collections.Counter(v[1] for v in items.values()))
print('without ammo',[r['id'] for r in rows.values() if r['gun'] and not r['ammo']])

with (base/'assets'/'ATTRIBUTION.txt').open('w',encoding='utf-8') as out:
 print('Корпоративный закон · https://wiki.deadspace14.net/Корпоративный_Закон','https://wiki.deadspace14.net/images/f/fd/KZ.png','Участники вики МК14 · https://creativecommons.org/licenses/by-nc-sa/4.0/',sep='\n',file=out)
 print('Unmodified sprites. Source: https://github.com/dead-space-server/dead-space-14/tree/'+result['revision']+'/Resources',file=out)
 for path,(lic,by) in sorted(credits.items()):
  print(path,lic,by,sep=' | ',file=out)

 for lic in sorted({lic for lic,by in credits.values()}):
  print(lic,'https://creativecommons.org/licenses/'+lic[3:-4].lower()+'/'+lic[-3:]+'/',file=out)
