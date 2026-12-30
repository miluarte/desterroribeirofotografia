import type { CSSProperties } from "react";
import { HOME } from "../../data/home";
import Rabisco from "../Rabisco/Rabisco";
import "./Carta.css";

/** Texto de abertura da home, em tom de conversa com a mãe. */
export default function Carta() {
  const { titulo, paragrafos } = HOME.carta;

  return (
    <section className="carta">
      <div className="carta__cabeca" data-revelar>
        <h2 className="carta__titulo">{titulo}</h2>
        <Rabisco />
      </div>
      <div className="carta__texto">
        {paragrafos.map((p, i) => (
          <p key={p} data-revelar style={{ "--atraso": `${i * 160}ms` } as CSSProperties}>{p}</p>
        ))}
      </div>
    </section>
  );
}
