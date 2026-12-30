import type { FotoInfo } from "../../lib/fotos";
import "./Foto.css";

interface FotoProps {
  foto?: FotoInfo;
  /** Nome sugerido para o arquivo. Aparece só no npm run dev. */
  sugestao: string;
  className?: string;
  atraso?: number;
}

/** Sem arquivo, mostra o lugar da foto no dev e some no site publicado. */
export default function Foto({ foto, sugestao, className = "", atraso = 0 }: FotoProps) {
  if (!foto && !import.meta.env.DEV) return null;

  return (
    <figure
      className={`foto ${className}`}
      data-revelar="foto"
      style={{ "--atraso": `${atraso}ms` } as React.CSSProperties}
    >
      {foto ? (
        <img src={foto.src} alt={foto.alt} loading="lazy" decoding="async" className="foto__img" />
      ) : (
        <figcaption className="foto__vazia">
          <strong>Coloque uma foto aqui</strong>
          <code>{sugestao}</code>
        </figcaption>
      )}
    </figure>
  );
}
