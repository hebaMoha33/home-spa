export default function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={footer ? "brand-wordmark footer-brand" : "brand-wordmark"} href="#home" aria-label="هوم سبا للرجال - الرئيسية">
      <span className="brand-mark"><img src="/aaa.png" alt="" width="90" height="90" /></span>
      <span className="brand-type"><strong>هوم سبا</strong><small>للرجال</small></span>
    </a>
  );
}
