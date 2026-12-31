"use client";
import {useState,useEffect,type FormEvent} from "react";
import AdminApp from "./AdminApp";
import {categories,type Question,type Review} from "../lib/content-types";

type Booking={id:string;created_at:string;name:string;phone:string;service:string;duration:string;message:string;status:string;price:number|null;admin_note:string};
type PendingReview=Review&{created_at:string;status:string};
type Data={bookings:Booking[];faqs:Question[];reviews:PendingReview[]};
const emptyData:Data={bookings:[],faqs:[],reviews:[]};
const bookingStatus=[["new","جديد"],["contacted","قيد التواصل"],["confirmed","مؤكد"],["completed","مكتمل"],["cancelled","ملغي"]];
const reviewStatus:Record<string,string>={pending:"بانتظار المراجعة",approved:"منشور",rejected:"مرفوض"};
const date=(value:string)=>new Intl.DateTimeFormat("ar-SA",{calendar:"gregory",dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Riyadh"}).format(new Date(value));
const blank:Question={id:"",question:"",answer:"",category:0,position:120,visible:true};
function wa(phone:string){const digits=phone.replace(/\D/g,"");return digits.startsWith("05")?"966"+digits.slice(1):digits.startsWith("00966")?digits.slice(2):digits;}

export default function AdminPanel({configured,authenticated}:{configured:boolean;authenticated:boolean}){
  const [data,setData]=useState<Data>(emptyData);
  const [tab,setTab]=useState<"bookings"|"faqs"|"reviews">("bookings");
  const [status,setStatus]=useState("");
  const [busy,setBusy]=useState(false);
  const [filter,setFilter]=useState("all");
  const [reviewFilter,setReviewFilter]=useState("all");
  const [editing,setEditing]=useState<Question>(blank);
  const [search,setSearch]=useState("");
  const [loaded,setLoaded]=useState(false);
  async function load(){
    try{const res=await fetch("/api/admin",{cache:"no-store"});const result=await res.json();if(!res.ok)throw Error(result.message||"تعذر التحميل");setData(result);setLoaded(true);}
    catch(e){setStatus(e instanceof Error?e.message:"تعذر التحميل");}
  }
  useEffect(()=>{if(authenticated)void load();},[authenticated]);
  async function signIn(e:FormEvent<HTMLFormElement>){
    e.preventDefault();const form=new FormData(e.currentTarget);setBusy(true);setStatus("");
    try{const res=await fetch("/api/admin/session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(form))});const result=await res.json();if(!res.ok)throw Error(result.message);window.location.reload();}
    catch(e){setStatus(e instanceof Error?e.message:"تعذر الدخول");}finally{setBusy(false);}
  }
  async function logout(){setBusy(true);try{await fetch("/api/admin/session",{method:"DELETE"});window.location.reload();}catch{setStatus("تعذر تسجيل الخروج");setBusy(false);}}
  async function save(body:unknown,method="POST"){
    setBusy(true);setStatus("");
    try{const res=await fetch("/api/admin",{method,headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const result=await res.json();if(!res.ok)throw Error(result.message||"تعذر الحفظ");await load();setStatus("تم حفظ التعديل");return true;}
    catch(e){setStatus(e instanceof Error?e.message:"تعذر الحفظ");return false;}finally{setBusy(false);}
  }
  async function saveFAQ(e:FormEvent<HTMLFormElement>){e.preventDefault();if(await save({type:"faq",...editing}))setEditing(blank);}
  async function saveBooking(e:FormEvent<HTMLFormElement>,id:string){
    e.preventDefault();const v=new FormData(e.currentTarget);await save({type:"booking",id,status:v.get("status"),price:v.get("price")===""?null:Number(v.get("price")),admin_note:v.get("admin_note")});
  }
  const bookings=data.bookings.filter(b=>(filter==="all"||b.status===filter)&&(!search||[b.name,b.phone,b.service].some(v=>v.toLowerCase().includes(search.toLowerCase()))));
  const reviews=data.reviews.filter(r=>reviewFilter==="all"||r.status===reviewFilter);
  if(!authenticated)return <main className="admin-shell admin-login"><section className="admin-card"><h1>إدارة هوم سبا</h1><p>تسجيل دخول المسؤول</p>{!configured?<p className="admin-alert">لم تكتمل تهيئة قاعدة البيانات وحساب الإدارة. اتبعي خطوات الربط في دليل الإعداد.</p>:<form className="admin-form" onSubmit={signIn}><label>البريد الإلكتروني<input type="email" name="email" required autoComplete="username" dir="ltr"/></label><label>كلمة المرور<input type="password" name="password" required autoComplete="current-password"/></label><button className="primary-button" disabled={busy} type="submit">{busy?"جاري الدخول...":"تسجيل الدخول"}</button></form>}{status&&<p role="status">{status}</p>}<a href="/">العودة إلى الموقع</a><AdminApp authenticated={false}/></section></main>;
  return <main className="admin-shell">
    <header className="admin-header"><div><h1>إدارة هوم سبا</h1><p>الحجوزات والمحتوى وتقييمات العملاء</p></div><div><a href="/" target="_blank" rel="noopener noreferrer">الموقع</a><button type="button" className="secondary-button" onClick={logout} disabled={busy}>خروج</button></div></header>
    <AdminApp authenticated={true}/>
    <section className="admin-card" style={{marginBottom:16}}><div className="admin-section-head"><div><h2>متابعة العملاء والتحويلات</h2><p>وقت التواصل، حالة العميل، المدفوعات والإحالات</p></div><a className="primary-button" href="/admin/leads">فتح سجل العملاء</a></div></section>
    <div className="admin-stats"><div><span>حجوزات جديدة</span><strong>{data.bookings.filter(b=>b.status==="new").length}</strong></div><div><span>أسئلة منشورة</span><strong>{data.faqs.filter(q=>q.visible).length}</strong></div><div><span>تقييمات معلقة</span><strong>{data.reviews.filter(r=>r.status==="pending").length}</strong></div></div>
    <nav className="admin-tabs" aria-label="أقسام الإدارة">{([["bookings","الحجوزات"],["faqs","الأسئلة الشائعة"],["reviews","التقييمات"]] as const).map(([key,label])=><button key={key} type="button" className={tab===key?"active":""} aria-pressed={tab===key} onClick={()=>{setTab(key);setStatus("");}}>{label}</button>)}</nav>
    {status&&<p className="admin-alert" role="status">{status}</p>}
    {!loaded&&<p>جاري تحميل البيانات… <button type="button" onClick={load}>إعادة المحاولة</button></p>}
    {loaded&&tab==="bookings"&&<section className="admin-card">
      <div className="admin-section-head"><h2>الحجوزات</h2><button type="button" className="secondary-button" onClick={load}>تحديث</button></div>
      <div className="admin-filters"><input aria-label="بحث بالاسم أو الرقم أو الخدمة" placeholder="بحث بالاسم أو الرقم أو الخدمة" value={search} onChange={e=>setSearch(e.target.value)}/><select aria-label="حالة الحجز" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">جميع الحالات</option>{bookingStatus.map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></div>
      {bookings.length===0&&<p>لا توجد حجوزات مطابقة.</p>}
      {bookings.map(b=><article className="admin-entry" key={b.id}><div className="admin-section-head"><div><h3>{b.name}</h3><small>{date(b.created_at)}</small></div><span className="admin-pill">{bookingStatus.find(s=>s[0]===b.status)?.[1]}</span></div><div className="admin-book-details"><div><span>الجوال</span><a href={"tel:"+b.phone} dir="ltr">{b.phone}</a></div><div><span>الخدمة</span><strong>{b.service}</strong></div><div><span>المدة</span><strong>{b.duration}</strong></div></div><p className="admin-note">{b.message||"لا توجد ملاحظات من العميل"}</p><div className="admin-actions"><a className="secondary-button" href={"https://wa.me/"+wa(b.phone)} target="_blank" rel="noopener noreferrer">واتساب</a><a className="secondary-button" href={"tel:"+b.phone}>اتصال</a></div><form className="admin-edit" onSubmit={e=>saveBooking(e,b.id)}><label>الحالة<select name="status" defaultValue={b.status}>{bookingStatus.map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label><label>السعر المتفق عليه (ر.س)<input name="price" type="number" min="0" max="100000" step="0.01" defaultValue={b.price??""}/></label><label className="admin-wide">ملاحظات الإدارة<textarea name="admin_note" maxLength={1000} defaultValue={b.admin_note} rows={2}/></label><button type="submit" className="primary-button" disabled={busy}>حفظ الحجز</button></form></article>)}
    </section>}
    {loaded&&tab==="faqs"&&<section className="admin-card"><div className="admin-section-head"><h2>الأسئلة الشائعة</h2><button className="secondary-button" type="button" onClick={()=>setEditing({...blank,position:Math.max(0,...data.faqs.map(q=>q.position))+10})}>سؤال جديد +</button></div><form className="admin-edit admin-faq-form" onSubmit={saveFAQ}><h3 className="admin-wide">{editing.id?"تعديل السؤال":"إضافة سؤال"}</h3><label className="admin-wide">السؤال<input maxLength={180} required value={editing.question} onChange={e=>setEditing({...editing,question:e.target.value})}/></label><label className="admin-wide">الإجابة<textarea maxLength={2000} required rows={4} value={editing.answer} onChange={e=>setEditing({...editing,answer:e.target.value})}/></label><label>التصنيف<select value={editing.category} onChange={e=>setEditing({...editing,category:Number(e.target.value)})}>{categories.map((cat,i)=><option value={i} key={cat}>{cat}</option>)}</select></label><label>ترتيب العرض<input type="number" min="0" max="10000" required value={editing.position} onChange={e=>setEditing({...editing,position:Number(e.target.value)})}/></label><label className="admin-check"><input type="checkbox" checked={editing.visible} onChange={e=>setEditing({...editing,visible:e.target.checked})}/> ظاهر بالموقع</label><div className="admin-actions"><button type="submit" className="primary-button" disabled={busy}>حفظ السؤال</button>{editing.id&&<button type="button" className="secondary-button" onClick={()=>setEditing(blank)}>إلغاء</button>}</div></form>{data.faqs.map(q=><article className="admin-entry" key={q.id}><div className="admin-section-head"><div><h3>{q.question}</h3><small>{categories[q.category]} · {q.position}</small></div><span className="admin-pill">{q.visible?"ظاهر":"مخفي"}</span></div><p>{q.answer}</p><div className="admin-actions"><button type="button" className="secondary-button" onClick={()=>{setEditing(q);window.scrollTo({top:0,behavior:"smooth"});}}>تعديل</button><button type="button" disabled={busy} className="secondary-button" onClick={()=>save({type:"faq",...q,visible:!q.visible})}>{q.visible?"إخفاء":"إظهار"}</button><button className="admin-danger" type="button" disabled={busy} onClick={async()=>{if(window.confirm("حذف السؤال نهائيًا؟")){if(await save({type:"faq",id:q.id},"DELETE"))setEditing(blank);}}}>حذف</button></div></article>)}</section>}
    {loaded&&tab==="reviews"&&<section className="admin-card"><div className="admin-section-head"><h2>تقييمات العملاء</h2><select aria-label="حالة التقييم" value={reviewFilter} onChange={e=>setReviewFilter(e.target.value)}><option value="all">الكل</option>{Object.entries(reviewStatus).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></div>{reviews.length===0&&<p>لا توجد تقييمات مطابقة.</p>}{reviews.map(r=><article className="admin-entry" key={r.id}><div className="admin-section-head"><div><h3>{r.name}</h3><small>{date(r.created_at)} · {r.rating}/5</small></div><span className="admin-pill">{reviewStatus[r.status]}</span></div><p>{r.text}</p><div className="admin-actions">{r.status!=="approved"&&<button type="button" className="primary-button" disabled={busy} onClick={()=>save({type:"review",id:r.id,status:"approved"})}>اعتماد ونشر</button>}{r.status!=="rejected"&&<button type="button" className="secondary-button" disabled={busy} onClick={()=>save({type:"review",id:r.id,status:"rejected"})}>{r.status==="approved"?"إخفاء":"رفض"}</button>}</div></article>)}</section>}
    <p className="admin-footnote">تظهر آخر 200 حجز وتقييم، والأسئلة حتى 300 عنصر. بيانات الحجوزات والتقييمات السابقة في تيليجرام لا تستورد تلقائيًا.</p>
  </main>;
}
