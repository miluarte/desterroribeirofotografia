import { WhatsappLogo } from "@phosphor-icons/react";
import type { CSSProperties } from "react";
import About from "../components/About/About";
import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar";
import Button from "../components/Button/Button";
import CTA from "../components/CTA/CTA";
import Footer from "../components/Footer/Footer";
import Foto from "../components/Foto/Foto";
import Header from "../components/Header/Header";
import Rabisco from "../components/Rabisco/Rabisco";
import TestimonialCard from "../components/TestimonialCard/TestimonialCard";
import WhatsAppButton from "../components/WhatsAppButton/WhatsAppButton";
import { SERVICOS, type Servico } from "../data/servicos";
import { fotosDoServico } from "../lib/fotos";
import { useRevelar } from "../lib/useRevelar";
import { linkWhatsApp } from "../lib/whatsapp";
import "./ServicoPage.css";

/** Lugares mostrados na galeria no npm run dev enquanto faltam fotos. */
const MINIMO_GALERIA_DEV = 6;

const atraso = (ms: number) => ({ "--atraso": `${ms}ms` }) as CSSProperties;

const iconeWhatsApp = <WhatsappLogo size={20} weight="regular" aria-hidden="true" />;

export default function ServicoPage({ servico }: { servico: Servico }) {
  useRevelar();

  const { slug } = servico;
  const fotos = fotosDoServico(slug);
  const link = linkWhatsApp(servico.mensagem);
  const outros = SERVICOS.filter((s) => s.slug !== slug);
  const emDev = import.meta.env.DEV;

  const lugaresVazios = emDev ? Math.max(0, MINIMO_GALERIA_DEV - fotos.galeria.length) : 0;
  const mostrarGaleria = fotos.galeria.length + lugaresVazios > 0;
  const mostrarFotoHistoria = Boolean(fotos.historia) || emDev;

  return (
    <>
      <AnnouncementBar />
      <Header linkAgendar={link} />

      <main>
        <section className="sv-hero">
          <div className="sv-hero__fundo">
            {fotos.capa && (
              <img src={fotos.capa.src} alt={fotos.capa.alt} fetchPriority="high" className="sv-hero__img aproximar" />
            )}
          </div>
          <div className="sv-hero__conteudo">
            <h1 className="sv-hero__titulos">
              <span className="sv-hero__etiqueta entrada">{servico.etiqueta}</span>
              <span className="sv-hero__titulo entrada" style={atraso(120)}>{servico.titulo}</span>
            </h1>
            <p className="sv-hero__chamada entrada" style={atraso(280)}>{servico.chamada}</p>
            <div className="entrada" style={atraso(440)}>
              <Button label={servico.botao} variant="light" size="large" href={link} icon={iconeWhatsApp} />
            </div>
          </div>
        </section>

        <section className="sv-secao">
          <div className={`sv-historia${mostrarFotoHistoria ? "" : " sv-historia--sem-foto"}`}>
            <div className="sv-historia__texto">
              <div className="sv-cabeca" data-revelar>
                <h2 className="sv-titulo">{servico.historia.titulo}</h2>
                <Rabisco />
              </div>
              {servico.historia.paragrafos.map((p, i) => (
                <p key={p} className="sv-paragrafo" data-revelar style={atraso(i * 120)}>{p}</p>
              ))}
              <div data-revelar>
                <Button label={servico.botao} href={link} icon={iconeWhatsApp} size="large" />
              </div>
            </div>
            {mostrarFotoHistoria && (
              <Foto
                foto={fotos.historia}
                sugestao={`src/fotos/${slug}/historia-descricao-da-foto.webp`}
                className="sv-historia__foto"
              />
            )}
          </div>
        </section>

        {mostrarGaleria && (
          <section className="sv-secao sv-secao--azul" id="fotos">
            <div className="sv-cabeca sv-cabeca--centro" data-revelar>
              <h2 className="sv-titulo">{servico.galeria}</h2>
              <Rabisco />
            </div>
            <div className="sv-galeria">
              {fotos.galeria.map((foto, i) => (
                <Foto key={foto.src} foto={foto} sugestao="" atraso={(i % 3) * 120} />
              ))}
              {Array.from({ length: lugaresVazios }, (_, i) => (
                <Foto
                  key={i}
                  sugestao={`src/fotos/${slug}/${String(fotos.galeria.length + i + 1).padStart(2, "0")}-descricao-da-foto.webp`}
                  className="sv-galeria__vazia"
                  atraso={(i % 3) * 120}
                />
              ))}
            </div>
          </section>
        )}

        <section className="sv-secao" id="pacotes">
          <div className="sv-cabeca sv-cabeca--centro" data-revelar>
            <h2 className="sv-titulo">{servico.pacotes.titulo}</h2>
            <Rabisco />
            <p className="sv-paragrafo">{servico.pacotes.texto}</p>
          </div>
          <div className="sv-pacotes">
            {servico.pacotes.lista.map((p, i) => (
              <article
                key={p.nome}
                className={`sv-pacote${p.destaque ? " sv-pacote--destaque" : ""}`}
                data-revelar
                style={atraso(i * 120)}
              >
                <h3 className="sv-pacote__nome">{p.nome}</h3>
                <ul className="sv-pacote__itens">
                  {p.itens.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p className="sv-pacote__preco">{p.preco ?? "Valor pelo WhatsApp"}</p>
                <Button
                  label="Quero este"
                  variant={p.destaque ? "light" : "outline"}
                  size="large"
                  icon={iconeWhatsApp}
                  href={linkWhatsApp(`Oi, Desterro! Gostei do pacote ${p.nome}, do ensaio ${servico.nome}. Pode me passar o valor e as datas?`)}
                />
              </article>
            ))}
          </div>
        </section>

        <section className="sv-secao sv-secao--clara" id="como-funciona">
          <div className="sv-cabeca sv-cabeca--centro" data-revelar>
            <h2 className="sv-titulo">{servico.passos.titulo}</h2>
            <Rabisco />
          </div>
          <ol className="sv-passos">
            {servico.passos.lista.map((p, i) => (
              <li key={p.titulo} className="sv-passo" data-revelar style={atraso(i * 160)}>
                <span className="sv-passo__numero" aria-hidden="true">{i + 1}</span>
                <h3 className="sv-passo__titulo">{p.titulo}</h3>
                <p className="sv-paragrafo">{p.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <About />

        {servico.depoimentos.length > 0 && (
          <section className="sv-secao" id="depoimentos">
            <div className="sv-cabeca sv-cabeca--centro" data-revelar>
              <h2 className="sv-titulo">Palavras de quem já viveu</h2>
              <Rabisco />
            </div>
            <div className="sv-depoimentos">
              {servico.depoimentos.map((d) => <TestimonialCard key={d.name} {...d} />)}
            </div>
          </section>
        )}

        <section className="sv-secao" id="duvidas">
          <div className="sv-duvidas">
            <div className="sv-cabeca" data-revelar>
              <h2 className="sv-titulo">Pode perguntar</h2>
              <Rabisco />
              <p className="sv-paragrafo">Ficou com outra dúvida? Me chama que eu respondo com calma.</p>
            </div>
            <div className="sv-duvidas__lista">
              {servico.duvidas.map((d, i) => (
                <details key={d.pergunta} className="sv-duvida" data-revelar style={atraso(i * 80)}>
                  <summary>{d.pergunta}</summary>
                  <p className="sv-paragrafo">{d.resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <CTA
          titulo={servico.final.titulo}
          texto={servico.final.texto}
          botao={servico.botao}
          link={link}
          imagem={fotos.capa?.src}
        />

        <nav className="sv-secao" aria-label="Outros ensaios">
          <div className="sv-cabeca sv-cabeca--centro" data-revelar>
            <h2 className="sv-titulo">A história continua</h2>
            <Rabisco />
          </div>
          <div className="sv-outros">
            {outros.map((s, i) => (
              <a key={s.slug} href={`/${s.slug}/`} className="sv-outro" data-revelar style={atraso(i * 120)}>
                <span className="sv-outro__nome">{s.nome}</span>
                <span>{s.convite}</span>
              </a>
            ))}
          </div>
        </nav>
      </main>

      <Footer />
      <WhatsAppButton href={link} />
    </>
  );
}
