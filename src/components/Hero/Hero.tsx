import { ArrowDown, WhatsappLogo } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { HOME } from "../../data/home";
import { SERVICOS } from "../../data/servicos";
import { linkWhatsApp } from "../../lib/whatsapp";
import Button from "../Button/Button";
import "./Hero.css";

const AUTOPLAY_INTERVAL_MS = 6000;

const SLIDES = [
  {
    src: "/imagens/heroSection/fotografia-newborn-bebe-ursinho-azul.webp",
    alt: "Recém-nascido dormindo abraçado a um ursinho azul, sessão newborn",
  },
  {
    src: "/imagens/heroSection/fotografia-aniversario-um-aninho-tema-safari.webp",
    alt: "Bebê de um ano sentado em cavalinho de madeira, com decoração safari e balões azuis",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { etiqueta, titulo, destaque, chamada, botao } = HOME.topo;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      <div className="hero__background">
        {SLIDES.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={1920}
            height={1277}
            fetchPriority={i === 0 ? "high" : "low"}
            decoding="async"
            className={`hero__background-image ${activeIndex === i ? "is-active" : ""}`}
          />
        ))}
      </div>

      <div className="hero__content">
        <div className="hero__texto">
          <h1 className="hero__titulos">
            <span className="hero__etiqueta entrada">{etiqueta}</span>
            <span className="hero__title entrada">
              {titulo} <em>{destaque}</em>
            </span>
          </h1>
          <p className="hero__tagline entrada">{chamada}</p>
          <div className="hero__acoes entrada">
            <Button
              label={botao}
              variant="light"
              size="large"
              href={linkWhatsApp()}
              icon={<WhatsappLogo size={20} weight="regular" aria-hidden="true" />}
            />
            <a href="#servicos" className="hero__ver">
              Ver os ensaios
              <ArrowDown size={20} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav className="hero__indice entrada" aria-label="Ensaios">
          {SERVICOS.map((s) => (
            <a key={s.slug} href={`/${s.slug}/`} className="hero__indice-link">
              <span className="hero__indice-nome">{s.nome}</span>
              <span className="hero__indice-convite">{s.convite}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
