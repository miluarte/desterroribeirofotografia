import { ArrowRight } from "@phosphor-icons/react";
import type { CSSProperties } from "react";
import { HOME } from "../../data/home";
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
  convite: string;
  href: string;
  atraso: number;
  image: string;
  alt: string;
}

function ServiceCard({ label, convite, href, atraso, image, alt }: ServiceCardProps) {
  return (
    <a href={href} className="service-card" data-revelar style={{ "--atraso": `${atraso}ms` } as CSSProperties}>
      {image ? (
        <img
          src={image}
          alt={alt}
          width={443}
          height={554}
          loading="lazy"
          decoding="async"
          className="service-card__image"
        />
      ) : (
        <img src="/logo/monograma.svg" alt="" className="service-card__marca" />
      )}
      <div className="service-card__overlay" />
      <div className="service-card__content">
        <h3 className="service-card__label">{label}</h3>
        <p className="service-card__convite">{convite}</p>
        <span className="service-card__ver">
          Ver o ensaio
          <ArrowRight size={20} weight="regular" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}

export default function Services() {
  return (
    <section className="services" id="servicos">
      <div className="services__container">
        <div className="services__heading" data-revelar>
          <h2 className="services__title">{HOME.ensaios.titulo}</h2>
          <Rabisco />
          <p className="services__texto">{HOME.ensaios.texto}</p>
        </div>

        <div className="services__grid" id="portfolio">
          {SERVICOS.map((s, i) => (
            <ServiceCard key={s.slug} label={s.nome} convite={s.convite} href={`/${s.slug}/`} atraso={i * 120} {...cartaoDoServico(s)} />
          ))}
        </div>
      </div>
    </section>
  );
}
