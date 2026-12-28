export default function HeroImage() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">خدمة منزلية وفندقية داخل الرياض</p>
          <h1 id="hero-title">مساج رجالي في الرياض،<br /> <span>في المكان الذي ترتاح فيه.</span></h1>
          <p className="hero-description">استمتع بجلسة مساج مخصصة للرجال مع أخصائي رجالي، في منزلك أو فندقك دون الحاجة إلى التنقل.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#booking">احجز جلستك الآن <span aria-hidden="true">←</span></a>
            <a className="secondary-button" href="#services">تصفح خدماتنا</a>
          </div>
          <ul className="hero-facts"><li>للرجال فقط</li><li>داخل الرياض</li><li>في المنزل أو الفندق</li></ul>
        </div>
        <figure className="hero-picture">
          <img src="/riyadh-skyline.jpg" alt="منظر فوتوغرافي لمدينة الرياض وأبراجها" width="1000" height="563" fetchPriority="high" />
          <figcaption>الرياض، السعودية · <a href="https://commons.wikimedia.org/wiki/File:Riyadh_Skyline.jpg" target="_blank" rel="noreferrer">B.alotaby</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> · عرض مقصوص</figcaption>
        </figure>
      </div>
    </section>
  );
}
