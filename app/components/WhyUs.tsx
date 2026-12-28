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
          <p>في هوم سبا نقدم خدمات المساج للرجال داخل الرياض. يمكنك اختيار الجلسة المناسبة والتنسيق معنا في المكان والوقت المتاحين.</p>
          <div className="about-points">
            <article><span aria-hidden="true">✓</span><div><h3>خدمة رجالية</h3><p>الجلسات مخصصة للرجال ويقدمها أخصائيون رجال.</p></div></article>
            <article><span aria-hidden="true">✓</span><div><h3>المنزل أو الفندق</h3><p>نسق مكان الجلسة مع فريقنا داخل الرياض.</p></div></article>
            <article><span aria-hidden="true">✓</span><div><h3>وضوح قبل الحجز</h3><p>اتفق على المدة والسعر والموعد قبل التأكيد.</p></div></article>
          </div>
          <ContactLink className="secondary-button" label="احجز جلستك عبر واتساب">احجز عبر واتساب</ContactLink>
        </div>
      </div>
    </section>
  );
}
