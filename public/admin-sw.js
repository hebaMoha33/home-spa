// Deliberately no fetch/cache handler: never store private admin data offline.
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("push", event => {
  let msg={title:"إدارة هوم سبا",body:"وصل طلب جديد. افتحي لوحة الإدارة."};
  try {if(event.data)msg={...msg,...event.data.json()};} catch {}
  event.waitUntil(self.registration.showNotification(msg.title,{
    body:msg.body,icon:"/admin/icon-192.png",badge:"/admin/icon-192.png",lang:"ar",dir:"rtl",
    data:{url:"/admin"}
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil((async()=>{
    const target=new URL("/admin",self.location.origin).href;
    const windows=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    const existing=windows.find(c=>new URL(c.url).pathname==="/admin" && new URL(c.url).origin===self.location.origin);
    if(existing){await existing.focus();await existing.navigate(target);}
    else await self.clients.openWindow(target);
  })());
});
