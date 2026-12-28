export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const name = typeof data.name === "string" ? data.name.trim() : "";
    const text = typeof data.text === "string" ? data.text.trim() : "";
    const rating = Number(data.rating);
    if (data.website || data.consent !== "yes" || !name || name.length > 60 || text.length < 10 || text.length > 700 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({success:false,message:"يرجى مراجعة بيانات التقييم والموافقة على إرساله."},{status:400});
    }
    if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
      return NextResponse.json({success:false,message:"استقبال التقييمات غير متاح الآن. يرجى المحاولة لاحقًا."},{status:503});
    }
    const id = crypto.randomUUID();
    const result = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text:`📝 تقييم جديد — بانتظار المراجعة\n\nالمرجع: ${id}\nاسم العرض: ${name}\nالتقييم: ${rating}/5\nالتعليق: ${text}\n\nوافق العميل على نشر اسم العرض والتقييم والتعليق بعد المراجعة. لا يظهر التعليق تلقائيًا على الموقع.`}),
      signal:AbortSignal.timeout(12000),
    });
    const response = await result.json();
    if (!result.ok || response.ok !== true) {
      console.error("Review delivery failed",result.status);
      return NextResponse.json({success:false,message:"تعذر إرسال التقييم. يرجى المحاولة لاحقًا."},{status:502});
    }
    return NextResponse.json({success:true,message:"شكرًا لك. وصل تقييمك للإدارة للمراجعة، ولن يُنشر قبل اعتماده."});
  } catch { return NextResponse.json({success:false,message:"تعذر إرسال التقييم. يرجى المحاولة لاحقًا."},{status:500}); }
}
