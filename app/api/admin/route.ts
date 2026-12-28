import {NextRequest,NextResponse} from "next/server";
import {isAdmin,sameOrigin} from "../../lib/admin-auth";
import {db} from "../../lib/db";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const states=["new","contacted","confirmed","completed","cancelled"];
const reviewStates=["pending","approved","rejected"];
const fail=(message:string,status=400)=>NextResponse.json({message},{status,headers:{"Cache-Control":"no-store"}});
const uuid=(value:unknown)=>typeof value==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
export async function GET() {
  if (!await isAdmin()) return fail("انتهت الجلسة أو لم تسجلي الدخول",401);
  try {
    const [bookings,faqs,reviews]=await Promise.all([
      db("bookings","select=*&order=created_at.desc&limit=200"),
      db("faqs","select=*&order=position.asc,id.asc&limit=300"),
      db("reviews","select=*&order=created_at.desc&limit=200")
    ]);
    return NextResponse.json({bookings,faqs,reviews},{headers:{"Cache-Control":"no-store"}});
  } catch{return fail("تعذر تحميل البيانات. تحققي من إعداد قاعدة البيانات.",503);}
}
export async function POST(req:NextRequest) {
  if (!sameOrigin(req)||!await isAdmin()) return fail("غير مصرح",403);
  try {
    const data=await req.json();
    if (data.type==="faq") {
      const question=typeof data.question==="string"?data.question.trim():"";
      const answer=typeof data.answer==="string"?data.answer.trim():"";
      const category=data.category,position=data.position;
      if (!question||question.length>180||!answer||answer.length>2000||!Number.isInteger(category)||category<0||category>2||!Number.isInteger(position)||position<0||position>10000||typeof data.visible!=="boolean") return fail("راجعي بيانات السؤال");
      const row={question,answer,category,position,visible:data.visible};
      if (data.id) {if(!uuid(data.id))return fail("معرف غير صحيح"); await db("faqs","id=eq."+data.id,"PATCH",row);}
      else await db("faqs","","POST",row);
    } else if (data.type==="booking") {
      if(!uuid(data.id)||!states.includes(data.status)||!(data.price===null||(typeof data.price==="number"&&Number.isFinite(data.price)&&data.price>=0&&data.price<=100000))||typeof data.admin_note!=="string"||data.admin_note.length>1000) return fail("راجعي بيانات الحجز");
      await db("bookings","id=eq."+data.id,"PATCH",{status:data.status,price:data.price,admin_note:data.admin_note});
    } else if (data.type==="review") {
      if(!uuid(data.id)||!reviewStates.includes(data.status))return fail("بيانات التقييم غير صحيحة");
      await db("reviews","id=eq."+data.id,"PATCH",{status:data.status});
    } else return fail("نوع الطلب غير صحيح");
    return NextResponse.json({success:true});
  } catch{return fail("تعذر حفظ التعديل",503);}
}
export async function DELETE(req:NextRequest) {
  if(!sameOrigin(req)||!await isAdmin())return fail("غير مصرح",403);
  try {const data=await req.json();if(data.type!=="faq"||!uuid(data.id))return fail("طلب غير صحيح");await db("faqs","id=eq."+data.id,"DELETE");return NextResponse.json({success:true});}catch{return fail("تعذر حذف السؤال",503);}
}
