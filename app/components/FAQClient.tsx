"use client";

import { useState } from "react";
import ContactLink from "./ContactLink";

import { categories, type Question } from "../lib/content-types";

export default function FAQClient({questions}: {questions:Question[]}) {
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
        {questions.map(({id,question, answer,category}) => (
          <details key={id} className={category === active ? "faq-selected" : "faq-unselected"}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </div>
      </div>
    </section>
  );
}
