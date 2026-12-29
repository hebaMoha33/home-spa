"use client";
import {useEffect,useState} from "react";
type InstallEvent=Event&{prompt:()=>Promise<void>;userChoice:Promise<{outcome:string}>};
export default function AdminApp({authenticated}:{authenticated:boolean}){
  const [installed,setInstalled]=useState(false),[ios,setIos]=useState(false);
  const [installEvent,setInstallEvent]=useState<InstallEvent|null>(null);
  const [registration,setRegistration]=useState<ServiceWorkerRegistration|null>(null);
  const [publicKey,setPublicKey]=useState(""),[enabled,setEnabled]=useState(false);
  const [supported,setSupported]=useState(false),[busy,setBusy]=useState(false);
  const [notice,setNotice]=useState("");
  async function request(data:unknown){
    const res=await fetch("/api/admin/push",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),cache:"no-store"});
    const result=await res.json();if(!res.ok)throw Error(result.message||"تعذر إتمام الطلب");return result;
  }
  useEffect(()=>{
    const nav=navigator as Navigator&{standalone?:boolean};
    setInstalled(window.matchMedia("(display-mode: standalone)").matches||!!nav.standalone);
    setIos(/iPhone|iPad|iPod/.test(nav.userAgent)||(nav.platform==="MacIntel"&&nav.maxTouchPoints>1));
    const install=(event:Event)=>{event.preventDefault();setInstallEvent(event as InstallEvent);};
    const done=()=>{setInstalled(true);setInstallEvent(null);};
    window.addEventListener("beforeinstallprompt",install);window.addEventListener("appinstalled",done);
    let active=true;
    if("serviceWorker" in navigator){
      navigator.serviceWorker.register("/admin-sw.js",{scope:"/admin"}).then(async reg=>{
        await navigator.serviceWorker.ready;
        if(!active)return;
        setRegistration(reg);
        if(!("PushManager" in window)||!("Notification" in window))return;
        setSupported(true);
        if(!authenticated)return;
        const res=await fetch("/api/admin/push",{cache:"no-store"});
        const data=await res.json();if(!res.ok)throw Error(data.message);
        if(!active)return;setPublicKey(data.publicKey);
        const subscription=await reg.pushManager.getSubscription();
        if(subscription&&Notification.permission==="granted"){
          const result=await request({action:"status",endpoint:subscription.endpoint});
          if(active)setEnabled(result.enabled===true);
        }
      }).catch(()=>{if(active&&authenticated)setNotice("تعذر تجهيز التنبيهات. أعيدي فتح لوحة الإدارة.");});
    }
    return()=>{active=false;window.removeEventListener("beforeinstallprompt",install);window.removeEventListener("appinstalled",done);};
  },[authenticated]);
  async function install(){
    if(!installEvent)return;
    await installEvent.prompt();const choice=await installEvent.userChoice;
    if(choice.outcome==="accepted")setInstalled(true);
    setInstallEvent(null);
  }
  async function enable(){
    if(!registration||!publicKey)return;
    setBusy(true);setNotice("");
    try{
      const permission=await Notification.requestPermission();
      if(permission!=="granted")throw Error("لم يتم السماح بالتنبيهات. يمكنك تعديل الإذن من إعدادات المتصفح أو الجوال.");
      const key=Uint8Array.from(atob(publicKey.replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(publicKey.length/4)*4,"=")),c=>c.charCodeAt(0));
      let sub=await registration.pushManager.getSubscription();
      if(sub){
        const old=sub.options.applicationServerKey;
        if(old&&Array.from(new Uint8Array(old)).join(",")!==Array.from(key).join(",")){await sub.unsubscribe();sub=null;}
      }
      if(!sub)sub=await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
      await request({action:"subscribe",subscription:sub.toJSON()});
      setEnabled(true);setNotice("تم تفعيل تنبيهات الحجوزات لهذا الجهاز.");
    }catch(e){setNotice(e instanceof Error?e.message:"تعذر تفعيل التنبيهات.");}finally{setBusy(false);}
  }
  async function action(type:"unsubscribe"|"test"){
    if(!registration)return;setBusy(true);setNotice("");
    try{
      const sub=await registration.pushManager.getSubscription();
      if(!sub){setEnabled(false);throw Error("لا يوجد اشتراك نشط. فعّلي التنبيهات أولاً.");}
      await request({action:type,endpoint:sub.endpoint});
      if(type==="unsubscribe"){await sub.unsubscribe();setEnabled(false);setNotice("تم إيقاف التنبيهات لهذا الجهاز.");}
      else setNotice("تم قبول إرسال التنبيه التجريبي. تحققي من إشعارات جهازك.");
    }catch(e){setNotice(e instanceof Error?e.message:"تعذر تنفيذ الطلب.");}
    finally{setBusy(false);}
  }
  return <section className="admin-card" style={{marginBlock:"1rem"}} aria-label="تطبيق الإدارة والتنبيهات">
    <h2 style={{fontSize:"1.15rem",marginBottom:".5rem"}}>تطبيق الإدارة والتنبيهات</h2>
    {!installed&&<div style={{marginBottom:".8rem"}}>
      {installEvent?<button type="button" className="primary-button" onClick={install}>تثبيت تطبيق هوم سبا</button>:<p style={{margin:0}}>{ios?"من Safari: المشاركة ← إضافة إلى الشاشة الرئيسية، ثم افتحي التطبيق.":"من قائمة المتصفح ⋮ اختاري تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية."}</p>}
    </div>}
    {authenticated&&<>
      {ios&&!installed?<p>على الآيفون، فعّلي التنبيهات من التطبيق بعد إضافته للشاشة الرئيسية.</p>:!supported?<p>التنبيهات تحتاج متصفحًا يدعم إشعارات الويب.</p>:<>
        <p>{enabled?"تنبيهات الحجوزات مفعّلة لهذا الجهاز.":"فعّلي التنبيهات لتصلك طلبات الحجوزات حتى عند إغلاق التطبيق."}</p>
        <div style={{display:"flex",gap:".5rem",flexWrap:"wrap",marginTop:".65rem"}}>
          {enabled?<><button type="button" className="primary-button" disabled={busy} onClick={()=>action("test")}>إرسال تنبيه تجريبي</button><button type="button" className="secondary-button" disabled={busy} onClick={()=>action("unsubscribe")}>إيقاف التنبيهات</button></>:<button type="button" className="primary-button" disabled={busy||!registration||!publicKey} onClick={enable}>تفعيل التنبيهات</button>}
        </div>
        {enabled&&<small>التنبيهات تستمر بعد تسجيل الخروج، دون عرض بيانات العملاء. أوقفيها قبل ترك الجهاز لشخص آخر.</small>}
      </>}
    </>}
    {notice&&<p role="status" style={{marginTop:".75rem"}}>{notice}</p>}
  </section>;
}
