import type { Depoimento } from "./servicos";

/**
 * Textos da página inicial.
 * Para mudar a home, edite só este arquivo. As fotos da galeria ficam em src/fotos/home.
 */
export const HOME = {
  topo: {
    etiqueta: "Fotografia gestante, newborn, infantil e de parto em Teresina",
    titulo: "Um dia o seu colo vai sentir",
    destaque: "saudade",
    chamada: "Eu guardo a barriga, o primeiro soninho e a gargalhada, para você voltar a esses dias sempre que quiser.",
    botao: "Quero agendar meu ensaio",
  },
  carta: {
    titulo: "Você já percebeu como ele cresceu?",
    paragrafos: [
      "Semana passada a roupinha ainda sobrava na perna. Ontem ele segurou o seu dedo com força. Hoje acordou com um sorriso novo, e você quis parar o relógio ali mesmo.",
      "Eu fotografo para que você possa voltar. Voltar para o peso dele no seu peito, para o cheirinho do pescoço, para a mão pequenininha procurando a sua.",
      "E, daqui a uns anos, para ele abrir o álbum e descobrir o tamanho do amor que já esperava por ele.",
    ],
  },
  ensaios: {
    titulo: "Toda fase merece um lugar na sua parede",
    texto: "Escolha a de vocês. Em cada página tem fotos, pacotes e o caminho para reservar a data.",
  },
  frase: {
    linhas: ["Ontem era um positivo.", "Hoje ele mexe na sua barriga.", "Amanhã corre pela casa toda."],
    texto: "Vem guardar o hoje comigo.",
    botao: "Quero guardar essa fase",
    mensagem: "Oi, Desterro! Quero guardar a fase que a minha família está vivendo. Hoje a gente está: ",
    imagem: "/imagens/heroSection/fotografia-gestante-detalhe-barriga-terco-vestido-amarelo.webp",
  },
  cuidado: {
    titulo: "Um ensaio com jeito de colo",
    lista: [
      {
        titulo: "No tempo de vocês",
        texto: "Tem pausa para mamar, trocar, ninar e respirar. O bebê dita o ritmo e eu acompanho.",
      },
      {
        titulo: "No quentinho de casa",
        texto: "O newborn acontece na sua casa, no lugar que ele já conhece pelo cheiro e pela voz.",
      },
      {
        titulo: "Para a vida toda",
        texto: "Cada foto é editada com carinho, pronta para a parede, o álbum e a caixinha de lembranças.",
      },
    ],
  },
  galeria: "Amores que passaram pela minha câmera",
  convite: {
    titulo: "Me conta: em que fase vocês estão?",
    texto: "Pode ser a barriga começando a aparecer, a mala da maternidade pronta ou a festinha de um ano chegando. Manda uma mensagem e a gente escolhe a sua data.",
    imagem: "/imagens/cta/fotografia-newborn-bebe-dormindo-cesto-flores.webp",
  },
};

/** Só depoimento real, com autorização. Enquanto estiver vazio, a seção fica escondida. */
export const DEPOIMENTOS: Depoimento[] = [];
