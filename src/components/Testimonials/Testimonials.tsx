import { DEPOIMENTOS } from "../../data/home";
import Rabisco from "../Rabisco/Rabisco";
import TestimonialCard from "../TestimonialCard/TestimonialCard";
import "./Testimonials.css";


/** Aparece quando houver depoimento real em src/data/home.ts. */
export default function Testimonials() {
  if (DEPOIMENTOS.length === 0) return null;

  return (
    <section className="testimonials" id="depoimentos">
      <div className="testimonials__heading-wrapper">
        <div className="testimonials__heading" data-revelar>
          <span className="testimonials__label">DEPOIMENTOS</span>
          <h2 className="testimonials__title">O que as mamães dizem</h2>
          <Rabisco />
        </div>
      </div>

      <div className="testimonials__carousel" aria-label="Depoimentos de clientes">
        <div className="testimonials__track">
          {[...DEPOIMENTOS, ...DEPOIMENTOS].map((t, i) => (
            <TestimonialCard
              key={i}
              quote={t.quote}
              name={t.name}
              role={t.role}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
