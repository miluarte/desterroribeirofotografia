import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { buscarServico } from "./data/servicos";
import ServicoPage from "./pages/ServicoPage";

const raiz = document.getElementById("root")!;
const servico = buscarServico(raiz.dataset.servico);

if (servico) {
  createRoot(raiz).render(
    <StrictMode>
      <ServicoPage servico={servico} />
    </StrictMode>,
  );
}
