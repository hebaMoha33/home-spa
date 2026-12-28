"use client";

import { useState } from "react";
import ContactLink from "./ContactLink";

export const questions = [
  { question: "هل الخدمة للرجال فقط؟", answer: "نعم. هوم سبا للرجال فقط، وجميع الأخصائيين رجال من الجنسية الفلبينية. لا نقدم جلسات للنساء ولا يوجد ضمن فريق المساج أخصائيات نساء." },
  { question: "هل تصلون إلى منزلي أو الفندق الذي أقيم فيه؟", answer: "نغطي جميع أحياء الرياض بخدمة المساج المنزلي والفندقي. أرسل اسم الحي أو الفندق لتنسيق الموعد، وراعِ تعليمات الفندق الخاصة بدخول الزوار." },
  { question: "هل تعملون على مدار الساعة؟", answer: "نعم، نقدم الخدمة على مدار 24 ساعة طوال أيام الأسبوع. تواصل معنا لمعرفة الأخصائي والمواعيد المتاحة لنوع المساج الذي تريده." },
  { question: "هل يوجد أخصائي لكل نوع مساج؟", answer: "يتوفر لدينا أخصائيون لأنواع المساج المختلفة. أخبر فريق خدمة العملاء بالنوع الذي تفضله ليتم التنسيق مع الأخصائي المناسب وفق التوفر." },
  { question: "كيف أتأكد من وقت وصول الأخصائي؟", answer: "تواصل معنا لتحديد الوقت المناسب وتأكيد الموعد قبل الزيارة. إذا تغير جدولك أو احتجت إلى متابعة موعد الوصول، يمكنك التواصل مباشرة عبر واتساب." },
  { question: "كيف أعرف السعر النهائي قبل الحجز؟", answer: "يختلف السعر حسب نوع الخدمة والمدة والطلب واليوم والموقع والوقت. أرسل تفاصيل طلبك عبر واتساب لمعرفة السعر الإجمالي قبل تأكيد الحجز." },
  { question: "هل أحتاج إلى تجهيز أدوات المساج في المنزل؟", answer: "لا، يحضر الأخصائي جميع التجهيزات والمواد اللازمة للجلسة، بما فيها سرير المساج والزيوت والمناشف. يكفي اختيار مساحة مناسبة في المنزل أو الفندق." },
  { question: "ماذا عن نظافة الأدوات والمناشف؟", answer: "يمكنك الاستفسار قبل الحجز عن طريقة تنظيف أدوات الجلسة وتجهيز المناشف والمفارش، وأي تفضيلات خاصة لديك." },
  { question: "هل يمكنني اختيار شدة المساج؟", answer: "وضح للأخصائي مسبقًا تفضيلك للضغط الخفيف أو المتوسط أو القوي، وأخبره مباشرة أثناء الجلسة إذا شعرت بعدم الارتياح." },
  { question: "كم تستغرق الجلسة؟", answer: "يمكنك اختيار 60 أو 90 أو 120 دقيقة في نموذج الحجز. أكد مدة الجلسة عند الاتفاق على الموعد." },
  { question: "هل يمكن تعديل الموعد أو إلغاؤه؟", answer: "تواصل معنا عبر واتساب إذا احتجت إلى تعديل الموعد أو إلغائه، واستفسر عن الشروط المطبقة قبل تأكيد حجزك." },
];

const categories = ["الخدمة والتغطية", "الحجز والسعر", "تجهيزات الجلسة"] as const;
const categoryIndex = [0,0,0,0,1,1,2,2,2,1,1];

export default function FAQ() {
  const [active, setActive] = useState(0);
  return (
    <section className="site-section faq faq-v4" id="faq">
      <div className="section-heading">
        <h2>الأسئلة الشائعة</h2><p>كل ما تحتاج معرفته قبل حجز جلسة مساج رجالي في الرياض.</p>
        <ContactLink className="secondary-button faq-contact" message="السلام عليكم، لدي استفسار عن خدمة المساج الرجالي في الرياض.">لدي استفسار آخر <span aria-hidden="true">←</span></ContactLink>
      </div>
      <div className="faq-content">
        <div className="faq-filters" aria-label="تصنيف الأسئلة">{categories.map((category, index) => <button key={category} type="button" aria-pressed={active === index} onClick={()=>setActive(index)}>{category}</button>)}</div>
      <div className="faq-list">
        {questions.map(({question, answer}, index) => (
          <details key={question} className={categoryIndex[index] === active ? "faq-selected" : "faq-unselected"}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </div>
      </div>
    </section>
  );
}
