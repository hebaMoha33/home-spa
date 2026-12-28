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
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="brand" aria-label="هوم سبا للرجال - الرئيسية">
          <img src="/aaa.png" alt="هوم سبا للرجال" width="78" height="64" />
        </a>
        <button type="button" className="menu-toggle" aria-label="القائمة" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav id="main-nav" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="القائمة الرئيسية">
          <a href="#home" onClick={() => setMenuOpen(false)}>الرئيسية</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>خدماتنا</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>عن هوم سبا</a>
          <a href="#coverage" onClick={() => setMenuOpen(false)}>مناطق الخدمة</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>الأسئلة الشائعة</a>
        </nav>
        <div className="header-actions">
          <a className="contact-link" href={`tel:${phoneNumber}`} onClick={(e) => { e.preventDefault(); trackConversion(`tel:${phoneNumber}`); }}>اتصل بنا</a>
          <a className="primary-button" href="#booking">احجز الآن</a>
        </div>
      </div>
    </header>
  );
}
