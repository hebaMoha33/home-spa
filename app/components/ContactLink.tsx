"use client";

import type { ReactNode } from "react";

export const CONTACT_PHONE = "+966578369792";
const WHATSAPP_NUMBER = "966578369792";
const whatsappConversion = "AW-17841696051/dBGbCMiKztcdELPayrtC";
const phoneConversion = "AW-17841696051/MSxcCMuKztcdELPayrtC";

type Props = {
  channel?: "whatsapp" | "phone";
  service?: string;
  message?: string;
  className?: string;
  label?: string;
  children: ReactNode;
};

export default function ContactLink({ channel = "whatsapp", service, message, className, label, children }: Props) {
  const text = message || (service
    ? `السلام عليكم، أرغب في حجز جلسة ${service} للرجال في الرياض. أرجو إفادتي بالسعر والمواعيد المتاحة.`
    : "السلام عليكم، أرغب في حجز جلسة مساج رجالي في الرياض. ما المواعيد المتاحة؟");
  const isWhatsApp = channel === "whatsapp";
  const href = isWhatsApp
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    : `tel:${CONTACT_PHONE}`;

  const track = () => {
    const globalWindow = window as Window & { gtag?: (...args: unknown[]) => void };
    try {
      const payload=JSON.stringify({id:crypto.randomUUID(),channel});
      void fetch("/api/contact-click",{method:"POST",headers:{"Content-Type":"application/json"},body:payload,keepalive:true}).catch(()=>{});
    } catch {}
    globalWindow.gtag?.("event", "conversion", {
      send_to: isWhatsApp ? whatsappConversion : phoneConversion,
      transport_type: "beacon",
    });
  };

  // Normal anchor navigation preserves the browser's native call / WhatsApp behavior.
  // Tracking never delays a click or opens a second WhatsApp window.
  return (
    <a href={href} className={className} aria-label={label} title={label}
      target={isWhatsApp ? "_blank" : undefined}
      rel={isWhatsApp ? "noopener noreferrer" : undefined}
      onClick={track}>
      {children}
    </a>
  );
}
