import type { Metadata } from "next";
import { KITS } from "@/data/kits";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  GENERAL_MESSAGE,
  WHATSAPP_DISPLAY,
  kitMessage,
  whatsappLink,
} from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contacto · Athenus",
  description:
    "Pide informes de los kits de Arduino de Athenus por WhatsApp. Atendemos pedidos en todo México.",
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-MX").format(price);

export default function ContactoPage() {
  return (
    <section className="section">
      <div className="wrap">
        <p className="tag">Contacto</p>
        <h2>Los pedidos se cierran por WhatsApp.</h2>
        <p>
          Todavía no hay carrito en el sitio: escribe y te confirmamos
          existencias, total y envío en el momento. Elige el kit y el mensaje se
          escribe solo.
        </p>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="card-icon" aria-hidden>
              <WhatsAppIcon size={20} />
            </div>
            <h3>WhatsApp</h3>
            <p>{WHATSAPP_DISPLAY}</p>
            <a
              className="btn btn-primary"
              href={whatsappLink(GENERAL_MESSAGE)}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              Escribir ahora
            </a>
          </div>

          <div className="contact-card">
            <div className="card-icon" aria-hidden>
              ⏱
            </div>
            <h3>Horario</h3>
            <p>
              Lunes a viernes de 9:00 a 19:00 y sábados de 10:00 a 14:00 (hora
              del centro de México). Fuera de horario contestamos al día
              siguiente hábil.
            </p>
          </div>

          <div className="contact-card">
            <div className="card-icon" aria-hidden>
              ▣
            </div>
            <h3>Envíos</h3>
            <p>
              Enviamos a todo México. Los kits se arman bajo pedido y salen en
              un máximo de 24 horas hábiles tras confirmar el pago.
            </p>
          </div>
        </div>

        <div className="contact-kits">
          <h3>Pide un kit directo</h3>
          <p>
            Cada botón abre WhatsApp con el kit ya escrito en el mensaje. Sólo
            das enviar.
          </p>
          <div className="contact-kit-row">
            {KITS.map((kit) => (
              <a
                className="contact-kit"
                key={kit.id}
                href={whatsappLink(kitMessage(kit.name))}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-kit-name">{kit.name}</span>
                <span className="contact-kit-price">
                  {kit.price !== undefined
                    ? `$${formatPrice(kit.price)} MXN`
                    : (kit.priceLabel ?? "A cotizar")}
                </span>
                <span className="contact-kit-cta">
                  <WhatsAppIcon size={16} />
                  Pedir por WhatsApp
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
