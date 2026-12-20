// Guide Book 14. Single presence room for all sections of one site.
// Cloudflare Worker + Durable Objects. Counts browsers, not tabs.
const headers={'Content-Type':'application/json','Cache-Control':'no-store'};
export class Visitors {
 constructor(ctx){this.ctx=ctx;this.entries=new Map()}
 async fetch(request){
  const now=Date.now(),id=await request.text();
  for(const [key,until] of this.entries)if(until<=now)this.entries.delete(key);
  if(id&&this.entries.size>=20000&&!this.entries.has(id))return new Response(null,{status:503});
  if(id)this.entries.set(id,now+70000);
  return new Response(JSON.stringify({online:this.entries.size}),{headers})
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
  if(!origin||origin!==expected||request.method!=='POST'||new URL(request.url).pathname!=='/online')return new Response(null,{status:403});
  if(Number(request.headers.get('content-length'))>80)return new Response(null,{status:413});
  const id=await request.text();
  if(!/^[a-f0-9]{32}$/.test(id))return new Response(null,{status:400});
  const room=env.VISITORS.get(env.VISITORS.idFromName('guide-book-14'));
  const r=await room.fetch('https://room/online',{method:'POST',body:id});
  return new Response(r.body,{status:r.status,headers:{...headers,'Access-Control-Allow-Origin':origin,'Vary':'Origin'}})
 }
};
