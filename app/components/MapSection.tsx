import ContactLink from "./ContactLink";

export default function MapSection() {
  return (
    <section id="coverage" className="site-section coverage-grid coverage-v4">
      <div className="coverage-copy">
        <h2>نصل إليك في الرياض</h2>
        <p>خدمة مساج رجالية في المنزل أو الفندق داخل الرياض. أخبرنا بالحي الذي تقيم فيه أو اسم الفندق، وسنؤكد لك توفر الخدمة والموعد.</p>
        <div className="coverage-locations"><span>المنزل</span><span>الفندق</span><span>داخل الرياض</span></div>
        <ContactLink className="primary-button" message="السلام عليكم، أود الاستفسار عن توفر خدمة المساج الرجالي في الحي أو الفندق الذي أقيم فيه بالرياض." label="استفسر عبر واتساب عن التوفر">استفسر عن التوفر <span aria-hidden="true">←</span></ContactLink>
      </div>
      <div className="coverage-map">
        <iframe title="مدينة الرياض - نطاق الخدمة وليس موقع مقر" src="https://www.google.com/maps?q=Riyadh%2C%20Saudi%20Arabia&output=embed" width="640" height="360" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        <p>نطاق الخدمة: الرياض. لا يوجد مقر استقبال للعملاء.</p>
      </div>
    </section>
  );
}
