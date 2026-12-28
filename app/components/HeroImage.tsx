export default function HeroImage() {
  return (
    <section className="hero hero-v3" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-location"><span aria-hidden="true" className="location-dot" /> الرياض · خدمة منزلية وفندقية</p>
          <h1 id="hero-title">مساج رجالي<br /> يصلك <span>أينما كنت.</span></h1>
          <p className="hero-description">جلسات مساج للرجال فقط، في منزلك أو فندقك داخل الرياض، مع أخصائي رجالي.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#booking">احجز جلستك الآن <span aria-hidden="true">←</span></a>
            <a className="hero-services-link" href="#services">تعرّف على الخدمات</a>
          </div>
        </div>
        <figure className="hero-picture">
          <img src="https://images.pexels.com/photos/5888130/pexels-photo-5888130.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="صورة توضيحية لجلسة مساج لعميل رجل بواسطة أخصائي مساج رجالي" width="1600" height="1067" fetchPriority="high" />
          <figcaption>صورة توضيحية · <a href="https://www.pexels.com/photo/a-man-having-a-body-massage-5888130/" target="_blank" rel="noreferrer">Gustavo Fring / Pexels</a></figcaption>
        </figure>
      </div>
      <div className="hero-benefits">
        <div><span className="benefit-icon" aria-hidden="true">✓</span><strong>للرجال فقط</strong><small>أخصائيون رجال</small></div>
        <div><span className="benefit-icon" aria-hidden="true">⌂</span><strong>المنزل أو الفندق</strong><small>داخل مدينة الرياض</small></div>
        <div><span className="benefit-icon" aria-hidden="true">◷</span><strong>اختر مدة الجلسة</strong><small>60، 90 أو 120 دقيقة</small></div>
      </div>
    </section>
  );
}
