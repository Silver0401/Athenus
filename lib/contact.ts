/** Datos de contacto de Athenus. Un solo lugar: si cambia el número, cambia
 *  aquí y se arrastra a la nav, la página de contacto y los botones de compra. */
export const WHATSAPP_NUMBER = "527712212141";
export const WHATSAPP_DISPLAY = "+52 771 221 2141";

/**
 * Arma un enlace `wa.me` con mensaje precargado.
 *
 * `wa.me` es la forma "clásica": abre la app en móvil y WhatsApp Web en
 * escritorio, sin depender de `whatsapp://`, que en desktop no resuelve.
 * El número va sin `+`, sin espacios y con lada de país, como pide el formato.
 */
export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Mensaje que se precarga al comprar un kit. */
export function kitMessage(kitName: string) {
  return `Hola, me interesa el ${kitName} de Arduino. ¿Me pasas informes?`;
}

export const GENERAL_MESSAGE =
  "Hola, vengo del sitio de Athenus y quiero informes sobre los kits de Arduino.";
