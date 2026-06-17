export type Product = {
  name: string;
  category: string;
  src: string;
};

export const PRODUCTS: Product[] = [
  {
    name: "EA Sports FC Mobile",
    category: "Jogos",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/d56daf2c-b409-11ef-aa7a-93f4440efd47/ea+fc+mobile+thumb.jpg",
  },
  {
    name: "Perfect World",
    category: "Jogos",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/85d5f905-b40d-11ef-aa7a-93f4440efd47/perfect+world+logo.jpg",
  },
  {
    name: "Hering",
    category: "Varejo",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/8ace12c1-b260-11ef-aa79-9bebc91072b3/hering+logo+chippu+place.jpg",
  },
  {
    name: "Riachuelo",
    category: "Varejo",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/ffb4231c-b337-11ef-aa7a-93f4440efd47/riachuelo+logo+chippu+place.jpg",
  },
  {
    name: "Carter's",
    category: "Varejo",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/f8363809-b33a-11ef-aa7a-93f4440efd47/Carters+logo+chippu+place.jpg",
  },
  {
    name: "Microsoft",
    category: "Tecnologia",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/ea90deb0-b3f8-11ef-aa7a-93f4440efd47/microsoft+logo+chippu+place.jpg",
  },
  {
    name: "Looke",
    category: "Entretenimento",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/ddb2cd04-7e90-11f0-aa7d-b1a1e9a25cc3/Looke+Cover+Neutral.png",
  },
  {
    name: "Riachuelo Casa",
    category: "Varejo",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/ef8fb546-b33a-11ef-aa7a-93f4440efd47/riachuelo+casa+chippu+place.jpg",
  },
  {
    name: "Decathlon",
    category: "Varejo",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/7418dd5f-b25c-11ef-aa79-9bebc91072b3/decathlon+logo+chippu+place.jpg",
  },
  {
    name: "Lubs",
    category: "Saúde",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/b827358e-b26c-11ef-aa79-9bebc91072b3/lubs+logo+chippu+place.png",
  },
  {
    name: "Nike",
    category: "Esportes",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/a8d3cf76-b26e-11ef-aa79-9bebc91072b3/nike+logo+chippu+place.jpg",
  },
  {
    name: "Parafuzo",
    category: "Tecnologia",
    src: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/7a55a72d-b271-11ef-aa79-9bebc91072b3/parafuzo+logo+chippu+place.jpg",
  },
];

export const PRODUCT_CATEGORIES = [
  "Todos",
  "Alimentação",
  "Varejo",
  "Tecnologia",
  "Saúde",
  "Esportes",
  "Jogos",
  "Entretenimento",
] as const;
