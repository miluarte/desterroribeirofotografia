/**
 * Textos das páginas de serviço.
 * Para mudar uma página, edite só este arquivo. As fotos ficam em src/fotos.
 */

export type ServicoSlug = "gestante" | "newborn" | "infantil" | "parto";

export interface Pacote {
  nome: string;
  itens: string[];
  /** Ex.: "R$ 1.000". Vazio mostra "Valor pelo WhatsApp". */
  preco?: string;
  destaque?: boolean;
}

export interface Depoimento {
  quote: string;
  name: string;
  role: string;
}

export interface Servico {
  slug: ServicoSlug;
  nome: string;
  /** Foto do cartão na página inicial. */
  cartao: { image: string; alt: string };
  /** Frase curta usada no convite para as outras páginas. */
  convite: string;
  etiqueta: string;
  titulo: string;
  chamada: string;
  botao: string;
  mensagem: string;
  historia: { titulo: string; paragrafos: string[] };
  galeria: string;
  pacotes: { titulo: string; texto: string; lista: Pacote[] };
  passos: { titulo: string; lista: { titulo: string; texto: string }[] };
  /** Só depoimento real, com autorização. Vazio esconde a seção. */
  depoimentos: Depoimento[];
  duvidas: { pergunta: string; resposta: string }[];
  final: { titulo: string; texto: string };
}

