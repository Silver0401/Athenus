import Link from "next/link";

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden />
          Athenus
        </Link>
        <nav className="nav-links">
          <Link href="/#catalogo">Catálogo</Link>
          <Link href="/#como-funciona">Cómo funciona</Link>
          <Link href="/kits">Kits y precios</Link>
          <Link href="/kits" className="btn btn-primary">
            Comprar
          </Link>
        </nav>
      </div>
    </header>
  );
}
