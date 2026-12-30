import { WhatsappLogo } from "@phosphor-icons/react";
import type { CSSProperties } from "react";
import { HOME } from "../../data/home";
import { linkWhatsApp } from "../../lib/whatsapp";
import Button from "../Button/Button";
import "./Frase.css";

const atraso = (ms: number) => ({ "--atraso": `${ms}ms` }) as CSSProperties;

/** Frase em tela cheia. As linhas aparecem uma depois da outra. */
export default function Frase() {
  const { linhas, texto, botao, mensagem, imagem } = HOME.frase;

  return (
    <section className="frase">
      <img src={imagem} alt="" width={1920} height={1278} loading="lazy" decoding="async" className="frase__foto" />
      <div className="frase__conteudo">
        <h2 className="frase__linhas">
          {linhas.map((linha, i) => (
            <span key={linha} className="frase__linha" data-revelar style={atraso(i * 600)}>{linha} </span>
          ))}
        </h2>
        <div className="frase__convite" data-revelar style={atraso(linhas.length * 600)}>
          <p className="frase__texto">{texto}</p>
          <Button
            label={botao}
            variant="light"
            size="large"
            href={linkWhatsApp(mensagem)}
            icon={<WhatsappLogo size={20} weight="regular" aria-hidden="true" />}
          />
        </div>
      </div>
    </section>
  );
}
