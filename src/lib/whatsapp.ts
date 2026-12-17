export const WHATSAPP_PHONE = "5511933821957";

/** Checkout da área do cliente — destino dos botões de assinatura. */
export const CHECKOUT_URL = "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=iptvlista";

export function whatsappUrl(keyword: string = "IPTV Lista"): string {
  const message = `Olá, Gostaria de falar sobre o ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}


export const CHECKOUT_URL = "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=iptv-lista";
