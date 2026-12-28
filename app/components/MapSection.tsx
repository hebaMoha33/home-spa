import ContactLink from "./ContactLink";

export default function MapSection() {
  return (
    <section id="coverage" className="site-section coverage-wide">
      <div className="coverage-heading">
        <h2>نصل إليك في الرياض</h2>
        <p>استمتع بجلسة مساج رجالي في منزلك أو فندقك. نغطي جميع أحياء الرياض على مدار الساعة.</p>
      </div>
      <div className="coverage-stage">
        <div className="coverage-map">
          <iframe title="خريطة مدينة الرياض - نطاق الخدمة" src="https://www.google.com/maps?q=Riyadh%2C%20Saudi%20Arabia&z=11&output=embed" loading="lazy" style={{display:"block",position:"absolute",inset:0,width:"100%",height:"100%",border:0}} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </div>
      </div>
      <div className="coverage-panel">
        <div className="coverage-detail">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
          <div><span>نطاق الخدمة</span><strong>جميع أحياء الرياض</strong></div>
        </div>
        <div className="coverage-detail">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m3 10 9-7 9 7v10H3V10Z"/><path d="M9 20v-7h6v7"/></svg>
          <div><span>نوع الخدمة</span><strong>منزلي وفندقي</strong></div>
        </div>
        <div className="coverage-detail">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><div><span>أوقات العمل</span><strong>24 ساعة يوميًا</strong></div>
        </div>
        <ContactLink className="primary-button" message="السلام عليكم، أود الاستفسار عن توفر خدمة المساج الرجالي في الحي أو الفندق الذي أقيم فيه بالرياض." label="استفسر عبر واتساب عن التوفر">استفسر عن التوفر <span aria-hidden="true">←</span></ContactLink>
      </div>
      <p className="coverage-note">الخريطة للتعريف بنطاق الخدمة فقط؛ لا يوجد مقر لاستقبال العملاء.</p>
    </section>
  );
}
