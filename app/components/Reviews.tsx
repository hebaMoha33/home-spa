export default function Reviews() {
  return (
    <section id="reviews" className="site-section feedback-section" aria-labelledby="feedback-title">
      <div className="feedback-card">
        <div><h2 id="feedback-title">رأيك يهمنا</h2><p>سبق لك تجربة هوم سبا؟ شاركنا رأيك في الموعد، تعامل الأخصائي وتجهيزات الجلسة. ملاحظاتك تساعدنا في تطوير الخدمة.</p></div>
        <a className="primary-button" href={"https://wa.me/966578369792?text="+encodeURIComponent("السلام عليكم، أرغب في مشاركة تقييمي لتجربة المساج مع هوم سبا.")} target="_blank" rel="noopener noreferrer">شارك تجربتك عبر واتساب <span aria-hidden="true">←</span></a>
      </div>
    </section>
  );
}
