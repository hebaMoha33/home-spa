"use client";
const items = [
  {
    "title": "مساج سويدي",
    "value": "مساج سويدي",
    "image": 5473182,
    "alt": "أخصائي يطبق مساجًا على كتفي عميل رجل",
    "description": "حركات انسيابية وضغط خفيف إلى متوسط باليدين، تناسب من يرغب في الاسترخاء العام بعد العمل أو الإجهاد اليومي.",
    "detail": "ضغط قابل للتعديل حسب تفضيلك"
  },
  {
    "title": "مساج تايلندي",
    "value": "مساج تايلندي",
    "image": 5473177,
    "alt": "أخصائي رجل يعمل على ساقي عميل رجل",
    "description": "جلسة تجمع بين الضغط اليدوي وتمددات الجسم المدروسة، مناسبة لمن يفضل جلسة أكثر نشاطًا وحركة من المساج الهادئ.",
    "detail": "ضغط وتمددات حسب الراحة"
  },
  {
    "title": "مساج الأحجار الساخنة",
    "value": "مساج أحجار ساخنة",
    "image": 6560292,
    "alt": "أحجار بازلت وأدوات جلسة المساج",
    "description": "تُستخدم الأحجار الدافئة ضمن جلسة المساج لتجربة تجمع بين الدفء والحركات الهادئة. تُراعى درجة الحرارة ومدى ارتياحك.",
    "detail": "جلسة بدفء لطيف"
  },
  {
    "title": "مساج VIP فاخر",
    "value": "مساج VIP فاخر",
    "image": 35884499,
    "alt": "طاولة مساج ومناشف وتجهيزات جلسة",
    "description": "جلسة مساج تُنسَّق حسب تفضيلاتك وأجواء المكان، لمن يرغب في تجربة أكثر خصوصية في المنزل أو الفندق. استفسر عن تفاصيل الباقة عند الحجز.",
    "detail": "تنسيق مسبق حسب الطلب"
  },
  {
    "title": "مساج استرخائي",
    "value": "مساج استرخائي",
    "image": 5473186,
    "alt": "مساج ظهر رجل بواسطة أخصائي رجالي",
    "description": "حركات متدرجة وهادئة تساعدك على أخذ استراحة من يومك. اختر مناطق الجسم ودرجة الضغط التي تشعرك بالراحة.",
    "detail": "حركات هادئة ومتدرجة"
  },
  {
    "title": "كاسات الهواء",
    "value": "كاسات هواء",
    "image": 11581415,
    "alt": "كاسات الشفط المستخدمة في جلسات كاسات الهواء",
    "description": "جلسة تعتمد على كاسات الشفط. تواصل معنا للتأكد من تفاصيلها ومدى ملاءمتها لك قبل الحجز، وأخبر الأخصائي عن أي ظروف صحية ذات صلة.",
    "detail": "الملاءمة تُراجع قبل الحجز"
  }
];
export default function Services() {
  const selectService = (value: string) => {
    window.dispatchEvent(new CustomEvent("home-spa:select-service", { detail: value }));
    document.getElementById("booking")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <section id="services" className="site-section services services-v4">
      <div className="section-heading split-heading">
        <div><h2>خدمات المساج للرجال</h2></div>
        <p>اختر نوع الجلسة حسب ما تحتاجه، وحدد المدة المناسبة لك عند الحجز.</p>
      </div>
      <div className="service-grid">
        {items.map((item) => (
          <article className="service-card" key={item.value}>
            <div className="service-image">
              <img src={`https://images.pexels.com/photos/${item.image}/pexels-photo-${item.image}.jpeg?auto=compress&cs=tinysrgb&w=720`} alt={item.alt} width="720" height="480" loading="lazy" />
            </div>
            <div className="service-card-copy">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="service-detail">{item.detail}</div>
              <button type="button" onClick={() => selectService(item.value)} className="service-book">احجز هذه الجلسة <span aria-hidden="true">←</span></button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
