import Link from "next/link";
import ChipLogo from "@/components/ChipLogo";
import { WHATSAPP_DISPLAY } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <Link href="/" className="brand">
          <ChipLogo size={26} />
          Athenus
        </Link>
        <p>Componentes electrónicos y kits de desarrollo · México</p>
        <Link href="/contacto">Contacto · {WHATSAPP_DISPLAY}</Link>
      </div>
    </footer>
  );
}
