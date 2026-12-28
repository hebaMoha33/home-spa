import ContactLink from "./ContactLink";
import Brand from "./Brand";

export const Footer = () => (
  <footer className="site-footer">
    <div className="footer-inner">
      <div><Brand footer /><p>مساج منزلي وفندقي للرجال في الرياض، 24 ساعة يوميًا.</p></div>
      <nav aria-label="روابط التذييل"><a href="/#services">الخدمات</a><a href="/#booking">نموذج الحجز</a><a href="/#coverage">مناطق الخدمة</a><a href="/#faq">الأسئلة الشائعة</a><a href="/blog">المدونة</a></nav>
      <div><ContactLink className="footer-book" label="احجز عبر واتساب">احجز عبر واتساب <span aria-hidden="true">←</span></ContactLink></div>
    </div>
    <div className="footer-bottom">جميع الحقوق محفوظة لدى هوم سبا للرجال.</div>
  </footer>
);
