import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden />
          Athenus
        </Link>
        <p>Componentes electrónicos y kits de desarrollo · México</p>
        <Link href="/kits">Ver kits y precios</Link>
      </div>
    </footer>
  );
}
