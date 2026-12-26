// No offline shell, no cache and no rewriting of subresources. The browser
// limits this worker to /cpu/ and we narrow that to its own two entry URLs.
'use strict'
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.mode!=='navigate'||r.method!=='GET')return
 const url=new URL(r.url),scope=new URL(self.registration.scope)
 if(url.origin!==scope.origin||![scope.pathname,scope.pathname+'index.html'].includes(url.pathname))return
 event.respondWith((async()=>{
  const response=await fetch(r)
  if(!response.ok||response.redirected)return response
  const headers=new Headers(response.headers)
  headers.set('Cross-Origin-Opener-Policy','same-origin')
  headers.set('Cross-Origin-Embedder-Policy','require-corp')
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers})
 })())
})
