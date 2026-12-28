import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "تم استلام الطلب | هوم سبا", robots: { index: false, follow: false } };

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F1E9] px-4">
      <div className="text-center max-w-lg">
        <h1 className="text-4xl font-bold text-[#454B3E] mb-4">
          تم استلام طلبك بنجاح
        </h1>

        <p className="text-gray-600 mb-8">
          سيتم التواصل معك خلال وقت قصير لتأكيد الحجز.
        </p>

        <Link
          href="/"
          className="primary-button"
        >
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}