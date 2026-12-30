import type { CSSProperties } from "react";
import { SERVICOS, type Servico } from "../../data/servicos";
import { fotosDoServico } from "../../lib/fotos";
import Rabisco from "../Rabisco/Rabisco";
import "./Services.css";

/** Sem foto própria no cartão, usa a capa da pasta do serviço. */
function cartaoDoServico({ slug, cartao }: Servico) {
  if (cartao.image) return cartao;
  const { capa } = fotosDoServico(slug);
  return capa ? { image: capa.src, alt: capa.alt } : cartao;
}

interface ServiceCardProps {
  label: string;
  href: string;
  atraso: number;
  image: string;
  alt: string;
}

function ServiceCard({ label, href, atraso, image, alt }: ServiceCardProps) {
  return (
    <a href={href} className="service-card" data-revelar style={{ "--atraso": `${atraso}ms` } as CSSProperties}>
      {image && (
        <img
          src={image}
          alt={alt}
          width={443}
          height={554}
          loading="lazy"
          decoding="async"
          className="service-card__image"
        />
      )}
      <div className="service-card__overlay" />
      <div className="service-card__content">
        <img
          src="/logo/monograma.svg"
          alt=""
          aria-hidden="true"
          className="service-card__monogram"
          width={58}
          height={59}
        />
        <span className="service-card__label">{label}</span>
      </div>
    </a>
  );
}

export default function Services() {
  return (
    <section className="services" id="servicos">
      <div className="services__container">
        <div className="services__heading" data-revelar>
          <span className="services__label">PORTFOLIO</span>
          <h2 className="services__title">Histórias que já eternizamos</h2>
          <Rabisco />
        </div>

        <div className="services__grid" id="portfolio">
          {SERVICOS.map((s, i) => (
            <ServiceCard key={s.slug} label={s.nome} href={`/${s.slug}/`} atraso={i * 120} {...cartaoDoServico(s)} />
          ))}
        </div>
      </div>
    </section>
  );
}
