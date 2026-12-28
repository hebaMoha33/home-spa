import ContactLink from "./ContactLink";

export default function WhyUs() {
  return (
    <section id="about" className="about-section about-v4">
      <div className="site-section about-grid">
        <figure className="about-photo">
          <img src="https://images.pexels.com/photos/3872899/pexels-photo-3872899.jpeg?auto=compress&cs=tinysrgb&w=1100" alt="مناشف مرتبة وزجاجة من مستلزمات جلسة المساج" width="1100" height="730" loading="lazy" />
        </figure>
        <div className="about-copy">
          <h2>راحة المنزل،<br /> وخصوصية الجلسة.</h2>
          <p>هوم سبا خدمة مساج رجالي منزلية وفندقية، نغطي جميع أحياء الرياض على مدار الساعة. ينسق فريق خدمة العملاء معك نوع الجلسة والأخصائي المناسب.</p>
          <div className="about-points">
            <article><span aria-hidden="true">✓</span><div><h3>خدمة رجالية</h3><p>فريق المساج من الأخصائيين الفلبينيين الرجال فقط.</p></div></article>
            <article><span aria-hidden="true">✓</span><div><h3>تجهيزات كاملة</h3><p>يحضر الأخصائي مستلزمات الجلسة إلى منزلك أو فندقك.</p></div></article>
            <article><span aria-hidden="true">✓</span><div><h3>أخصائيون لأنواع المساج المختلفة</h3><p>يساعدك فريق خدمة العملاء في اختيار نوع الجلسة والتنسيق مع الأخصائي المناسب.</p></div></article>
            <article><span aria-hidden="true">✓</span><div><h3>خدمة عملاء وتنسيق الحجز</h3><p>استفسر عن السعر والموعد وتفاصيل الجلسة قبل تأكيد الحجز.</p></div></article>
          </div>
          <ContactLink className="secondary-button" label="احجز جلستك عبر واتساب">احجز عبر واتساب</ContactLink>
        </div>
      </div>
    </section>
  );
}
