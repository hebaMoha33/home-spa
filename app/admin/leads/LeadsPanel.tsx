"use client";
import {useEffect,useState,useCallback,type FormEvent} from "react";
type Lead={id:string;created_at:string;received_at:string|null;last_contact_at:string|null;name:string;phone:string;service:string;duration:string;status:string;price:number|null;paid_amount:number|null;paid_at:string|null;admin_note:string;message:string;lead_source:string;ad_click_id:string|null;ad_click_kind:string|null;ads_consent:boolean};
type Click={id:string;created_at:string;channel:string};
const states=[["new","جديد"],["contacted","تم التواصل"],["confirmed","حجز مؤكد"],["completed","تم تنفيذ الجلسة"],["cancelled","ملغي"]];
const sources:Record<string,string>={form:"فورم الحجز",whatsapp:"واتساب",phone:"اتصال",other:"أخرى"};
const tz="Asia/Riyadh";
const fmt=new Intl.DateTimeFormat("ar-SA",{calendar:"gregory",numberingSystem:"latn",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:true,timeZone:tz});
const stamp=(v:string|null)=>v&&Number.isFinite(Date.parse(v))?fmt.format(new Date(v)):"غير مسجل";
const received=(l:Lead)=>l.received_at||l.created_at;
const localNow=()=>new Date(Date.now()+3*3600000).toISOString().slice(0,16);
const day=(v:string)=>new Date(Date.parse(v)+3*3600000).toISOString().slice(0,10);
const paid=(l:Lead)=>l.status==="completed"&&Number(l.paid_amount)>0&&!!l.paid_at;
const ready=(l:Lead)=>paid(l)&&l.ads_consent&&!!l.ad_click_id&&l.ad_click_kind==="gclid";
const money=(v:number)=>new Intl.NumberFormat("ar-SA",{style:"currency",currency:"SAR",maximumFractionDigits:2}).format(v);
function wa(phone:string){const d=phone.replace(/\D/g,"");return d.startsWith("05")?"966"+d.slice(1):d.startsWith("00966")?d.slice(2):d;}
const csvCell=(v:unknown)=>'"'+String(v??"").replace(/"/g,'""')+'"';
function download(rows:Lead[]){
  const table=[["Google Click ID","Conversion Name","Conversion Time","Conversion Value","Conversion Currency","Order ID"],...rows.map(l=>[l.ad_click_id,"Home Spa - Completed Booking",new Date(Date.parse(l.paid_at!)+3*3600000).toISOString().slice(0,19).replace("T"," ")+"+0300",l.paid_amount,"SAR",l.id])];
  const url=URL.createObjectURL(new Blob([table.map(r=>r.map(csvCell).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="homespa-conversions-"+localNow().slice(0,10)+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function n(v:FormDataEntryValue|null){return v===""||v===null?null:Number(v);}
export default function LeadsPanel(){
  const [leads,setLeads]=useState<Lead[]>([]),[clicks,setClicks]=useState<Click[]>([]);
  const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
  const [source,setSource]=useState("all"),[status,setStatus]=useState("all"),[search,setSearch]=useState(""),[filterDate,setFilterDate]=useState("");
  const [view,setView]=useState<"leads"|"clicks">("leads"),[adding,setAdding]=useState(false);
  const load=useCallback(async()=>{
    setLoading(true);setError("");
    try{const r=await fetch("/api/admin/leads",{cache:"no-store"});if(r.status===401){window.location.href="/admin";return false;}const data=await r.json();if(!r.ok)throw Error(data.message);setLeads(data.leads);setClicks(data.clicks);return true;}
    catch(e){setError(e instanceof Error?e.message:"تعذر تحميل البيانات");return false;}finally{setLoading(false);}
  },[]);
  useEffect(()=>{void load();},[load]);
  async function send(body:unknown){
    setBusy(true);setError("");setNotice("");
    try{const r=await fetch("/api/admin/leads",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const d=await r.json();if(!r.ok)throw Error(d.message);const ok=await load();if(ok)setNotice("تم حفظ البيانات");return ok;}
    catch(e){setError(e instanceof Error?e.message:"تعذر الحفظ");return false;}finally{setBusy(false);}
  }
  async function add(e:FormEvent<HTMLFormElement>){
    e.preventDefault();const data=new FormData(e.currentTarget);
    if(await send({action:"add",...Object.fromEntries(data)}))setAdding(false);
  }
  async function save(e:FormEvent<HTMLFormElement>,id:string){
    e.preventDefault();const f=new FormData(e.currentTarget);
    await send({action:"save",id,status:f.get("status"),price:n(f.get("price")),paid_amount:n(f.get("paid_amount")),note:f.get("note")});
  }
  const matches=leads.filter(l=>(source==="all"||l.lead_source===source)&&(status==="all"||l.status===status)&&(!filterDate||day(received(l))===filterDate)&&(!search||[l.name,l.phone,l.service].some(x=>x.toLowerCase().includes(search.toLowerCase())))).sort((a,b)=>Date.parse(received(b))-Date.parse(received(a)));
  const visibleClicks=clicks.filter(c=>(source==="all"||c.channel===source)&&(!filterDate||day(c.created_at)===filterDate));
  const settled=matches.filter(paid),eligible=matches.filter(ready);
  return <main className="admin-shell">
    <header className="admin-header"><div><h1>متابعة العملاء والتحويلات</h1><p>هوم سبا · جميع الأوقات بتوقيت الرياض (UTC+3)</p></div><div><a className="secondary-button" href="/admin">العودة للوحة</a><button type="button" className="secondary-button" onClick={load} disabled={busy||loading}>تحديث</button></div></header>
    {error&&<p className="admin-alert" role="alert">{error}</p>}{notice&&<p className="admin-alert" role="status">{notice}</p>}
    <div className="admin-stats"><div><span>العملاء المسجلون</span><strong>{matches.length}</strong></div><div><span>تأكيد الحجز</span><strong>{matches.filter(l=>l.status==="confirmed").length}</strong></div><div><span>خدمات مدفوعة مكتملة</span><strong>{settled.length}</strong></div><div><span>قيمة الخدمات المكتملة</span><strong>{money(settled.reduce((sum,l)=>sum+Number(l.paid_amount),0))}</strong></div></div>
    <nav className="admin-tabs" aria-label="سجل المتابعة"><button type="button" className={view==="leads"?"active":""} onClick={()=>{setView("leads");setSource("all");}}>العملاء الفعليون</button><button type="button" className={view==="clicks"?"active":""} onClick={()=>{setView("clicks");setSource("all");}}>نقرات التواصل ({clicks.length})</button></nav>
    <section className="admin-card">
      <div className="admin-section-head"><h2>{view==="leads"?"سجل العملاء":"سجل نقرات الموقع"}</h2>{view==="leads"&&<button className="primary-button" type="button" onClick={()=>setAdding(!adding)}>{adding?"إغلاق النموذج":"＋ إضافة عميل"}</button>}</div>
      {view==="leads"&&adding&&<form className="admin-edit" onSubmit={add}>
        <label>اسم العميل<input name="name" required maxLength={120}/></label>
        <label>رقم الجوال<input name="phone" type="tel" dir="ltr" required maxLength={25}/></label>
        <label>مصدر التواصل<select name="source"><option value="whatsapp">واتساب</option><option value="phone">اتصال</option><option value="other">أخرى</option></select></label>
        <label>تاريخ وساعة التواصل (الرياض)<input name="received_at" type="datetime-local" required defaultValue={localNow()} max={localNow()}/></label>
        <label>الخدمة<input name="service" maxLength={120} placeholder="اختياري"/></label>
        <label className="admin-wide">ملاحظات<textarea name="note" maxLength={1000} rows={2}/></label>
        <button className="primary-button" type="submit" disabled={busy}>حفظ العميل</button>
      </form>}
      <div className="admin-filters" style={{flexWrap:"wrap"}}>
        {view==="leads"&&<input aria-label="البحث" placeholder="الاسم أو الجوال أو الخدمة" value={search} onChange={e=>setSearch(e.target.value)}/>}
        <label>المصدر<select value={source} onChange={e=>setSource(e.target.value)}><option value="all">الكل</option>{Object.entries(sources).filter(([k])=>view==="leads"||k==="phone"||k==="whatsapp").map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
        {view==="leads"&&<label>الحالة<select value={status} onChange={e=>setStatus(e.target.value)}><option value="all">الكل</option>{states.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>}
        <label>تاريخ التواصل<input type="date" value={filterDate} onChange={e=>setFilterDate(e.target.value)}/></label>
        {filterDate&&<button className="secondary-button" onClick={()=>setFilterDate("")}>كل التواريخ</button>}
      </div>
      {loading&&<p>جاري التحميل…</p>}
      {view==="clicks"?<>
        <p>تسجيل لحظة الضغط على زر واتساب أو الاتصال من الموقع. النقرة لا تثبت وصول رسالة أو إجراء مكالمة، ولا تحدد رقم العميل. أضيفي العميل يدويًا بعد وصول تواصله الفعلي.</p>
        <p>النقرات المطابقة: <strong>{visibleClicks.length}</strong></p>
        {!visibleClicks.length&&!loading&&<p>لا توجد نقرات مسجلة في الفترة.</p>}
        {visibleClicks.map(c=><article className="admin-entry" key={c.id}><div className="admin-section-head"><div><h3>{sources[c.channel]}</h3><small>{stamp(c.created_at)}</small></div><span className="admin-pill">نقرة من الموقع</span></div></article>)}
      </>:<>
        <div className="admin-entry"><h3>تجهيز التحويلات إلى Google</h3><p>الجاهزة للتصدير اليدوي: {eligible.length}. يتم تضمين الحجوزات المدفوعة المرتبطة بمعرّف GCLID وبموافقة العميل فقط. الملف لا يرسل شيئًا تلقائيًا؛ يلزم إعداد إجراء التحويل وربطه في Google Ads أولًا.</p><button className="secondary-button" disabled={!eligible.length} onClick={()=>download(eligible)}>تصدير ملف التحويلات (CSV)</button></div>
        {!matches.length&&!loading&&<p>لا يوجد عملاء مطابقون.</p>}
        {matches.map(l=><article key={l.id} className="admin-entry">
          <div className="admin-section-head"><div><h3>{l.name}</h3><small>وصل التواصل: <strong>{stamp(received(l))}</strong> · {sources[l.lead_source]||"غير محدد"}</small></div><span className="admin-pill">{states.find(([k])=>k===l.status)?.[1]||l.status}</span></div>
          <div className="admin-book-details"><div><span>الجوال</span><a href={"tel:"+l.phone} dir="ltr">{l.phone}</a></div><div><span>الخدمة</span><strong>{l.service}</strong></div><div><span>آخر متابعة</span><strong>{stamp(l.last_contact_at)}</strong></div><div><span>وقت تسجيل الدفع</span><strong>{stamp(l.paid_at)}</strong></div></div>
          {l.message&&<p className="admin-note">{l.message}</p>}
          <div className="admin-actions"><a className="secondary-button" href={"https://wa.me/"+wa(l.phone)} target="_blank" rel="noopener noreferrer">واتساب</a><a className="secondary-button" href={"tel:"+l.phone}>اتصال</a><button className="secondary-button" disabled={busy} onClick={()=>send({action:"contact",id:l.id})}>تسجيل متابعة الآن</button></div>
          <form className="admin-edit" key={l.id+":"+l.status+":"+l.price+":"+l.paid_amount+":"+l.admin_note} onSubmit={e=>save(e,l.id)}>
            <label>حالة العميل<select name="status" defaultValue={l.status}>{states.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
            <label>السعر المتفق عليه (ر.س)<input type="number" name="price" min="0" max="100000" step="0.01" defaultValue={l.price??""}/></label>
            <label>المبلغ المدفوع فعليًا (ر.س)<input type="number" name="paid_amount" min="0" max="100000" step="0.01" defaultValue={l.paid_amount??""}/></label>
            <label className="admin-wide">ملاحظات الإدارة<textarea name="note" maxLength={1000} defaultValue={l.admin_note||""} rows={2}/></label>
            <button className="primary-button" disabled={busy} type="submit">حفظ المتابعة</button>
          </form>
          <p className="admin-note">Google Ads: {ready(l)?"جاهز للتصدير – لم يؤكد الاستيراد بعد":l.ads_consent&&l.ad_click_id?"معرّف إعلاني محفوظ – بانتظار اكتمال الدفع أو طريقة استيراد مناسبة":"غير منسوب لإعلان مؤكد"}</p>
        </article>)}
      </>}
    </section>
    <p className="admin-footnote">تُعرض أحدث 500 حجز وأحدث 500 نقرة. نقرات Google داخل الإعلان مباشرة لا تصل إلى سجل نقرات الموقع، ويمكن إضافة العملاء الذين تواصلوا يدويًا.</p>
  </main>;
}
