// Dados estáticos da Home Page da COINTE.
// Para substituir os placeholders por imagens reais em alta qualidade:
// 1. Salve os arquivos em src/assets/home/banners/ ou src/assets/home/news/
// 2. Importe o arquivo aqui (ex: import bannerMissao from "../assets/home/banners/banner-missao.webp")
// 3. Troque `imageSrc: null` pela variável importada

export const HERO_CONTENT = {
  titleStart: "Inovação que molda o",
  titlePrefixHighlight: "futuro da ",
  titleHighlight: "escola pública.",
  subtitle:
    "Coordenadoria de Inovação e Tecnologias Educacionais. Conectando 167 municípios potiguares à cultura maker, robótica STEAM e metodologias ativas.",
  primaryCta: {
    label: "Sobre a COINTE!",
    href: "#quem-somos",
  },
  secondaryCta: {
    label: "Confira as Novidades",
    href: "#noticias",
  },
};

export const HERO_BANNERS = [
  {
    id: "banner-missao",
    title: "Missão COINTE",
    imageSrc: null,
    imageName: "banner-missao.webp",
    expectedPath: "src/assets/home/banners/banner-missao.webp",
    imageAlt:
      "Banner institucional com a missão da COINTE para a educação básica do Rio Grande do Norte",
  },
  {
    id: "banner-destaque-2",
    title: "Banner Destaque 2",
    imageSrc: null,
    imageName: "banner-destaque-2.webp",
    expectedPath: "src/assets/home/banners/banner-destaque-2.webp",
    imageAlt:
      "Segundo banner institucional de projetos e tecnologias educacionais da COINTE",
  },
  {
    id: "banner-destaque-3",
    title: "Banner Destaque 3",
    imageSrc: null,
    imageName: "banner-destaque-3.webp",
    expectedPath: "src/assets/home/banners/banner-destaque-3.webp",
    imageAlt:
      "Terceiro banner institucional sobre o ecossistema de inovação da COINTE",
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "APRESENTAÇÃO INSTITUCIONAL",
  title: "Quem Somos",
  paragraphs: [
    [
      { text: "A " },
      {
        text: "Coordenadoria de Inovação e Tecnologias Educacionais (COINTE)",
        strong: true,
        emphasized: true,
      },
      {
        text: " é o setor da Secretaria de Estado da Educação, do Esporte e do Lazer do Rio Grande do Norte (SEEC/RN) responsável por gerenciar e coordenar as atividades de inovação tecnológica na rede pública estadual de ensino do Rio Grande do Norte.",
      },
    ],
    [
      {
        text: "O nosso propósito central é universalizar o acesso de gestores, professores e estudantes aos Recursos Educacionais Digitais, fomentando a adoção constante de tecnologias criativas e inovadoras no cotidiano escolar. Para garantir que os equipamentos se convertam em aprendizado significativo, estruturamos ações formativas pautadas em metodologias ativas, atuando de forma articulada com o NUFOR (Núcleo de Formação Continuada) e estabelecendo parcerias estratégicas com instituições públicas e privadas.",
      },
    ],
    [
      {
        text: "Como centro desse ecossistema educacional, a COINTE integra e normatiza os trabalhos da ",
      },
      { text: "RIEH", strong: true },
      {
        text: " (Rede de Inovação para Educação Híbrida), do ",
      },
      { text: "LABCRIE", strong: true },
      {
        text: " (Laboratório de Criatividade e Inovação para a Educação Básica), do ",
      },
      { text: "NIP", strong: true },
      { text: " (Núcleo de Inovação e Pesquisa) e do " },
      { text: "NATE", strong: true },
      {
        text: " (Núcleo de Apoio em Tecnologias Educacionais), além de gerir uma robusta estrutura de produção audiovisual que engloba os estúdios de Natal, Pau dos Ferros e Caicó, juntamente com a ",
      },
      { text: "RPTV", strong: true },
      { text: " (Rede Potiguar de Televisão)." },
    ],
  ],
  regionalHubs: [
    { id: "natal", label: "Estúdio Central • Natal" },
    { id: "pau-dos-ferros", label: "Polo Alto Oeste • Pau dos Ferros" },
    { id: "caico", label: "Polo Seridó • Caicó" },
  ],
};

export const ACCESSIBILITY_INFO = {
  title: "Acessibilidade & VLibras",
  description:
    "Conteúdo acessível para surdos e em total conformidade com as diretrizes da ABNT NBR 17225 e padrões e-MAG.",
  statusLabel: "Suporte VLibras Ativo",
  guidelinesTitle: "DIRETRIZES INCLUSIVAS",
  guidelinesDescription:
    "Legendas em tempo real na TV COINTE e tradução simultânea nos cursos da plataforma virtual.",
};

// Estrutura normalizada para facilitar substituição futura por API ou CMS.
export const HOME_NEWS_SECTION = {
  title: "Notícias COINTE",
  moreButtonLabel: "Mais Notícias",
  moreButtonRoute: "/noticias-eventos",
  items: [
    {
      id: "dbr-ciclos-experimentacao-1",
      title: "Design-Based Research (DBR)",
      description:
        "Ciclos iterativos de experimentação direta em salas de aula estaduais.",
      imageSrc: null,
      imageName: "noticia-1.webp",
      expectedPath: "src/assets/home/news/noticia-1.webp",
      imageAlt: "Professores em atividade de Design-Based Research",
      href: "/noticias-eventos",
    },
    {
      id: "dbr-ciclos-experimentacao-2",
      title: "Design-Based Research (DBR)",
      description:
        "Ciclos iterativos de experimentação direta em salas de aula estaduais.",
      imageSrc: null,
      imageName: "noticia-2.webp",
      expectedPath: "src/assets/home/news/noticia-2.webp",
      imageAlt: "Equipe pedagógica em atividade formativa da COINTE",
      href: "/noticias-eventos",
    },
    {
      id: "dbr-ciclos-experimentacao-3",
      title: "Design-Based Research (DBR)",
      description:
        "Ciclos iterativos de experimentação direta em salas de aula estaduais.",
      imageSrc: null,
      imageName: "noticia-3.webp",
      expectedPath: "src/assets/home/news/noticia-3.webp",
      imageAlt: "Experimentação tecnológica em sala de aula estadual",
      href: "/noticias-eventos",
    },
  ],
};
