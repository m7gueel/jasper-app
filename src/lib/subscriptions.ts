import { siteConfig } from "@/lib/site-config";

export type SubscriptionPlan = {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  highlight?: boolean;
};

export type SubscriptionDetail = {
  slug: string;
  name: string;
  category: string;
  description: string;
  banner: string;
  thumb: string;
  cover: string;
  previews: { src: string; alt: string }[];
  howToUse: string;
  plans: SubscriptionPlan[];
};

const SITE_NAME = siteConfig.name;

const SUBSCRIPTIONS: SubscriptionDetail[] = [
  {
    slug: "disney-plus",
    name: "Disney+",
    category: "Entretenimento",
    description:
      "Disney+ reúne filmes, séries e originais das marcas Disney, Pixar, Marvel, Star Wars e National Geographic em um só lugar.",
    banner:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/08c104c9-876a-11f0-aa7d-b1a1e9a25cc3/Disney%2b+Thumb+Default.png",
    thumb:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/08c104c9-876a-11f0-aa7d-b1a1e9a25cc3/Disney%2b+Thumb+Default.png",
    cover:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/08c104c9-876a-11f0-aa7d-b1a1e9a25cc3/Disney%2b+Thumb+Default.png",
    previews: [],
    howToUse:
      `Após a compra, você receberá um e-mail com o passo a passo para ativar sua assinatura Disney+ pela ${SITE_NAME}.`,
    plans: [
      {
        id: "disney-padrao-anuncios",
        name: "Promo Disney+ Padrão com Anúncios",
        price: 14.9,
        period: "/mês",
        highlight: true,
        features: [
          "Vídeo alta definição (1080p)**",
          "Estreias de filmes, séries originais e clássicos da Disney, Pixar, Marvel, Star Wars, National Geographic e Hulu",
          "2 reproduções simultâneas",
          "Áudio Stereo 5.1**",
          "Preço promocional mensal válido nos 2 primeiros meses",
        ],
      },
      {
        id: "disney-padrao",
        name: "Promo Disney+ Padrão",
        price: 17.9,
        period: "/mês",
        features: [
          "Estreias de filmes, séries originais e clássicos da Disney, Pixar, Marvel, Star Wars, National Geographic e Hulu",
          "Downloads para assistir aos seus conteúdos favoritos offline e sem demora",
          "Áudio Stereo 5.1**",
          "Vídeo alta definição (1080p)**",
          "2 reproduções simultâneas",
          "Preço promocional mensal válido nos 2 primeiros meses",
        ],
      },
      {
        id: "disney-premium",
        name: "Promo Disney+ Premium",
        price: 19.9,
        period: "/mês",
        features: [
          "Acesso a todos os canais da ESPN, com torneios e eventos esportivos exclusivos",
          "Áudio Dolby Atmos**",
          "Vídeos até 4K UHD/HDR**",
          "Downloads para assistir aos seus conteúdos favoritos offline e sem demora",
          "Estreias de filmes, séries originais e clássicos da Disney, Pixar, Marvel, Star Wars, National Geographic e Hulu",
          "4 reproduções simultâneas",
          "Preço promocional mensal válido nos 2 primeiros meses",
        ],
      },
    ],
  },
  {
    slug: "hbo-max",
    name: "HBO Max",
    category: "Entretenimento",
    description:
      "HBO Max traz séries premiadas, filmes de cinema, documentários e conteúdo Max Originals para assistir quando quiser.",
    banner:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/2c7ea965-9a2d-11f0-aa7d-b1a1e9a25cc3/HBO+Max+tvOS.png",
    thumb:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/2c7ea965-9a2d-11f0-aa7d-b1a1e9a25cc3/HBO+Max+tvOS.png",
    cover:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/2c7ea965-9a2d-11f0-aa7d-b1a1e9a25cc3/HBO+Max+tvOS.png",
    previews: [],
    howToUse:
      `Após a compra, você receberá um e-mail com o passo a passo para ativar sua assinatura HBO Max pela ${SITE_NAME}.`,
    plans: [
      {
        id: "hbo-mensal",
        name: "Padrão — Mensal",
        price: 39.9,
        period: "/mês",
        highlight: true,
        features: [
          "Streaming em Full HD",
          "Até 3 dispositivos simultâneos",
          "Perfis personalizados",
        ],
      },
    ],
  },
  {
    slug: "paramount-plus",
    name: "Paramount+",
    category: "Entretenimento",
    description:
      "Paramount+, um serviço de streaming da Paramount Global, oferece uma 'montanha de entretenimento' com milhares de horas de conteúdo sob demanda, incluindo filmes de sucesso, originais exclusivos, esportes ao vivo e conteúdo de redes como CBS, Nickelodeon e SHOWTIME.",
    banner:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/0ace66b9-dff9-11f0-aa7d-b1a1e9a25cc3/PP0162_CHIPPU_BR_MULTITITLE_Banner_1755x840.png",
    thumb:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/4eebe785-876a-11f0-aa7d-b1a1e9a25cc3/Paramount%2b+Thumb+Default.png",
    cover:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoCombos/5b3d27a6-2143-11f0-aa7d-b1a1e9a25cc3/paramount-plus-logo_2.png",
    previews: [
      {
        src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoTitulos/f88d5129-7faa-11ea-86d1-1c1bb54b8682/800_Scary+Movie_poster.jpg",
        alt: "Scary Movie",
      },
      {
        src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoTitulos/78b34ced-7fad-11ea-86d1-1c1bb54b8682/800_Scary+Movie+2_poster.jpg",
        alt: "Scary Movie 2",
      },
      {
        src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoTitulos/1723632e-bd58-11ed-aa6e-9587410378a2/800_NCIS%3a+Investiga%c3%a7%c3%a3o+Naval_poster.jpg",
        alt: "NCIS: Investigação Naval",
      },
      {
        src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoTitulos/0b33d16a-bd58-11ed-aa6e-9587410378a2/800_Mentes+Criminosas_poster.jpg",
        alt: "Mentes Criminosas",
      },
      {
        src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoTitulos/f88d5129-7faa-11ea-86d1-1c1bb54b8682/800_Scary+Movie_poster.jpg",
        alt: "Destaques Paramount+",
      },
    ],
    howToUse:
      `Após efetuar sua assinatura, você receberá um e-mail com instruções para ativá-la. O link de ativação também estará disponível no item Paramount+ na sua carteira ${SITE_NAME} e em "Minhas Compras".`,
    plans: [
      {
        id: "paramount-mensal",
        name: "Padrão — Mensal",
        price: 34.9,
        period: "/mês",
        highlight: true,
        features: [
          "Experiência em Full HD",
          "Assista em 2 dispositivos ao mesmo tempo",
          "Assista em TVs, computadores e dispositivos móveis compatíveis",
          "Baixe e assista em qualquer lugar",
        ],
      },
    ],
  },
  {
    slug: "imovision",
    name: "Imovision",
    category: "Entretenimento",
    description:
      "Imovision traz filmes independentes, clássicos do cinema e produções autorais para quem busca um catálogo diferenciado.",
    banner:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoCombos/282c5833-2143-11f0-aa7d-b1a1e9a25cc3/reservaimovision.jpg",
    thumb:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoCombos/282c5833-2143-11f0-aa7d-b1a1e9a25cc3/reservaimovision.jpg",
    cover:
      "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoCombos/282c5833-2143-11f0-aa7d-b1a1e9a25cc3/reservaimovision.jpg",
    previews: [],
    howToUse:
      `Após a compra, você receberá um e-mail com o passo a passo para ativar sua assinatura Imovision pela ${SITE_NAME}.`,
    plans: [
      {
        id: "imovision-mensal",
        name: "Padrão — Mensal",
        price: 19.9,
        period: "/mês",
        highlight: true,
        features: ["Catálogo de filmes autorais", "Streaming em HD", "Assista em múltiplos dispositivos"],
      },
    ],
  },
  {
    slug: "deezer",
    name: "Deezer",
    category: "Música",
    description:
      "Deezer oferece milhões de faixas, playlists personalizadas e áudio de alta qualidade para ouvir onde quiser.",
    banner: "/deezer.png",
    thumb: "/deezer.png",
    cover: "/deezer.png",
    previews: [],
    howToUse:
      `Após a compra, você receberá um e-mail com o passo a passo para ativar sua assinatura Deezer pela ${SITE_NAME}.`,
    plans: [
      {
        id: "deezer-mensal",
        name: "Premium — Mensal",
        price: 21.9,
        period: "/mês",
        highlight: true,
        features: [
          "Música sem anúncios",
          "Downloads para ouvir offline",
          "Qualidade HiFi disponível",
        ],
      },
    ],
  },
  {
    slug: "babbel",
    name: "Babbel",
    category: "Educação",
    description:
      "Babbel ajuda você a aprender idiomas com lições práticas, revisões inteligentes e conteúdo pensado para o dia a dia.",
    banner: "/babbel.png",
    thumb: "/babbel.png",
    cover: "/babbel.png",
    previews: [],
    howToUse:
      `Após a compra, você receberá um e-mail com o passo a passo para ativar sua assinatura Babbel pela ${SITE_NAME}.`,
    plans: [
      {
        id: "babbel-mensal",
        name: "Padrão — Mensal",
        price: 29.9,
        period: "/mês",
        highlight: true,
        features: [
          "Lições curtas e objetivas",
          "Revisão personalizada",
          "Acesso em app e web",
        ],
      },
    ],
  },
];

const bySlug = new Map(SUBSCRIPTIONS.map((item) => [item.slug, item]));

export function getSubscriptionBySlug(slug: string): SubscriptionDetail | null {
  return bySlug.get(slug) ?? null;
}

export function getAllSubscriptions(): SubscriptionDetail[] {
  return SUBSCRIPTIONS;
}

export function formatSubscriptionPrice(price: number): string {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
