export default function MapSection() {
  return (
    <section id="coverage" className="site-section coverage-grid">
      <figure className="coverage-picture">
        <img src="/riyadh-diplomatic-quarter.jpg" alt="مشهد واقعي لمدينة الرياض من الحي الدبلوماسي" loading="lazy" width="1000" height="750" />
        <figcaption>الرياض · <a href="https://commons.wikimedia.org/wiki/File:Riyadh_skyline.jpg" target="_blank" rel="noreferrer">Thesadcactus</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> · عرض مقصوص</figcaption>
      </figure>
      <div>
        <p className="eyebrow">مناطق الخدمة</p>
        <h2>نصل إليك داخل الرياض</h2>
        <p>سواء كنت في منزلك أو فندقك، اذكر الحي أو اسم الفندق عند الحجز للتأكد من توفر الخدمة في موقعك.</p>
        <a className="secondary-button" href="#booking">استفسر عن التوفر</a>
      </div>
    </section>
  );
}
