/**
 * Lê sozinho as fotos de src/fotos/<serviço>/.
 *
 *   capa-*.webp      foto do topo da página
 *   historia-*.webp  foto ao lado do texto de abertura
 *   qualquer outra   entra na galeria, em ordem alfabética
 *
 * O texto alternativo vem do nome do arquivo.
 */
const arquivos = import.meta.glob<string>("../fotos/*/*.{webp,jpg,jpeg,png,avif}", {
  eager: true,
  query: "?url",
  import: "default",
});

export interface FotoInfo {
  src: string;
  alt: string;
}

export interface FotosDoServico {
  capa?: FotoInfo;
  historia?: FotoInfo;
  galeria: FotoInfo[];
}

function altDoArquivo(nome: string) {
  const texto = nome
    .replace(/\.[^.]+$/, "")
    .replace(/^(capa|historia|\d+)-/, "")
    .replace(/-/g, " ");
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function fotosDoServico(slug: string): FotosDoServico {
  const fotos: FotosDoServico = { galeria: [] };

  for (const caminho of Object.keys(arquivos).sort()) {
    const [pasta, nome] = caminho.split("/").slice(-2);
    if (pasta !== slug) continue;

    const foto = { src: arquivos[caminho], alt: altDoArquivo(nome) };
    if (nome.startsWith("capa-")) fotos.capa ??= foto;
    else if (nome.startsWith("historia-")) fotos.historia ??= foto;
    else fotos.galeria.push(foto);
  }

  return fotos;
}
