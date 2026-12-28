"use client";

import { useEffect, useState } from "react";

interface WindowWithGtag extends Window {
  gtag?: (...args: unknown[]) => void;
}

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    duration: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  useEffect(() => {
    const onSelectService = (event: Event) => {
      const value = (event as CustomEvent<string>).detail;
      if (typeof value === "string") setForm(prev => ({ ...prev, service: value }));
    };
    window.addEventListener("home-spa:select-service", onSelectService);
    return () => window.removeEventListener("home-spa:select-service", onSelectService);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setStatus("جاري إرسال الطلب...");

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
  const globalWindow = window as WindowWithGtag;

  if (globalWindow.gtag) {
    globalWindow.gtag("event", "conversion", {
      send_to: "AW-17841696051/100SCKyUjMQcELPayrtC",
      value: 1,
      currency: "SAR",
      event_callback: () => {
        window.location.href = "/thank-you";
      },
    });

    setTimeout(() => {
      window.location.href = "/thank-you";
    }, 1000);
  } else {
    window.location.href = "/thank-you";
  }

  setForm({
    name: "",
    phone: "",
    service: "",
    duration: "",
    message: "",
  });
} else {
        setStatus(data.message || "حدث خطأ أثناء الإرسال");
      }
    } catch {
      setStatus("حدث خطأ أثناء الإرسال");
    }
  };

  return (
    <section id="booking" className="booking-section">
      <div className="site-section booking-grid">
        <div className="booking-copy">
          <h2>احجز موعدك بسهولة</h2>
          <p>أرسل طلبك وسنتواصل معك لتأكيد الموعد والتفاصيل. تقديم الطلب لا يعني تأكيد الحجز فورًا.</p>
          <ol className="booking-steps"><li><strong>اختر الجلسة</strong><span>نوع المساج والمدة المناسبة.</span></li><li><strong>أرسل بياناتك</strong><span>الحي أو الفندق ورقم التواصل.</span></li><li><strong>أكد موعدك</strong><span>تواصل معنا لتأكيد السعر والوقت.</span></li></ol>
        </div>
        <div className="booking-card">
          <h3>بيانات الحجز</h3>
          <form className="booking-form" onSubmit={handleSubmit}>
            <label>الاسم الكامل<input name="name" value={form.name} onChange={handleChange} type="text" autoComplete="name" required /></label>
            <label>رقم الجوال<input name="phone" value={form.phone} onChange={handleChange} type="tel" autoComplete="tel" required dir="ltr" placeholder="05XXXXXXXX" /></label>
            <label>نوع المساج<select name="service" value={form.service} onChange={handleChange} required>
              <option value="">اختر الخدمة</option>
              <option value="مساج سويدي">مساج سويدي</option>
              <option value="مساج تايلندي">مساج تايلندي</option>
              <option value="مساج VIP فاخر">مساج VIP فاخر</option>
              <option value="مساج أحجار ساخنة">مساج أحجار ساخنة</option>
              <option value="مساج استرخائي">مساج استرخائي</option>
              <option value="كاسات هواء">كاسات هواء</option>
            </select></label>
            <label>مدة الجلسة<select name="duration" value={form.duration} onChange={handleChange} required>
              <option value="">اختر المدة</option><option value="60 دقيقة">60 دقيقة</option><option value="90 دقيقة">90 دقيقة</option><option value="120 دقيقة">120 دقيقة</option>
            </select></label>
            <label className="full-field">الحي أو الفندق وأي ملاحظات<textarea name="message" value={form.message} onChange={handleChange} rows={3} placeholder="اكتب تفاصيل موقع الجلسة" /></label>
            <button type="submit" className="primary-button full-field" disabled={status === "جاري إرسال الطلب..."}>إرسال طلب الحجز</button>
          </form>
          {status && <p className="booking-status" role="status">{status}</p>}
        </div>
      </div>
    </section>
  );
}
