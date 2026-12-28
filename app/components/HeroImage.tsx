import ContactLink from "./ContactLink";
import { WhatsAppIcon, PhoneIcon } from "./ContactIcons";

export default function HeroImage() {
  return (
    <section className="hero hero-v3" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-location"><span aria-hidden="true" className="location-dot" /> الرياض · خدمة منزلية وفندقية</p>
          <h1 id="hero-title">مساج رجالي في الرياض<br /> <span>يصلك أينما كنت.</span></h1>
          <p className="hero-description">جلسات مساج للرجال فقط مع أخصائيين فلبينيين رجال، في منزلك أو فندقك بجميع أحياء الرياض.</p>
          <div className="hero-actions">
            <ContactLink className="primary-button" label="احجز جلستك عبر واتساب"><WhatsAppIcon /> احجز عبر واتساب</ContactLink>
            <ContactLink channel="phone" className="hero-services-link" label="اتصل بنا مباشرة"><PhoneIcon /> اتصال مباشر</ContactLink>
          </div>
        </div>
        <figure className="hero-picture">
          <img src="https://images.pexels.com/photos/5888130/pexels-photo-5888130.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="صورة توضيحية لجلسة مساج لعميل رجل بواسطة أخصائي مساج رجالي" width="1600" height="1067" fetchPriority="high" />
        </figure>
      </div>
      <div className="hero-benefits">
        <div><span className="benefit-icon" aria-hidden="true">✓</span><strong>للرجال فقط</strong><small>أخصائيون رجال</small></div>
        <div><span className="benefit-icon" aria-hidden="true">⌂</span><strong>المنزل أو الفندق</strong><small>داخل مدينة الرياض</small></div>
        <div><span className="benefit-icon" aria-hidden="true">◷</span><strong>متاحون 24 ساعة</strong><small>طوال أيام الأسبوع</small></div>
      </div>
    </section>
  );
}
