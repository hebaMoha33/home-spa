"use client";
import { useState } from "react";
import type { Review } from "../lib/content-types";

export default function ReviewsClient({approvedReviews}:{approvedReviews:Review[]}) {
  const [show,setShow] = useState(false);
  const [status,setStatus] = useState("");
  const [sending,setSending] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());
    setSending(true);setStatus("");
    try {
      const response = await fetch("/api/reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
      const data = await response.json();
      setStatus(data.message || "تعذر إرسال التقييم.");
      if (response.ok && data.success) {form.reset();setShow(false);}
    } catch {setStatus("تعذر إرسال التقييم. يرجى المحاولة لاحقًا.");}
    finally {setSending(false);}
  }
  return (
    <section id="reviews" className="site-section feedback-section" aria-labelledby="feedback-title">
      <div className="feedback-card review-card">
        <div><h2 id="feedback-title">آراء العملاء</h2><p>سبق لك تجربة هوم سبا؟ شاركنا تقييمك الحقيقي. نراجع التعليقات قبل نشرها.</p></div>
        <button type="button" className="primary-button" aria-expanded={show} onClick={()=>setShow(value=>!value)}>{show ? "إغلاق النموذج" : "أضف تقييمك"} <span aria-hidden="true">{show ? "−" : "+"}</span></button>
      </div>
      {approvedReviews.length > 0 && <div className="review-grid">{approvedReviews.map(review=><article className="review-item" key={review.id}><p className="review-stars" aria-label={review.rating+" من 5"}>{"★".repeat(review.rating)}{"☆".repeat(5-review.rating)}</p><p>{review.text}</p><strong>{review.name}</strong></article>)}</div>}
      {show && <form className="review-form booking-form" onSubmit={submit}>
        <label>اسم العرض أو الأحرف الأولى<input name="name" type="text" maxLength={60} required placeholder="مثال: أ.م." /></label>
        <label>تقييم التجربة<select name="rating" required defaultValue=""><option value="" disabled>اختر التقييم</option>{[5,4,3,2,1].map(value=><option key={value} value={value}>{value} من 5</option>)}</select></label>
        <label className="full-field">تعليقك<textarea name="text" rows={4} minLength={10} maxLength={700} required placeholder="شارك تجربتك دون ذكر بياناتك الخاصة." /></label>
        <div className="review-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <label className="full-field review-consent"><input type="checkbox" name="consent" value="yes" required /> أوافق على إرسال تقييمي إلى الإدارة وحفظه للمراجعة، وعلى نشر اسم العرض والتعليق والتقييم بعد اعتماده.</label>
        <button type="submit" className="primary-button full-field" disabled={sending}>{sending ? "جاري الإرسال..." : "إرسال التقييم للمراجعة"}</button>
      </form>}
      {status && <p className="review-status" role="status">{status}</p>}
    </section>
  );
}