export const SERVICOS: Servico[] = [
  {
    slug: "gestante",
    nome: "Gestante",
    cartao: {
      image: "/imagens/servicos/fotografia-gestante-ensaio-dupla-exposicao-ultrassom.webp",
      alt: "Gestante sentada em cubo branco durante ensaio de maternidade, com imagem de ultrassom projetada acima em efeito de dupla exposição",
    },
    convite: "A barriga, o carinho e a espera",
    etiqueta: "Ensaio gestante em Teresina",
    titulo: "A barriga, o carinho e a espera mais bonita da sua vida",
    chamada: "Um ensaio para você se ver linda, forte e cheia de amor, do jeitinho que o seu bebê já conhece.",
    botao: "Quero agendar meu ensaio gestante",
    mensagem: "Oi, Desterro! Estou grávida e quero agendar meu ensaio gestante. A data prevista do parto é: ",
    historia: {
      titulo: "Vocês dois já têm uma história",
      paragrafos: [
        "Você sabe a hora em que ele acorda, a música que faz ele mexer, o lado da barriga em que ele gosta de ficar. É tanto amor por alguém que você está prestes a conhecer.",
        "No ensaio, eu cuido de você. Ajudo com a roupa, mostro onde pousar as mãos e espero o sorriso chegar. Quem ama vocês dois pode vir junto: o pai, a outra mãe, os irmãos, a avó.",
        "Um dia você vai abrir essas fotos com o seu filho no colo, apontar para a barriga e contar: olha você aqui, coladinho em mim.",
      ],
    },
    galeria: "Barrigas cheias de amor",
    pacotes: {
      titulo: "Escolha o seu ensaio",
      texto: "Todos incluem ajuda com o figurino, edição de cada foto e galeria online.",
      lista: [
        { nome: "Essencial", itens: ["Um look", "Fotos só suas, com a barriga"] },
        { nome: "Família", itens: ["Dois looks", "Companheiro, companheira e filhos nas fotos"], destaque: true },
        { nome: "História", itens: ["Três looks", "Família inteira", "Álbum impresso"] },
      ],
    },
    passos: {
      titulo: "Do primeiro oi até o álbum",
      lista: [
        { titulo: "Você me chama", texto: "Me conta de quantas semanas está e como sonha com as fotos." },
        { titulo: "A gente reserva", texto: "Escolhemos juntas o dia, as roupas e quem vai participar." },
        { titulo: "Você se entrega", texto: "Chega, respira e deixa comigo. Eu oriento cada pose com carinho." },
        { titulo: "Você se emociona", texto: "Recebe a galeria em casa, escolhe as preferidas e guarda para sempre." },
      ],
    },
    depoimentos: [],
    duvidas: [
      { pergunta: "Qual é a melhor fase para fotografar?", resposta: "Entre a 28ª e a 34ª semana a barriga costuma estar bem redondinha e você ainda se movimenta com conforto. Me chama um pouco antes para garantir a data." },
      { pergunta: "Tenho vergonha de posar. Como faço?", resposta: "Fica tranquila, eu mostro cada posição e vou conversando com você. Em poucos minutos o corpo solta e o sorriso aparece." },
      { pergunta: "Meu filho mais velho pode participar?", resposta: "Pode e vai ser lindo. O abraço dele na barriga costuma ser a foto que mais emociona a família." },
      { pergunta: "As fotos vão para o Instagram?", resposta: "Só com a sua autorização por escrito. Você escolhe quais podem aparecer." },
    ],
    final: {
      titulo: "Me conta: de quantas semanas você está?",
      texto: "Manda uma mensagem com a data prevista do parto. Eu te respondo com carinho e a gente escolhe o seu dia.",
    },
  },
  {
    slug: "newborn",
    nome: "Newborn",
    cartao: {
      image: "/imagens/cta/fotografia-newborn-bebe-dormindo-cesto-flores.webp",
      alt: "Recém-nascida dormindo em cesto com flores e manta rosa, ensaio newborn",
    },
    convite: "O cheirinho e o soninho dos primeiros dias",
    etiqueta: "Ensaio newborn em Teresina",
    titulo: "O cheirinho, o soninho, a mão que segura o seu dedo",
    chamada: "Um ensaio na sua casa, com calma e muito colo, para você lembrar de cada detalhe do seu recém-nascido.",
    botao: "Quero agendar meu newborn",
    mensagem: "Oi, Desterro! Quero agendar o ensaio newborn do meu bebê. A data prevista do parto é: ",
    historia: {
      titulo: "Cada dobrinha conta o começo de vocês",
      paragrafos: [
        "Tem o barulhinho que ele faz dormindo. Tem o pé que cabe inteiro na sua mão, a boquinha fazendo bico, o cabelo macio com cheiro de colo.",
        "Eu vou até a sua casa e fotografo tudo isso no quentinho de vocês, com o bebê ditando o ritmo. Se ele pede leite, a gente para. Se pede colo, tem colo. Você senta, respira e assiste ao seu filho ser cuidado com todo o carinho que ele merece.",
        "E quando bater saudade desses dias, vai ter um pedacinho deles esperando por você em cada foto.",
      ],
    },
    galeria: "Bebês que já dormiram por aqui",
    pacotes: {
      titulo: "Escolha o ensaio do seu bebê",
      texto: "Todos incluem o ensaio na sua casa, mantas, toucas e roupinhas do acervo, edição de cada foto e galeria online.",
      lista: [
        { nome: "Essencial", itens: ["Uma produção", "Fotos do bebê"] },
        { nome: "Família", itens: ["Duas produções", "Bebê, pais e irmãos nas fotos"], destaque: true },
        { nome: "História", itens: ["Três produções", "Família inteira", "Álbum impresso"] },
      ],
    },
    passos: {
      titulo: "Da barriga até a foto na parede",
      lista: [
        { titulo: "Você me chama", texto: "Ainda grávida, me conta a data prevista do parto." },
        { titulo: "A gente reserva", texto: "Guardo a sua semana. O bebê nasceu, você me avisa e marcamos o dia." },
        { titulo: "Seu bebê descansa", texto: "No aconchego de casa, ele dorme, mama e ganha colo enquanto eu fotografo com toda a paciência." },
        { titulo: "Você se emociona", texto: "Recebe a galeria em casa e escolhe as fotos que vão morar na parede." },
      ],
    },
    depoimentos: [],
    duvidas: [
      { pergunta: "Quando devo reservar?", resposta: "Durante a gestação, pela data prevista do parto. Assim a sua semana fica guardada e o dia certo a gente combina quando o bebê chegar." },
      { pergunta: "Onde o ensaio acontece?", resposta: "Na sua casa. Eu levo tudo e monto no cômodo mais tranquilo, para vocês ficarem no conforto do lar." },
      { pergunta: "Com quantos dias o bebê faz o ensaio?", resposta: "As duas primeiras semanas são uma delícia para as fotos enroladinhas, com o bebê bem sonolento. Ele já passou disso? Me chama, eu adapto o ensaio para a fase dele." },
      { pergunta: "E se ele chorar ou ficar acordado?", resposta: "A gente espera, embala e recomeça. Foto de olhinho aberto também é linda." },
      { pergunta: "Como vocês cuidam da segurança?", resposta: "O bebê fica apoiado o tempo todo, com uma pessoa ao lado dele, em ambiente aquecido. As roupinhas são higienizadas antes de cada ensaio." },
      { pergunta: "As fotos vão para o Instagram?", resposta: "Só com a autorização por escrito da família. Você escolhe quais podem aparecer." },
    ],
    final: {
      titulo: "Para quando é o seu bebê?",
      texto: "Manda a data prevista do parto e eu guardo a semana de vocês com todo o carinho.",
    },
  },
  {
    slug: "infantil",
    nome: "Infantil",
    cartao: {
      image: "/imagens/servicos/fotografia-primeiro-aniversario-infantil-baloes-decoracao.webp",
      alt: "Bebê sorridente engatinhando sob faixa Happy Birthday com balões dourados e vermelhos, sessão de primeiro aniversário",
    },
    convite: "A gargalhada, os passinhos e o bolo",
    etiqueta: "Ensaio infantil em Teresina",
    titulo: "A gargalhada, os primeiros passos, a carinha suja de bolo",
    chamada: "Acompanhamento do bebê, primeiro aninho e ensaios da infância, com muita brincadeira.",
    botao: "Quero agendar o ensaio do meu filho",
    mensagem: "Oi, Desterro! Quero agendar um ensaio infantil. A idade da criança é: ",
    historia: {
      titulo: "Cada fase tem uma carinha para amar",
      paragrafos: [
        "Ele aprendeu a sentar, a bater palma, a chamar você do jeitinho dele. A casa ganhou brinquedo no chão, música repetida e um abraço apertado no fim do dia.",
        "No ensaio, eu entro na brincadeira. Fotografo o olhar curioso, o dentinho novo, a bagunça com o bolo, a corrida para o seu colo.",
        "Depois é só escolher a parede da sala onde essa alegria vai morar.",
      ],
    },
    galeria: "Alegria que passou por aqui",
    pacotes: {
      titulo: "Escolha como celebrar",
      texto: "Todos incluem cenário, edição de cada foto e galeria online.",
      lista: [
        { nome: "Avulso", itens: ["Um ensaio, em qualquer idade", "Pais podem participar"] },
        { nome: "Primeiro ano", itens: ["Quatro ensaios ao longo do ano", "Cada fase do bebê registrada"], destaque: true },
        { nome: "Primeiro ano com bolo", itens: ["Quatro ensaios ao longo do ano", "Smash the cake", "Álbum do primeiro ano"] },
      ],
    },
    passos: {
      titulo: "Da ideia até a parede da sala",
      lista: [
        { titulo: "Você me chama", texto: "Me conta a idade e do que ele mais gosta: bicho, bola, boneca, vaquejada." },
        { titulo: "A gente reserva", texto: "Escolhemos o dia no melhor horário dele e o tema do cenário." },
        { titulo: "Ele brinca", texto: "Tem música, lanchinho e colo. Eu acompanho a festa com a câmera." },
        { titulo: "Você se emociona", texto: "Recebe a galeria em casa e escolhe as fotos preferidas." },
      ],
    },
    depoimentos: [],
    duvidas: [
      { pergunta: "Com que idade posso trazer?", resposta: "A partir dos 3 meses, quando o bebê já sorri para você. Depois disso, toda idade rende fotos cheias de vida." },
      { pergunta: "E se ele ficar tímido ou chorar?", resposta: "Eu espero o tempo dele. Um colinho, uma música e logo ele começa a brincar." },
      { pergunta: "Posso participar das fotos?", resposta: "Pode, e eu incentivo. Seu filho vai adorar ver você ali com ele." },
      { pergunta: "Como funciona o smash the cake?", resposta: "O bebê ganha um bolo só dele e faz a festa. Me avisa antes sobre alergias e restrições para a gente escolher o bolo com segurança." },
      { pergunta: "As fotos vão para o Instagram?", resposta: "Só com a autorização por escrito da família. Você escolhe quais podem aparecer." },
    ],
    final: {
      titulo: "Qual fase vocês estão vivendo?",
      texto: "Manda a idade do seu filho e do que ele gosta. Eu já começo a imaginar o cenário com você.",
    },
  },
  {
    slug: "parto",
    nome: "Parto",
    cartao: { image: "", alt: "" },
    convite: "O primeiro choro e o primeiro colo",
    etiqueta: "Fotografia de parto em Teresina",
    titulo: "O primeiro choro, o primeiro colo, o primeiro olhar",
    chamada: "O nascimento do seu bebê registrado com respeito, silêncio e muito carinho.",
    botao: "Quero agendar a fotografia do parto",
    mensagem: "Oi, Desterro! Quero conversar sobre a fotografia do meu parto. A data prevista e a maternidade são: ",
    historia: {
      titulo: "O dia em que vocês se conheceram",
      paragrafos: [
        "Você vai lembrar do aperto de mão, da voz de quem estava ao seu lado, do peso do bebê chegando no seu peito.",
        "Eu fico ali pertinho, em silêncio, guardando cada um desses segundos. Antes, a gente conversa com calma sobre o que você quer ver nas fotos, quem pode aparecer e como a sua equipe trabalha.",
        "No dia, a sua única tarefa é receber o seu bebê. Cesárea ou parto normal, todo nascimento merece ser lembrado com amor.",
      ],
    },
    galeria: "Primeiros encontros",
    pacotes: {
      titulo: "Escolha como guardar esse dia",
      texto: "Todos incluem conversa antes do parto, edição de cada foto e galeria online.",
      lista: [
        { nome: "Primeiras 48 horas", itens: ["Visita no quarto da maternidade", "Bebê, pais e quem veio conhecer"] },
        { nome: "Nascimento", itens: ["Cobertura do parto", "Os primeiros momentos com o bebê"], destaque: true },
        { nome: "Nascimento e filme", itens: ["Cobertura do parto", "Filme curto do nascimento", "Visita no quarto"] },
      ],
    },
    passos: {
      titulo: "Da nossa conversa até o colo",
      lista: [
        { titulo: "Você me chama", texto: "Me conta a data prevista, a maternidade e como sonha com esse dia." },
        { titulo: "A gente combina", texto: "Conversamos sobre as fotos e eu confirmo as regras da maternidade." },
        { titulo: "Seu bebê nasce", texto: "Eu acompanho em silêncio, no lugar que a equipe indicar." },
        { titulo: "Você revive", texto: "Recebe a galeria em casa e sente tudo outra vez." },
      ],
    },
    depoimentos: [],
    duvidas: [
      { pergunta: "Quando devo reservar?", resposta: "O ideal é conversar até a 32ª semana. Assim dá tempo de falar com a maternidade e deixar tudo combinado." },
      { pergunta: "Você fotografa em qualquer maternidade?", resposta: "Depende da autorização de cada uma. Eu confirmo as regras e a taxa da sua maternidade antes de fecharmos." },
      { pergunta: "O que vai aparecer nas fotos?", resposta: "Só o que você autorizar. A gente combina cada detalhe antes, por escrito." },
      { pergunta: "Fotografa cesárea também?", resposta: "Sim, com o mesmo carinho. Com a data marcada, fica ainda mais fácil planejar." },
    ],
    final: {
      titulo: "Vamos conversar sobre esse dia?",
      texto: "Manda a data prevista e a maternidade. Eu te explico tudo com calma e carinho.",
    },
  },
];

export function buscarServico(slug: string | undefined) {
  return SERVICOS.find((s) => s.slug === slug);
}
