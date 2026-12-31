import {NextRequest,NextResponse} from "next/server";
import {isAdmin,sameOrigin} from "../../../lib/admin-auth";
import {db} from "../../../lib/db";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const states=["new","contacted","confirmed","completed","cancelled"];
const fail=(message:string,status=400)=>NextResponse.json({message},{status,headers:{"Cache-Control":"no-store"}});
const uuid=(v:unknown)=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
const validMoney=(v:unknown)=>v===null||(typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=100000);
const clean=(v:unknown,max:number)=>typeof v==="string"&&v.trim().length<=max?v.trim():null;
const date=(v:unknown)=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)&&Number.isFinite(Date.parse(v+":00+03:00"))?new Date(v+":00+03:00").toISOString():null;
type Row={id:string;paid_amount:number|null;paid_at:string|null;last_contact_at:string|null;status:string};
export async function GET(){
  if(!await isAdmin())return fail("انتهت جلسة الدخول",401);
  try{
    const [leads,clicks]=await Promise.all([
      db("bookings","select=*&order=created_at.desc&limit=500"),
      db("contact_clicks","select=id,created_at,channel&order=created_at.desc&limit=500")
    ]);
    return NextResponse.json({leads,clicks},{headers:{"Cache-Control":"no-store"}});
  }catch{return fail("تعذر تحميل سجل العملاء",503);}
}
export async function POST(req:NextRequest){
  if(!sameOrigin(req)||!await isAdmin())return fail("غير مصرح",403);
  try{
    const d=await req.json();
    if(d.action==="add"){
      const name=clean(d.name,120),phone=clean(d.phone,25),service=clean(d.service,120),note=clean(d.note,1000);
      const received=date(d.received_at);
      if(!name||!phone||!/^[+0-9\s()-]{7,25}$/.test(phone)||service===null||note===null||!received||Date.parse(received)>Date.now()+60000||!["whatsapp","phone","other"].includes(d.source))return fail("راجعي الاسم ورقم الجوال وموعد التواصل");
      await db("bookings","","POST",{name,phone,service:service||"غير محدد",duration:"غير محددة",message:"",admin_note:note,lead_source:d.source,received_at:received});
    }else if(d.action==="save"||d.action==="contact"){
      if(!uuid(d.id))return fail("معرف غير صحيح");
      const rows=await db<Row[]>("bookings","id=eq."+d.id+"&select=id,paid_amount,paid_at,last_contact_at,status");
      const old=rows[0];if(!old)return fail("العميل غير موجود",404);
      if(d.action==="contact"){
        await db("bookings","id=eq."+d.id,"PATCH",{last_contact_at:new Date().toISOString(),...(old.status==="new"?{status:"contacted"}:{})});
      }else{
        const note=clean(d.note,1000);
        if(!states.includes(d.status)||!validMoney(d.price)||!validMoney(d.paid_amount)||note===null)return fail("راجعي حالة العميل والمبالغ");
        if(d.paid_amount!==null&&d.paid_amount>0&&d.status!=="completed")return fail("سجلي الدفعة الفعلية بعد اكتمال الخدمة");
        const paid_at=d.status==="completed"&&d.paid_amount>0?(old.paid_at??new Date().toISOString()):null;
        const patch={status:d.status,price:d.price,paid_amount:d.paid_amount,paid_at,admin_note:note};
        await db("bookings","id=eq."+d.id,"PATCH",patch);
      }
    }else return fail("طلب غير صحيح");
    return NextResponse.json({success:true},{headers:{"Cache-Control":"no-store"}});
  }catch{return fail("تعذر حفظ العميل",503);}
}
