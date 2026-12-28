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
          <a className="contact-link icon-call" aria-label="اتصل على 0578369792" title="اتصل بنا" href={`tel:${phoneNumber}`} onClick={(e) => { e.preventDefault(); trackConversion(`tel:${phoneNumber}`); }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1v3.5a1 1 0 01-1 1C10.38 21 3 13.62 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.21 2.2z" /></svg>
          </a>
          <a className="primary-button" href="#booking" onClick={() => setMenuOpen(false)}>احجز الآن <span aria-hidden="true">←</span></a>
          <button type="button" className="menu-toggle" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}><span></span><span></span></button>
        </div>
      </div>
      <nav id="mobile-nav" className={menuOpen ? "mobile-nav is-open" : "mobile-nav"} aria-label="قائمة الجوال">
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.text}<span aria-hidden="true">←</span></a>)}
      </nav>
    </header>
  );
}
