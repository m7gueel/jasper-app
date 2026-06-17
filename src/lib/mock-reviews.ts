export type CommunityReview = {
  id: string;
  initials: string;
  author: string;
  date: string;
  body: string;
  rating: string;
  likes: number;
  avatar?: string;
};

export function getMockReviews(title: string, kind: "tv" | "movie"): CommunityReview[] {
  const tvExtras = [
    {
      id: "2",
      initials: "GL",
      author: "Gabriel Luiz",
      date: "08 de abr, 2026",
      body: `Mano, ${title} é simplesmente diferente de tudo que eu já vi. Começa parecendo mais um desenho de herói normal, mas do nada fica pesado e cheio de reviravolta.`,
      rating: "5/5",
      likes: 0,
    },
    {
      id: "3",
      initials: "FS",
      author: "Flávio Soares",
      date: "15 de mar, 2025",
      body: "Produção impecável, roteiro maduro e personagens que evoluem de verdade. Vale maratonar.",
      rating: "4.5/5",
      likes: 2,
    },
    {
      id: "4",
      initials: "MC",
      author: "Marjory Cortez",
      date: "28 de fev, 2025",
      body: "Achei uma série incrível com animação muito boa, tem plot, tem enredo, tem tudooo.",
      rating: "4.5/5",
      likes: 0,
    },
  ];

  const movieExtras = [
    {
      id: "2",
      initials: "RA",
      author: "Rafael Almeida",
      date: "02 de jun, 2026",
      body: `${title} entrega exatamente o que promete no trailer. Elenco sólido e fotografia linda.`,
      rating: "4/5",
      likes: 1,
    },
    {
      id: "3",
      initials: "LP",
      author: "Laura Prado",
      date: "18 de mai, 2026",
      body: "Sessão que vale cada minuto. Ritmo bem construído do começo ao fim.",
      rating: "4.5/5",
      likes: 0,
    },
  ];

  const lead: CommunityReview = {
    id: "1",
    initials: "KS",
    author: "Kelvin Santos",
    date: "19 de abr, 2026",
    body:
      kind === "tv"
        ? "A primeira temporada é muito boa e te prende aos episódios."
        : "Experiência sólida de cinema — vale a sessão com certeza.",
    rating: "5/5",
    likes: 0,
  };

  return [lead, ...(kind === "tv" ? tvExtras : movieExtras)];
}
