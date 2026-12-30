import { WhatsappLogo } from "@phosphor-icons/react";
import type { CSSProperties } from "react";
import { linkWhatsApp } from "../../lib/whatsapp";
import Button from "../Button/Button";
import "./CTA.css";

interface CTAProps {
  titulo?: string;
  texto?: string;
  botao?: string;
  link?: string;
  imagem?: string;
}

export default function CTA({
  titulo = "Vamos marcar o seu ensaio?",
  texto = "A barriga cheia de sonhos, os primeiros dias de vida, o primeiro aniversário. Me conta em que fase a sua família está e a gente escolhe a sua data.",
  botao = "Quero agendar meu ensaio",
  link = linkWhatsApp(),
  imagem = "/imagens/cta/fotografia-newborn-bebe-dormindo-cesto-flores.webp",
}: CTAProps) {
  return (
    <section className="cta" id="contato" style={{ "--cta-imagem": `url("${imagem}")` } as CSSProperties}>
      <div className="cta__container" data-revelar>
        <div className="cta__content">
          <h2 className="cta__title">{titulo}</h2>
          <p className="cta__text">{texto}</p>
        </div>

        <Button
          label={botao}
          variant="light"
          size="large"
          href={link}
          icon={<WhatsappLogo size={20} weight="regular" aria-hidden="true" />}
        />
      </div>
    </section>
  );
}
