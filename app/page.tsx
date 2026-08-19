import Link from "next/link";
import HeroChip from "@/components/HeroChip";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { GENERAL_MESSAGE, whatsappLink } from "@/lib/contact";

/** Categorías del catálogo. Puramente informativas: la landing no vende, todos
 *  los CTA empujan a /kits, que es donde vive el precio. */
const CATEGORIAS = [
  {
    icon: "◱",
    title: "Placas y microcontroladores",
    body: "Compatibles con Arduino UNO, Nano y Mega, además de ESP32 y ESP8266 para proyectos conectados.",
  },
  {
    icon: "◎",
    title: "Sensores",
    body: "Temperatura, humedad, distancia, movimiento y luz. Probados uno por uno antes de salir del almacén.",
  },
  {
    icon: "⚙",
    title: "Actuadores y motores",
    body: "Servos, motores DC y paso a paso con sus drivers, para que el proyecto se mueva de verdad.",
  },
  {
    icon: "▤",
    title: "Pasivos y protoboard",
    body: "Resistencias, capacitores, jumpers y protoboards. Lo aburrido que siempre se acaba a media práctica.",
  },
  {
    icon: "⌁",
    title: "Herramienta",
    body: "Cautines, multímetros y pinzas de corte para armar fuera de la protoboard.",
  },
  {
    icon: "▣",
    title: "Piezas y estructura",
    body: "Chasis, acrílicos, herrajes y tornillería para montar el prototipo terminado.",
  },
] as const;

const PASOS = [
  {
    icon: "1",
    title: "Elige tu kit",
    body: "Tres niveles según qué tan lejos quieras llegar: lo mínimo, el proyecto completo o el taller entero.",
  },
  {
    icon: "2",
    title: "Te llega armado",
    body: "Componentes revisados, organizados por bolsa y con guía de prácticas impresa.",
  },
  {
    icon: "3",
    title: "Repones por pieza",
    body: "Cuando se te queme un componente lo repones suelto, sin volver a comprar el kit.",
  },
] as const;

export default function Landing() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="tag">Componentes electrónicos · México</p>
            <h1>
              Todo lo que tu <em>proyecto</em> necesita, en una sola caja.
            </h1>
            <p>
              Athenus vende componentes electrónicos y kits armados para
              estudiantes, makers y talleres. Placas compatibles con Arduino,
              sensores probados y las piezas que nadie tiene en existencia.
            </p>
            <div className="hero-actions">
              <Link href="/kits" className="btn btn-primary">
                Ver kits y precios
              </Link>
              <Link href="#catalogo" className="btn">
                Explorar el catálogo
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <strong>3 kits</strong>
                <span>De lo mínimo al taller completo</span>
              </div>
              <div>
                <strong>+400</strong>
                <span>Componentes en catálogo</span>
              </div>
              <div>
                <strong>24 h</strong>
                <span>Envío desde confirmación</span>
              </div>
              <div>
                <strong>6 meses</strong>
                <span>Garantía en kits mayores</span>
              </div>
            </div>
          </div>
          <HeroChip />
        </div>
      </section>

      <section className="section" id="catalogo">
        <div className="wrap">
          <p className="tag">Catálogo</p>
          <h2>Componentes sueltos o el kit completo.</h2>
          <p>
            Todo lo que armamos en los kits también se vende por pieza. Si sólo
            se te quemó un driver, no tienes por qué comprar la caja otra vez.
          </p>
          <div className="cards">
            {CATEGORIAS.map((cat) => (
              <article className="card" key={cat.title}>
                <div className="card-icon" aria-hidden>
                  {cat.icon}
                </div>
                <h3>{cat.title}</h3>
                <p>{cat.body}</p>
              </article>
            ))}
          </div>
          <div className="hero-actions">
            <Link href="/kits" className="btn btn-primary">
              Comprar un kit
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="como-funciona">
        <div className="wrap">
          <p className="tag">Cómo funciona</p>
          <h2>Tres pasos y a soldar.</h2>
          <div className="cards">
            {PASOS.map((paso) => (
              <article className="card" key={paso.title}>
                <div className="card-icon" aria-hidden>
                  {paso.icon}
                </div>
                <h3>{paso.title}</h3>
                <p>{paso.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="cta">
          <h2>¿Listo para armar el tuyo?</h2>
          <p>
            Los tres kits, lo que trae cada uno y el precio completo están en
            una sola página. Sin cargos escondidos.
          </p>
          <div className="hero-actions">
            <Link href="/kits" className="btn btn-primary">
              Ver kits y precios
            </Link>
            <a
              className="btn"
              href={whatsappLink(GENERAL_MESSAGE)}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              Pedir por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
