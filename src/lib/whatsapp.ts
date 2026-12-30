const NUMERO = "5586994799945";

/** Monta o link do WhatsApp já com a mensagem escrita. */
export function linkWhatsApp(mensagem = "Oi, Desterro! Vim pelo site e quero agendar um ensaio.") {
  return `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
