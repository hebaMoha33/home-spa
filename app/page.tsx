export const metadata = {
  title: "هوم سبا للرجال | مساج منزلي وفندقي في الرياض",
  description: "احجز جلسة مساج رجالي في منزلك أو فندقك داخل الرياض. اختر نوع الجلسة ومدتها وتواصل مع هوم سبا لتأكيد الحجز.",
  keywords: ["مساج منزلي الرياض", "مساج رجالي الرياض", "مساج فندقي", "هوم سبا الرياض", "966578369792"],
};

import Header from "./components/Header";
import HeroImage from "./components/HeroImage";
import BookingForm from "./components/BookingForm";
import Services from "./components/Services";
import MapSection from "./components/MapSection";
import FloatingButtons from "./components/FloatingButtons";
import { Footer } from "./components/Footer";
import WhyUs from "./components/WhyUs";

export default function Home() {
  return (
    <>
      <Header />
      <main id="home">
        <HeroImage />
        <Services />
        <WhyUs />
        <BookingForm />
        <MapSection />
        <section className="site-section faq faq-v4" id="faq">
          <div className="section-heading">
            <h2>الأسئلة الشائعة</h2><p>كل ما تحتاج معرفته قبل حجز الجلسة.</p>
          </div>
          <div className="faq-list">
            <details><summary>هل الخدمة للرجال فقط؟</summary><p>نعم، جميع الجلسات مخصصة للرجال ويقدمها أخصائيون رجال.</p></details>
            <details><summary>أين تقدمون الخدمة؟</summary><p>نقدم خدمة المساج المنزلي والفندقي داخل الرياض. اذكر الحي أو اسم الفندق عند الحجز للتأكد من التوفر.</p></details>
            <details><summary>ما مدة الجلسة؟</summary><p>يمكنك اختيار 60 أو 90 أو 120 دقيقة في نموذج الحجز.</p></details>
            <details><summary>كيف أعرف سعر الجلسة وأؤكد الموعد؟</summary><p>اختر الخدمة والمدة وأرسل طلبك، أو تواصل معنا لمعرفة السعر والتوفر قبل تأكيد الحجز.</p></details>
          </div>
        </section>
      </main>
      <FloatingButtons />
      <Footer />
    </>
  );
}
