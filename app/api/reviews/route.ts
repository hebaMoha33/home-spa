export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import {db,dbConfigured,notifyTelegram} from "../../lib/db";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const name = typeof data.name === "string" ? data.name.trim() : "";
    const text = typeof data.text === "string" ? data.text.trim() : "";
    const rating = Number(data.rating);
    if (data.website || data.consent !== "yes" || !name || name.length > 60 || text.length < 10 || text.length > 700 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({success:false,message:"يرجى مراجعة بيانات التقييم والموافقة على إرساله."},{status:400});
    }
    const id=crypto.randomUUID();
    const notification=`📝 تقييم جديد — بانتظار المراجعة\nالمرجع: ${id}\nاسم العرض: ${name}\nالتقييم: ${rating}/5\nالتعليق: ${text}\nوافق العميل على النشر بعد المراجعة.`;
    if (dbConfigured) {
      await db("reviews","","POST",{id,name,text,rating,consent:true,status:"pending"});
      if (!await notifyTelegram(notification)) console.error("Review saved; Telegram notification failed");
    } else if (!await notifyTelegram(notification)) {
      return NextResponse.json({success:false,message:"تعذر إرسال التقييم. يرجى المحاولة لاحقًا."},{status:502});
    }
    return NextResponse.json({success:true,message:"شكرًا لك. وصل تقييمك للإدارة للمراجعة، ولن يُنشر قبل اعتماده."});
  } catch { return NextResponse.json({success:false,message:"تعذر إرسال التقييم. يرجى المحاولة لاحقًا."},{status:500}); }
}
