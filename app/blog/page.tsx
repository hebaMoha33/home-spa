import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, isPreview } from "../site-config";
import Header from "../components/Header";
import { Footer } from "../components/Footer";
import FloatingButtons from "../components/FloatingButtons";
import BlogPreview from "../components/BlogPreview";
import FAQ from "../components/FAQ";
import Reviews from "../components/Reviews";

export const metadata: Metadata = {
  title: "مدونة المساج الرجالي في الرياض | هوم سبا",
  description: "دليل المساج الرجالي المنزلي والفندقي بالرياض: أنواع المساج، اختيار الجلسة والاستعداد للحجز.",
  alternates: { canonical: SITE_URL + "/blog" },
  robots: { index: !isPreview, follow: !isPreview },
  openGraph: { title: "مدونة المساج الرجالي في الرياض | هوم سبا", description: "تعرف على أنواع المساج واستعد لجلسة في منزلك أو فندقك.", url: SITE_URL + "/blog", siteName: SITE_NAME, locale: "ar_SA", type: "website" },
};

export default function BlogPage() {
  return <><Header/><main><section className="blog-banner"><div className="site-section"><a href="/">الرئيسية</a><h1>مدونة هوم سبا</h1><p>معلومات تساعدك في اختيار جلسة المساج الرجالي والتخطيط لحجزك في الرياض.</p></div></section><BlogPreview full/><FAQ/><Reviews/></main><FloatingButtons/><Footer/></>;
}
