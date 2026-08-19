import type { Metadata } from "next";
import { KIT_COMPARISON, KITS } from "@/data/kits";
import { ROBOT_BUILDS } from "@/data/robots";
import RobotArt from "@/components/RobotArt";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { kitMessage, whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Kits y precios · Athenus",
  description:
    "Los tres kits de Athenus: Esencial, Avanzado y Taller. Contenido completo, comparativa y precios en MXN.",
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-MX").format(price);

export default function KitsPage() {
  return (
    <section className="section">
      <div className="wrap">
        <p className="tag">Kits</p>
        <h2>Tres cajas. Elige hasta dónde quieres llegar.</h2>
        <p>
          Cada kit incluye al anterior, así que subir de nivel nunca significa
          pagar dos veces por lo mismo. Precios en MXN con IVA incluido.
        </p>

        <div className="kits" aria-label="Kits de Athenus">
          {KITS.map((kit, index) => (
            <article
              className="kit"
              data-recommended={kit.recommended}
              key={kit.id}
            >
              {kit.recommended && (
                <span className="kit-ribbon">Más vendido</span>
              )}
              <p className="kit-index">
                0{index + 1} / {kit.tier}
              </p>
              <h3>{kit.name}</h3>
              {/* Si algún día un kit se cotiza en vez de venderse a lista,
                  `priceLabel` toma el lugar del importe y no se inventa cifra. */}
              {kit.price !== undefined ? (
                <p className="kit-amount">
                  <sup>$</sup>
                  {formatPrice(kit.price)}
                  <small>
                    MXN
                    <br />
                    IVA incluido
                  </small>
                </p>
              ) : (
                <p className="kit-amount">
                  {kit.priceLabel}
                  <small>
                    Según tu
                    <br />
                    volumen
                  </small>
                </p>
              )}
              <p>{kit.summary}</p>
              <div className="kit-rule" />
              <ul className="kit-list">
                {kit.contents.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="kit-notes">
                {kit.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              {/* Sin carrito todavía: el pedido se cierra por WhatsApp con el
                  kit ya escrito en el mensaje. `target="_blank"` para no perder
                  la página de precios al saltar a la app. */}
              <a
                href={whatsappLink(kitMessage(kit.name))}
                target="_blank"
                rel="noreferrer"
                className={kit.recommended ? "btn btn-primary" : "btn"}
              >
                <WhatsAppIcon />
                {kit.ctaLabel ?? "Comprar este kit"}
              </a>
            </article>
          ))}
        </div>

        <div className="robots">
          <div className="robots-head">
            <p className="tag">Kit Taller</p>
            <h3>Qué puedes armar con las piezas impresas</h3>
            <p>
              Las piezas del Kit Taller salen de modelos de impresión 3D libres.
              Cada armado usa los mismos componentes que ya trae la caja: no hay
              que comprar nada aparte.
            </p>
          </div>
          <div className="robot-cards">
            {ROBOT_BUILDS.map((robot) => (
              <article className="robot-card" key={robot.id}>
                <RobotArt art={robot.art} />
                <h4>{robot.name}</h4>
                <p>{robot.summary}</p>
                <div className="robot-uses">
                  {robot.uses.map((use) => (
                    <span key={use}>{use}</span>
                  ))}
                </div>
                <a
                  className="robot-ref"
                  href={robot.reference.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Modelo de referencia: {robot.reference.label} ↗
                </a>
              </article>
            ))}
          </div>
        </div>

        <div className="comparison">
          <div className="comparison-head">
            <p className="tag">Comparativa</p>
            <h3>Pieza por pieza</h3>
            <p>
              Lo que trae cada caja, en la misma tabla. Todo lo que aparece aquí
              también se vende suelto.
            </p>
          </div>
          <div className="comparison-scroll">
            <table>
              <thead>
                <tr>
                  <th>Contenido</th>
                  {KITS.map((kit) => (
                    <th key={kit.id}>{kit.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {KIT_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    {row.values.map((value, index) => (
                      <td
                        data-included={value !== "No incluido"}
                        key={`${row.feature}-${KITS[index].id}`}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="comparison-price">
                  <th scope="row">Precio con IVA</th>
                  {KITS.map((kit) => (
                    <td key={kit.id}>
                      {kit.price !== undefined
                        ? `$${formatPrice(kit.price)}`
                        : (kit.priceLabel ?? "A cotizar")}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="caption">
            Precios sujetos a existencias. Los kits se arman bajo pedido y se
            envían en un máximo de 24 horas hábiles tras confirmar el pago.
          </p>
        </div>
      </div>
    </section>
  );
}
