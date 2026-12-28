const items = [
  { title: "مساج سويدي", description: "حركات هادئة ومتدرجة للاسترخاء بعد يوم طويل.", type: "جلسات الاسترخاء" },
  { title: "مساج تايلندي", description: "تقنيات ضغط وتمدد ضمن جلسة مخصصة للراحة.", type: "جلسات الحركة" },
  { title: "مساج الأحجار الساخنة", description: "أحجار دافئة ضمن تجربة مساج مريحة.", type: "جلسات الدفء" },
  { title: "مساج VIP فاخر", description: "تجربة مساج منزلية أو فندقية حسب تفضيلاتك.", type: "جلسات خاصة" },
  { title: "مساج استرخائي", description: "جلسة هادئة تناسب من يبحث عن وقت للراحة.", type: "جلسات الاسترخاء" },
  { title: "كاسات الهواء", description: "استفسر عن طبيعة الجلسة ومدى ملاءمتها لك قبل الحجز.", type: "جلسات إضافية" },
];

export default function Services() {
  return (
    <section id="services" className="site-section services">
      <div className="section-heading split-heading">
        <div><p className="eyebrow">خدماتنا</p><h2>اختر الجلسة المناسبة لك</h2></div>
        <p>جلسات مخصصة للرجال فقط، بمدد 60 أو 90 أو 120 دقيقة حسب اختيارك.</p>
      </div>
      <div className="service-grid">
        {items.map((item) => (
          <article className="service-card" key={item.title}>
            <p className="service-type">{item.type}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <a href="#booking" className="text-link">احجز أو استفسر <span aria-hidden="true">←</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}
