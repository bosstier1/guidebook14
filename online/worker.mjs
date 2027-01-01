// Guide Book 14. Single presence room for all sections of one site.
// Cloudflare Worker + Durable Objects. Counts browsers, not tabs.
const headers={'Content-Type':'application/json','Cache-Control':'no-store'};
export class Visitors {
 constructor(ctx){
  this.storage=ctx.storage;
  this.sql=this.storage.sql;
  // Cloudflare can unload an idle room between two 25-second heartbeats.
  this.sql.exec('CREATE TABLE IF NOT EXISTS presence (id TEXT PRIMARY KEY, expires INTEGER NOT NULL)');
  this.sql.exec('CREATE INDEX IF NOT EXISTS presence_expiry ON presence(expires)')
 }
 async alarm(){
  this.sql.exec('DELETE FROM presence WHERE expires <= ?',Date.now());
  const {next}=this.sql.exec('SELECT MIN(expires) AS next FROM presence').one();
  if(next!==null)await this.storage.setAlarm(next)
 }
 async fetch(request){
  const id=await request.text(),now=Date.now();
  this.sql.exec('DELETE FROM presence WHERE expires <= ?',now);
  if(id){
   this.sql.exec('INSERT INTO presence(id,expires) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET expires=excluded.expires',id,now+70000);
   if(this.sql.exec('SELECT COUNT(*) AS n FROM presence').one().n>20000){
    this.sql.exec('DELETE FROM presence WHERE id=?',id);
    return new Response(null,{status:503})
   }
   if(await this.storage.getAlarm()===null)await this.storage.setAlarm(now+70000)
  }
  const {online}=this.sql.exec('SELECT COUNT(*) AS online FROM presence').one();
  return new Response(JSON.stringify({online}),{headers})
 }
}
export default {
 async fetch(request,env){
  const origin=request.headers.get('Origin');
  if(request.method==='GET'&&new URL(request.url).pathname==='/online'){
   const room=env.VISITORS.get(env.VISITORS.idFromName('guide-book-14'));
   const r=await room.fetch('https://room/online');
   return new Response(r.body,{status:r.status,headers:{...headers,'Access-Control-Allow-Origin':'*'}})
  }
  let expected;
  try { expected=new URL(env.SITE_ORIGIN).origin; } catch { return new Response(null,{status:503}); }
  if((origin!==expected&&origin!=='https://chemistry-ss14.example')||request.method!=='POST'||new URL(request.url).pathname!=='/online')return new Response(null,{status:403});
  if(Number(request.headers.get('content-length'))>80)return new Response(null,{status:413});
  const id=await request.text();
  if(!/^[a-f0-9]{32}$/.test(id))return new Response(null,{status:400});
  const room=env.VISITORS.get(env.VISITORS.idFromName('guide-book-14'));
  const r=await room.fetch('https://room/online',{method:'POST',body:id});
  return new Response(r.body,{status:r.status,headers:{...headers,'Access-Control-Allow-Origin':origin,'Vary':'Origin'}})
 }
};
