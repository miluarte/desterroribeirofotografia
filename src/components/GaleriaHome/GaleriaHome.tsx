import { HOME } from "../../data/home";
import { fotosDoServico } from "../../lib/fotos";
import Foto from "../Foto/Foto";
import Rabisco from "../Rabisco/Rabisco";
import "./GaleriaHome.css";

/** Lugares mostrados no npm run dev enquanto faltam fotos. */
const LUGARES_DEV = 6;

/** Lê as fotos de src/fotos/home. Sem fotos, some no site publicado. */
export default function GaleriaHome() {
  const fotos = fotosDoServico("home").galeria;
  const vazios = import.meta.env.DEV ? Math.max(0, LUGARES_DEV - fotos.length) : 0;
  if (fotos.length + vazios === 0) return null;

  return (
    <section className="galeria-home" id="fotos">
      <div className="galeria-home__cabeca" data-revelar>
        <h2 className="galeria-home__titulo">{HOME.galeria}</h2>
        <Rabisco />
      </div>
      <div className="galeria-home__fotos">
        {fotos.map((foto, i) => (
          <Foto key={foto.src} foto={foto} sugestao="" atraso={(i % 3) * 120} />
        ))}
        {Array.from({ length: vazios }, (_, i) => (
          <Foto
            key={i}
            sugestao={`src/fotos/home/${String(fotos.length + i + 1).padStart(2, "0")}-descricao-da-foto.webp`}
            atraso={(i % 3) * 120}
          />
        ))}
      </div>
    </section>
  );
}
