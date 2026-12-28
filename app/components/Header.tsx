"use client";

import { useState } from "react";

export default function Header() {
  const phoneNumber = "+966578369792"; 

  const trackConversion = (url: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof window !== "undefined" && (window as any).gtag) {
      const callback = () => {
        window.location.href = url;
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).gtag("event", "conversion", {
        send_to: "AW-17841696051/KeXLCJe6mcQcELPayrtC",
        value: 1.0,
        currency: "SAR",
        event_callback: callback,
      });

      setTimeout(callback, 500);
    } else {
      window.location.href = url;
    }
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: "#services", text: "خدمات المساج" },
    { href: "#about", text: "عن هوم سبا" },
    { href: "#coverage", text: "مناطق الخدمة" },
    { href: "#faq", text: "الأسئلة الشائعة" },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="brand" aria-label="هوم سبا للرجال - الرئيسية" onClick={() => setMenuOpen(false)}>
          <img src="/aaa.png" alt="هوم سبا للرجال" width="144" height="144" />
        </a>
        <nav className="main-nav" aria-label="القائمة الرئيسية">
          {links.map(link => <a key={link.href} href={link.href}>{link.text}</a>)}
        </nav>
        <div className="header-actions">
          <a className="contact-link" href={`tel:${phoneNumber}`} onClick={(e) => { e.preventDefault(); trackConversion(`tel:${phoneNumber}`); }}>
            <span>اتصل بنا</span><strong dir="ltr">0578369792</strong>
          </a>
          <a className="primary-button" href="#booking" onClick={() => setMenuOpen(false)}>احجز الآن <span aria-hidden="true">←</span></a>
          <button type="button" className="menu-toggle" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}><span></span><span></span></button>
        </div>
      </div>
      <nav id="mobile-nav" className={menuOpen ? "mobile-nav is-open" : "mobile-nav"} aria-label="قائمة الجوال">
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.text}<span aria-hidden="true">←</span></a>)}
        <a href={`tel:${phoneNumber}`} onClick={(e) => { e.preventDefault(); setMenuOpen(false); trackConversion(`tel:${phoneNumber}`); }}>اتصل بنا <span dir="ltr">0578369792</span></a>
      </nav>
    </header>
  );
}
