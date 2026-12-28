import ContactLink from "./ContactLink";
import { PhoneIcon, WhatsAppIcon } from "./ContactIcons";

export default function FloatingButtons() {
  return (
    <div className="floating-contact-buttons">
      <ContactLink className="floating-whatsapp" label="تواصل معنا عبر واتساب"><WhatsAppIcon /></ContactLink>
      <ContactLink className="floating-phone" channel="phone" label="اتصل بنا"><PhoneIcon /></ContactLink>
    </div>
  );
}
