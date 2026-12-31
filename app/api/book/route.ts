export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import {db,dbConfigured,notifyTelegram} from "../../lib/db";
import {notifyNewBooking} from "../../lib/web-push";
import {after} from "next/server";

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
    const telegramMessage = `📥 طلب حجز جديد\n\n👤 الاسم: ${name}\n📞 الجوال: ${phone}\n💆 نوع المساج: ${service}\n⏱️ مدة الجلسة: ${duration}\n📝 الملاحظات: ${message || "لا يوجد"}`;
    if (dbConfigured) {
      const click=data.adClick;
      const consent=data.adsConsent===true;
      const validClick=consent&&click&&["gclid","gbraid","wbraid"].includes(click.kind)&&typeof click.id==="string"&&/^[A-Za-z0-9_-]{1,300}$/.test(click.id);
      await db("bookings","","POST",{name,phone,service,duration,message,ads_consent:consent,...(validClick?{ad_click_kind:click.kind,ad_click_id:click.id}:{})});
      after(async()=>{ await Promise.allSettled([notifyNewBooking(),notifyTelegram(telegramMessage).then(ok=>{if(!ok)console.error("Booking saved; Telegram notification failed");})]); });
    } else if (!await notifyTelegram(telegramMessage)) {
      return NextResponse.json({success:false,message:"تعذر إرسال الطلب الآن. يرجى التواصل عبر واتساب."},{status:502});
    }
    return NextResponse.json({success:true,message:"تم إرسال الطلب بنجاح"});
  } catch {
    return NextResponse.json({success:false,message:"حدث خطأ أثناء إرسال الطلب. يرجى المحاولة أو التواصل عبر واتساب."},{status:500});
  }
}
