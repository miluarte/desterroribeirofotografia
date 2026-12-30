import type { CSSProperties } from "react";
import { HOME } from "../../data/home";
import Rabisco from "../Rabisco/Rabisco";
import "./Cuidado.css";

export default function Cuidado() {
  const { titulo, lista } = HOME.cuidado;

  return (
    <section className="cuidado">
      <div className="cuidado__cabeca" data-revelar>
        <h2 className="cuidado__titulo">{titulo}</h2>
        <Rabisco />
      </div>
      <ul className="cuidado__lista">
        {lista.map((item, i) => (
          <li key={item.titulo} className="cuidado__item" data-revelar style={{ "--atraso": `${i * 160}ms` } as CSSProperties}>
            <h3 className="cuidado__nome">{item.titulo}</h3>
            <p className="cuidado__texto">{item.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
