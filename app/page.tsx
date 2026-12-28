import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, isPreview } from "./site-config";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  robots: { index: !isPreview, follow: !isPreview },
  alternates: { canonical: SITE_URL + "/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL + "/",
    siteName: SITE_NAME,
    locale: "ar_SA",
    type: "website",
    images: [{ url: "/aaa.png", alt: SITE_NAME }],
  },
  twitter: { card: "summary", title: SITE_TITLE, description: SITE_DESCRIPTION, images: ["/aaa.png"] },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": SITE_URL + "/#organization",
  name: SITE_NAME,
  alternateName: "Home Spa for Men",
  url: SITE_URL + "/",
  logo: SITE_URL + "/aaa.png",
  telephone: "+966578369792",
  areaServed: { "@type": "City", name: "الرياض", containedInPlace: { "@type": "Country", name: "المملكة العربية السعودية" } },
  contactPoint: { "@type": "ContactPoint", telephone: "+966578369792", contactType: "reservations", availableLanguage: "ar" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "خدمات المساج المنزلي والفندقي للرجال في الرياض",
    itemListElement: ["مساج سويدي", "مساج تايلندي", "مساج أحجار ساخنة", "مساج VIP فاخر", "مساج استرخائي", "كاسات هواء"].map(name => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, areaServed: { "@type": "City", name: "الرياض" } },
    })),
  },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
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
            <details><summary>كيف أعرف سعر الجلسة وأؤكد الموعد؟</summary><p>اختر الخدمة وتواصل معنا عبر واتساب لمعرفة السعر والمواعيد، أو أرسل طلبك من نموذج الحجز.</p></details>
          </div>
        </section>
      </main>
      <FloatingButtons />
      <Footer />
    </>
  );
}
