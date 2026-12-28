export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";

const services = ["مساج سويدي","مساج تايلندي","مساج VIP فاخر","مساج أحجار ساخنة","مساج استرخائي","كاسات هواء"];
const durations = ["60 دقيقة","90 دقيقة","120 دقيقة"];

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const name = typeof data.name === "string" ? data.name.trim() : "";
    const phone = typeof data.phone === "string" ? data.phone.trim() : "";
    const service = data.service;
    const duration = data.duration;
    const message = typeof data.message === "string" ? data.message.trim() : "";
    if (!name || name.length > 120 || !/^[+0-9\s()-]{7,25}$/.test(phone) || !services.includes(service) || !durations.includes(duration) || message.length > 1000) {
      return NextResponse.json({success:false,message:"يرجى مراجعة بيانات الحجز وإدخال رقم جوال صحيح."},{status:400});
    }
    if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
      return NextResponse.json({success:false,message:"نموذج الحجز غير متاح الآن. يرجى التواصل عبر واتساب."},{status:503});
    }
    const telegramMessage = `📥 طلب حجز جديد\n\n👤 الاسم: ${name}\n📞 الجوال: ${phone}\n💆 نوع المساج: ${service}\n⏱️ مدة الجلسة: ${duration}\n📝 الملاحظات: ${message || "لا يوجد"}`;
    const result = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text:telegramMessage}),
      signal:AbortSignal.timeout(12000),
    });
    const response = await result.json();
    if (!result.ok || response.ok !== true) {
      console.error("Booking delivery failed", result.status);
      return NextResponse.json({success:false,message:"تعذر إرسال الطلب الآن. يرجى التواصل عبر واتساب."},{status:502});
    }
    return NextResponse.json({success:true,message:"تم إرسال الطلب بنجاح"});
  } catch {
    return NextResponse.json({success:false,message:"حدث خطأ أثناء إرسال الطلب. يرجى المحاولة أو التواصل عبر واتساب."},{status:500});
  }
}
