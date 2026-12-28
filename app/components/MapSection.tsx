export default function MapSection() {
  return (
    <section id="coverage" className="site-section coverage-grid coverage-v4">
      <div className="coverage-copy">
        <h2>نصل إليك في الرياض</h2>
        <p>خدمة مساج رجالية في المنزل أو الفندق داخل الرياض. أخبرنا بالحي الذي تقيم فيه أو اسم الفندق، وسنؤكد لك توفر الخدمة والموعد.</p>
        <div className="coverage-locations"><span>المنزل</span><span>الفندق</span><span>داخل الرياض</span></div>
        <a className="primary-button" href="#booking">استفسر عن التوفر <span aria-hidden="true">←</span></a>
      </div>
      <figure className="coverage-picture">
        <img src="https://images.pexels.com/photos/6628473/pexels-photo-6628473.jpeg?auto=compress&cs=tinysrgb&w=960" alt="طاولة مساج مجهزة في مساحة هادئة" loading="lazy" width="960" height="1440" />
      </figure>
    </section>
  );
}
