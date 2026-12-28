"use client";
import { useState } from "react";
import ContactLink from "./ContactLink";
import { PhoneIcon } from "./ContactIcons";
import Brand from "./Brand";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: "/#services", text: "خدمات المساج" },
    { href: "/#about", text: "عن هوم سبا" },
    { href: "/#coverage", text: "مناطق الخدمة" },
    { href: "/#faq", text: "الأسئلة الشائعة" },
    { href: "/blog", text: "المدونة" },
    { href: "/#booking", text: "نموذج الحجز" },
  ];
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="main-nav" aria-label="القائمة الرئيسية">
          {links.map(link => <a key={link.href} href={link.href}>{link.text}</a>)}
        </nav>
        <div className="header-actions">
          <ContactLink className="contact-link icon-call" channel="phone" label="اتصل بنا"><PhoneIcon /></ContactLink>
          <ContactLink className="primary-button" label="احجز عبر واتساب">احجز الآن <span aria-hidden="true">←</span></ContactLink>
          <button type="button" className="menu-toggle" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}><span></span><span></span></button>
        </div>
      </div>
      <nav id="mobile-nav" className={menuOpen ? "mobile-nav is-open" : "mobile-nav"} aria-label="قائمة الجوال">
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.text}<span aria-hidden="true">←</span></a>)}
      </nav>
    </header>
  );
}
