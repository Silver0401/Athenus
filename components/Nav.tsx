import Link from "next/link";
import ChipLogo from "@/components/ChipLogo";

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="brand">
          <ChipLogo size={26} />
          Athenus
        </Link>
        <nav className="nav-links">
          <Link href="/#catalogo">Catálogo</Link>
          <Link href="/#como-funciona">Cómo funciona</Link>
          <Link href="/kits">Kits y precios</Link>
          <Link href="/contacto">Contacto</Link>
          <Link href="/kits" className="btn btn-primary">
            Comprar
          </Link>
        </nav>
      </div>
    </header>
  );
}
