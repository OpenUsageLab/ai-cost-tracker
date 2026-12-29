const prefix='openusagelab-ai-cost-tracker-'
const version=prefix+'v1'
const base=self.registration.scope
const home=new URL('index.html',base).href
const assets=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']
  .map(path=>new URL(path,base).href)

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()){
      if(name.startsWith(prefix)&&name!==version)await caches.delete(name)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const url=new URL(event.request.url)
  url.search=''
  url.hash=''
  const key=url.href===base?home:url.href
  if(!assets.includes(key))return
  event.respondWith((async()=>{
    const cache=await caches.open(version)
    const cached=await cache.match(key)
    if(cached && key!==home)return cached
    try{
      const response=await fetch(event.request,{signal:AbortSignal.timeout(5000)})
      if(response.ok&&!response.redirected){
        try{await cache.put(key,response.clone())}catch{}
      }
      return response.ok?response:(cached||response)
    }catch(error){
      if(cached)return cached
      throw error
    }
  })())
})
