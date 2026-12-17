export type DishCategory =
  | "rechaud"
  | "principais"
  | "porcoes"
  | "entradas"
  | "frutos-risotos"
  | "massas"
  | "kids"
  | "sobremesas"
  | "drinks";

export interface Dish {
  id: string;
  name: string;
  category: DishCategory;
  description: string;
  price: string;
  secondaryPrice?: string;
  serves?: string;
  image: string;
  badge?: string;
  featured?: boolean;
}

export interface KidsZone {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  ageRange: string;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: "espaco-kids" | "gastronomia" | "salao" | "mascote";
  image: string;
}

export const RESTAURANT_INFO = {
  name: "Farra na Villa",
  slogan: "O restaurante com o maior espaço kids do ABC",
  address: "Alameda São Caetano, 395 - Bairro Jardim, Santo André/SP",
  phone: "(11) 3969-9009",
  phoneRaw: "1139699009",
  whatsapp: "5511940164207",
  whatsappDisplay: "(11) 9 4016-4207",
  whatsappUrl:
    "https://api.whatsapp.com/send?phone=5511940164207&text=Ol%C3%A1%2C%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20hor%C3%A1rios%20e%20reservas.",
  instagramUrl: "https://www.instagram.com/farranavilla/",
  facebookUrl: "https://www.facebook.com/farranavilla/",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Farra+na+Villa+Alameda+Sao+Caetano+395+Santo+Andre",
  wazeUrl:
    "https://waze.com/ul?q=Farra%20na%20Villa%20Alameda%20S%C3%A3o%20Caetano%20395%20Santo%20Andr%C3%A9",
  hours: {
    almoco: [
      { day: "Sábado", time: "12h às 17h" },
      { day: "Domingo", time: "12h às 17h" },
    ],
    jantar: [
      { day: "Terça à Sexta", time: "18h às 23h" },
      { day: "Sábado", time: "18h30 às 23h" },
    ],
    note: "A cozinha encerra uma hora antes do fechamento da casa.",
  },
};

export const DISH_CATEGORIES: { id: DishCategory; label: string; highlight: string }[] = [
  { id: "rechaud", label: "Cortes no Rechaud", highlight: "Para compartilhar na mesa" },
  { id: "principais", label: "Pratos Principais", highlight: "Clássicos e gigantes da Villa" },
  { id: "porcoes", label: "Porções", highlight: "Bem servidas e saborosas" },
  { id: "entradas", label: "Entradas & Saladas", highlight: "Ceviches e saladas frescas" },
  { id: "frutos-risotos", label: "Frutos do Mar & Risotos", highlight: "Camarão, salmão e risotos" },
  { id: "massas", label: "Massas", highlight: "Nhoque e spaghetti grano duro" },
  { id: "kids", label: "Cardápio Kids", highlight: "Feito para os pequenos" },
  { id: "sobremesas", label: "Sobremesas", highlight: "Taças família, brownie e pudim" },
  { id: "drinks", label: "Drinks & Bebidas", highlight: "Autorais, sem álcool e cervejas" },
];

export const DISHES_DATA: Dish[] = [
  // PORÇÕES NO RECHAUD
  {
    id: "picanha-farra",
    name: "Picanha Farra",
    category: "rechaud",
    description:
      "Picanha fatiada com cubos de bacon e mandioca cremosa (aprox. 400g). Acompanha farofa, vinagrete e cesta de pães.",
    price: "R$ 185",
    serves: "Serve até 3 pessoas",
    image: "/images/original/sobre-6.jpg",
    badge: "No Rechaud",
    featured: true,
  },
  {
    id: "tabua-carne-mista",
    name: "Tábua de Carne Mista",
    category: "rechaud",
    description:
      "Carne de picanha, filé mignon e ancho fatiados na chapa, acompanhados de cesta de pães, farofa e creme de gorgonzola.",
    price: "R$ 183",
    serves: "Serve até 3 pessoas",
    image: "/images/original/sobre-1.jpg",
    badge: "Mais Pedida",
    featured: true,
  },
  {
    id: "mignon-farra",
    name: "Mignon Farra",
    category: "rechaud",
    description:
      "Filé mignon em tiras ao molho de queijo cremoso gratinado na chapa, acompanhado de cesta de pães (aprox. 450g).",
    price: "R$ 185",
    serves: "Serve até 3 pessoas",
    image: "/images/original/sobre-10.jpeg",
    badge: "Cremoso",
    featured: true,
  },
  {
    id: "bife-ancho-coalho",
    name: "Bife Ancho c/ Queijo Coalho e Mel",
    category: "rechaud",
    description:
      "Carne com alto teor de gordura marmorizada (aprox. 400g), especialmente acompanhada com queijo coalho, mel, farofa, vinagrete e cesta de pães.",
    price: "R$ 159",
    serves: "Serve até 3 pessoas",
    image: "/images/original/sobre-2.jpg",
    badge: "Especial",
    featured: true,
  },

  // PRATOS PRINCIPAIS
  {
    id: "picanha-brasileira",
    name: "Picanha à Brasileira",
    category: "principais",
    description:
      "Suculentos bifes de picanha grelhados com toque de alho e salsa, acompanhados de arroz à grega ou branco, batata frita, vinagrete e farofa.",
    price: "R$ 137",
    secondaryPrice: "Para 2 pessoas: R$ 229",
    serves: "Individual ou para 2",
    image: "/images/original/sobre-29.jpg",
    badge: "Mais Pedido",
    featured: true,
  },
  {
    id: "parmegiana-gigante-file",
    name: "Parmegiana Gigante de Filé da Villa",
    category: "principais",
    description:
      "Suculentos filés de carne empanados, cobertos com nosso molho de tomate da casa e generosa cobertura de queijo gratinado. Acompanha arroz e fritas.",
    price: "R$ 119",
    secondaryPrice: "Médio R$ 214 | Grande R$ 316",
    serves: "Pequeno, Médio ou Grande",
    image: "/images/original/sobre-28.jpg",
    badge: "Clássico da Casa",
    featured: true,
  },
  {
    id: "osvaldo-aranha",
    name: "Osvaldo Aranha",
    category: "principais",
    description:
      "Bife ancho (parte dianteira do contrafilé com gordura entremeada) com lâminas crocantes de alho dourado, acompanha arroz e fritas.",
    price: "R$ 119",
    secondaryPrice: "Para 2 pessoas: R$ 199",
    serves: "Individual ou para 2",
    image: "/images/original/sobre-8.jpeg",
    featured: true,
  },
  {
    id: "filet-mignon-funghi",
    name: "Filé Mignon ao Molho Funghi",
    category: "principais",
    description:
      "Medalhão de filé mignon grelhado, coberto com molho funghi cremoso. Acompanha arroz e fritas.",
    price: "R$ 119",
    serves: "Individual",
    image: "/images/original/sobre-3.jpg",
  },
  {
    id: "parmegiana-gigante-frango",
    name: "Parmegiana Gigante de Frango da Villa",
    category: "principais",
    description:
      "Filés de frango empanados, cobertos com molho de tomate da casa e queijo gratinado. Acompanha arroz e fritas.",
    price: "R$ 108",
    secondaryPrice: "Médio R$ 189 | Grande R$ 286",
    serves: "Pequeno, Médio ou Grande",
    image: "/images/original/sobre-28.jpg",
  },
  {
    id: "gigante-file-4-queijos",
    name: "Gigante de Filé 4 Queijos",
    category: "principais",
    description:
      "Filé de carne grelhado coberto com molho cremoso de 4 queijos (gorgonzola, parmesão, catupiry e muçarela) finalizado com tomate seco. Acompanha arroz e fritas.",
    price: "R$ 125",
    secondaryPrice: "Médio R$ 234 | Grande R$ 342",
    serves: "Pequeno, Médio ou Grande",
    image: "/images/original/sobre-10.jpeg",
  },
  {
    id: "gigante-frango-4-queijos",
    name: "Gigante de Frango 4 Queijos",
    category: "principais",
    description:
      "Filé de frango grelhado coberto com molho de 4 queijos e tomate seco. Acompanha arroz e fritas.",
    price: "R$ 118",
    secondaryPrice: "Médio R$ 199 | Grande R$ 299",
    serves: "Pequeno, Médio ou Grande",
    image: "/images/original/sobre-5.jpg",
  },
  {
    id: "filet-frango-empanado",
    name: "Filé de Frango Empanado",
    category: "principais",
    description:
      "Peito de frango crocante empanado na hora. Acompanha arroz branco e fritas.",
    price: "R$ 74",
    secondaryPrice: "Para 2 pessoas: R$ 122",
    serves: "Individual ou para 2",
    image: "/images/original/sobre-3.jpg",
  },

  // PORÇÕES
  {
    id: "torresmo-crocante",
    name: "Torresmo Crocante",
    category: "porcoes",
    description:
      "Torresmo à pururuca tradicional com tempero especial da casa, servido sequinho com limão e pimenta biquinho (aprox. 350g).",
    price: "R$ 49",
    serves: "Para compartilhar",
    image: "/images/original/cat-porcoes.jpeg",
    badge: "Pururuca",
    featured: true,
  },
  {
    id: "farra-fritas-cheddar",
    name: "Farra's Fritas Cheddar & Bacon",
    category: "porcoes",
    description:
      "Batata frita tradicional crocante com molho cheddar cremoso da casa e bacon em cubos (aprox. 500g).",
    price: "R$ 55",
    serves: "Porção 500g",
    image: "/images/original/sobre-7.jpg",
    badge: "Sucesso",
    featured: true,
  },
  {
    id: "camarao-empanado",
    name: "Camarão Empanado",
    category: "porcoes",
    description:
      "Camarões grandes e crocantes acompanhados de molho tártaro artesanal e limão (aprox. 350g).",
    price: "R$ 86",
    serves: "Porção 350g",
    image: "/images/original/menu-2.jpg",
    badge: "Crocante",
    featured: true,
  },
  {
    id: "pasteizinhos-villa",
    name: "Pasteizinhos da Villa",
    category: "porcoes",
    description:
      "Pastéis fritos na hora nos sabores de carne, queijo, frango com catupiry e palmito com catupiry (6 unidades servidas meio a meio).",
    price: "R$ 49",
    serves: "6 unidades",
    image: "/images/original/sobre-11.jpeg",
  },
  {
    id: "farra-fritas",
    name: "Farra's Fritas Tradicional",
    category: "porcoes",
    description: "Batata frita tradicional sequinha e crocante (aprox. 500g).",
    price: "R$ 47",
    serves: "Porção 500g",
    image: "/images/original/sobre-7.jpg",
  },
  {
    id: "pastel-salmao",
    name: "Pastel de Salmão e Cream Cheese",
    category: "porcoes",
    description: "4 pastéis especiais recheados com lascas de salmão e cream cheese.",
    price: "R$ 53",
    serves: "4 unidades",
    image: "/images/original/menu-2.jpg",
  },
  {
    id: "tirinhas-frango",
    name: "Tirinhas de Frango Empanadas",
    category: "porcoes",
    description: "Tirinhas de frango empanadas crocantes, acompanha molho da casa (aprox. 350g).",
    price: "R$ 56",
    serves: "Porção 350g",
    image: "/images/original/cat-porcoes.jpeg",
  },
  {
    id: "isca-tilapia",
    name: "Isca de Tilápia",
    category: "porcoes",
    description: "Iscas crocantes de tilápia acompanhadas de molho tártaro (aprox. 350g).",
    price: "R$ 69",
    serves: "Porção 350g",
    image: "/images/original/menu-2.jpg",
  },
  {
    id: "bolinho-bacalhau",
    name: "Bolinho de Bacalhau",
    category: "porcoes",
    description: "12 unidades de bolinho de bacalhau tradicional, acompanha molho tártaro e limão.",
    price: "R$ 79",
    serves: "12 unidades",
    image: "/images/original/sobre-11.jpeg",
  },
  {
    id: "polenta-parmesao",
    name: "Polenta com Parmesão",
    category: "porcoes",
    description: "Polenta cremosa, frita e gratinada com muito queijo parmesão.",
    price: "R$ 51",
    serves: "Para compartilhar",
    image: "/images/original/sobre-7.jpg",
  },
  {
    id: "mandioca-farra",
    name: "Mandioca Farra",
    category: "porcoes",
    description: "Mandioca selecionada frita e dourada na medida certa.",
    price: "R$ 52",
    serves: "Para compartilhar",
    image: "/images/original/sobre-6.jpg",
  },

  // ENTRADAS & SALADAS
  {
    id: "ceviche-saint-peter",
    name: "Ceviche de Saint Peter",
    category: "entradas",
    description:
      "Filé de Saint Peter fresco com toque de cebola roxa, acidez do limão, suave picância da pimenta dedo de moça, coentro e tiras crocantes.",
    price: "R$ 43",
    serves: "Serve 1 pessoa",
    image: "/images/original/cat-entradas.jpeg",
    badge: "Fresco",
    featured: true,
  },
  {
    id: "salada-mix-frango",
    name: "Salada Mix com Tirinhas de Frango",
    category: "entradas",
    description:
      "Mix de folhas verdes, palmito, tomate cereja, cebola roxa e tirinhas de frango grelhadas.",
    price: "R$ 48",
    serves: "Serve até 2 pessoas",
    image: "/images/original/cat-principais.jpeg",
    featured: true,
  },
  {
    id: "salada-family-farra",
    name: "Salada Family Farra",
    category: "entradas",
    description:
      "Alface crespa, alface americana, rúcula, tomate cereja, cebola roxa, brócolis, couve-flor e ovos de codorna.",
    price: "R$ 95",
    secondaryPrice: "Pequena: R$ 65",
    serves: "Pequena ou Família",
    image: "/images/original/cat-entradas.jpeg",
  },

  // FRUTOS DO MAR & RISOTOS
  {
    id: "camarao-internacional",
    name: "Camarão Internacional",
    category: "frutos-risotos",
    description:
      "Arroz cremoso com ervilhas, presunto, catupiry, muçarela, camarões selecionados e muita batata palha crocante por cima.",
    price: "R$ 169",
    serves: "Serve até 2 pessoas",
    image: "/images/original/sobre-9.jpeg",
    badge: "Destaque",
    featured: true,
  },
  {
    id: "salmao-grelhado",
    name: "Salmão Grelhado",
    category: "frutos-risotos",
    description:
      "Selecionada posta de salmão grelhado com gergelim, acompanhado de arroz branco e brócolis puxados no azeite com alho.",
    price: "R$ 92",
    secondaryPrice: "Para 2 pessoas: R$ 153",
    serves: "Individual ou para 2",
    image: "/images/original/cat-principais.jpeg",
    featured: true,
  },
  {
    id: "maravilha-camarao",
    name: "Maravilha de Camarão",
    category: "frutos-risotos",
    description: "Camarões ao creme de requeijão com batata palha crocante e arroz branco.",
    price: "R$ 129",
    serves: "Serve até 2 pessoas",
    image: "/images/original/sobre-9.jpeg",
  },
  {
    id: "saint-peter-empanado",
    name: "Saint Peter Empanado",
    category: "frutos-risotos",
    description: "Filé empanado acompanhado de arroz branco e brócolis puxados no azeite com alho.",
    price: "R$ 72",
    secondaryPrice: "Para 2 pessoas: R$ 115",
    serves: "Individual ou para 2",
    image: "/images/original/cat-principais.jpeg",
  },
  {
    id: "risotos-sabores",
    name: "Risotos Artesanais da Casa",
    category: "frutos-risotos",
    description:
      "Escolha entre Funghi, Gorgonzola, Limão Siciliano ou Bacon com Tomate Cereja e Raspas de Limão Siciliano.",
    price: "R$ 53",
    secondaryPrice: "Com Salmão, Mignon ou Camarão: R$ 79 | Frango: R$ 66",
    serves: "Individual",
    image: "/images/original/cat-principais.jpeg",
  },

  // MASSAS
  {
    id: "spaghetti-almondegas",
    name: "Spaghetti com Almôndegas",
    category: "massas",
    description:
      "Spaghetti grano duro com almôndegas artesanais ao molho pomodoro ou molho bechamel feito na casa.",
    price: "R$ 48",
    secondaryPrice: "Para 2 pessoas: R$ 79",
    serves: "Individual ou para 2",
    image: "/images/original/menu-1.jpg",
    badge: "Artesanal",
    featured: true,
  },
  {
    id: "nhoque-bolonhesa",
    name: "Nhoque à Bolonhesa ou Pomodoro",
    category: "massas",
    description: "Nhoque macio de batata servido com molho bolonhesa tradicional ou pomodoro fresco.",
    price: "R$ 42",
    secondaryPrice: "Pomodoro R$ 39 | Para 2 pessoas: R$ 69",
    serves: "Individual ou para 2",
    image: "/images/original/menu-1.jpg",
  },
  {
    id: "spaghetti-salmao",
    name: "Spaghetti com Lascas de Salmão",
    category: "massas",
    description: "Massa grano duro ao molho de tomates frescos com lascas de salmão e toque de coentro.",
    price: "R$ 89",
    serves: "Serve 2 a 3 pessoas",
    image: "/images/original/menu-1.jpg",
  },
  {
    id: "spaghetti-camaroes",
    name: "Spaghetti com Camarões",
    category: "massas",
    description: "Spaghetti grano duro servido com camarões salteados no molho de tomates.",
    price: "R$ 69",
    serves: "Individual",
    image: "/images/original/menu-1.jpg",
  },

  // CARDÁPIO KIDS
  {
    id: "filezinho-chefinho",
    name: "Filézinho do Chefinho",
    category: "kids",
    description: "Iscas macias de filé mignon grelhado acompanhadas de arroz soltinho e batatas fritas.",
    price: "R$ 45",
    serves: "Prato Kids",
    image: "/images/original/sobre-3.jpg",
    badge: "Favorito Kids",
    featured: true,
  },
  {
    id: "spaghetti-chefinho",
    name: "Spaghetti do Chefinho",
    category: "kids",
    description: "Spaghetti com almôndegas artesanais ao molho ao sugo ou molho branco.",
    price: "R$ 45",
    serves: "Prato Kids",
    image: "/images/original/menu-1.jpg",
    featured: true,
  },
  {
    id: "frango-chefinho",
    name: "Frango do Chefinho",
    category: "kids",
    description: "Iscas macias de frango grelhadas acompanhadas de arroz e legumes.",
    price: "R$ 42",
    serves: "Prato Kids",
    image: "/images/original/cat-principais.jpeg",
  },
  {
    id: "mc-chease",
    name: "Mac & Cheese Kids",
    category: "kids",
    description: "Spaghetti cremoso ao molho de queijo suave com pedacinhos de bacon.",
    price: "R$ 45",
    serves: "Prato Kids",
    image: "/images/original/menu-1.jpg",
  },

  // SOBREMESAS
  {
    id: "flocos-farra",
    name: "Flocos Farra (Oreo)",
    category: "sobremesas",
    description:
      "Servido em uma cama de farofa de Oreo com sorvete Oreo, calda e gotas de chocolate, tubetes e biscoitos Oreo.",
    price: "R$ 43",
    serves: "Serve 2 a 3 pessoas",
    image: "/images/original/sobre-21.jpg",
    badge: "Para Compartilhar",
    featured: true,
  },
  {
    id: "pistache-farra",
    name: "Pistache Farra",
    category: "sobremesas",
    description:
      "Sorvete de pistache servido em cama de doce de leite, com 3 bolas de sorvete e bombom Sonho de Valsa.",
    price: "R$ 39",
    serves: "Serve 2 a 3 pessoas",
    image: "/images/original/sobre-21.jpg",
    featured: true,
  },
  {
    id: "brownie-farra",
    name: "Brownie Farra",
    category: "sobremesas",
    description: "Brownie da casa com nozes, servido com sorvete de creme e calda quente de chocolate.",
    price: "R$ 32",
    serves: "Individual",
    image: "/images/original/sobre-21.jpg",
  },
  {
    id: "taca-familia",
    name: "Taça Família (Creme, Chocolate, Morango ou Céu Azul)",
    category: "sobremesas",
    description: "Taça generosa para a família escolher o sabor predileto de sorvete com coberturas.",
    price: "R$ 43",
    secondaryPrice: "Taça Individual: R$ 22",
    serves: "Para compartilhar",
    image: "/images/original/sobre-21.jpg",
  },
  {
    id: "delicia-pudim",
    name: "Delícia de Pudim",
    category: "sobremesas",
    description: "Pudim tradicional lisinho com calda caramelizada.",
    price: "R$ 23",
    serves: "Individual",
    image: "/images/original/sobre-21.jpg",
  },

  // DRINKS & BEBIDAS
  {
    id: "gin-pitaya",
    name: "Gin de Pitaya",
    category: "drinks",
    description: "Gin, pitaya fresca, especiarias e água tônica com visual vibrante e refrescante.",
    price: "R$ 45",
    serves: "Drink Autoral",
    image: "/images/original/sobre-12.jpg",
    badge: "Mais Pedido",
    featured: true,
  },
  {
    id: "caipirinhas-frutas",
    name: "Caipirinhas Especiais",
    category: "drinks",
    description:
      "Sabores Morango, Limão, Abacaxi ou Frutas Vermelhas com Cachaça Tiê Prata, Saquê, Smirnoff, Absolut ou Ciroc.",
    price: "R$ 34",
    secondaryPrice: "Absolut R$ 39 | Ciroc R$ 42",
    serves: "Drink Clássico",
    image: "/images/original/sobre-13.jpg",
    featured: true,
  },
  {
    id: "drinks-sem-alcool",
    name: "Drinks Sem Álcool (Soda Italiana, Pink Lemonade e Maracujá Colada)",
    category: "drinks",
    description:
      "Soda Italiana (morango, cranberry ou frutas vermelhas), Pink Lemonade com hibiscus ou Maracujá Colada.",
    price: "R$ 29",
    serves: "Sem Álcool",
    image: "/images/original/sobre-14.jpg",
    badge: "Família",
    featured: true,
  },
  {
    id: "gin-tonica-tropical",
    name: "Gin Tônica & Gin Tropical",
    category: "drinks",
    description: "Gin com limão siciliano e especiarias (R$ 39) ou frutas cítricas, anis estrelado e energético tropical (R$ 45).",
    price: "R$ 39",
    secondaryPrice: "Gin Tropical: R$ 45",
    serves: "Drink",
    image: "/images/original/sobre-12.jpg",
  },
  {
    id: "cervejas-600",
    name: "Cervejas 600ml & Long Neck",
    category: "drinks",
    description: "Original (R$ 20), Stella Artois sem glúten (R$ 21), Heineken e Corona 600ml (R$ 22), Long Neck e Heineken 0.0 (R$ 16).",
    price: "R$ 20",
    secondaryPrice: "Heineken / Corona 600ml: R$ 22",
    serves: "Bem gelada",
    image: "/images/original/sobre-13.jpg",
  },
];

export const KIDS_ZONES: KidsZone[] = [
  {
    id: "cidadezinha-arvore",
    title: "Casa da Árvore & Cidadezinha Lúdica",
    subtitle: "Hospital, Mercadinho, Auto Posto e Ateliê de Pintura",
    description:
      "Um cenário encantador em tamanho infantil onde as crianças criam histórias e exploram profissões em ambientes acolhedores.",
    ageRange: "2 a 10 anos",
    image: "/images/original/hero-space.jpeg",
  },
  {
    id: "brinquedao-bolinhas",
    title: "Mega Brinquedão, Área Baby & Piscina de Bolinhas",
    subtitle: "Circuitos de altura e espaço protegido para os menores",
    description:
      "Brinquedão com redes de proteção, escorregadores, piscina de bolinhas coloridas e área baby dedicada no piso de grama sintética.",
    ageRange: "Todas as idades",
    image: "/images/original/sobre-26.jpg",
  },
  {
    id: "campinho-futebol",
    title: "Campinho de Futebol Indoor",
    subtitle: "Gramado sintético com proteção acolchoada",
    description:
      "Quadra exclusiva telada e protegida para a garotada gastar energia jogando bola com segurança.",
    ageRange: "A partir de 3 anos",
    image: "/images/original/sobre-25.jpg",
  },
  {
    id: "farrinha-peteleco",
    title: "Farrinha, Palhaço Peteleco & Recreadores",
    subtitle: "Atrações que encantam crianças e famílias",
    description:
      "O mascote Farrinha e o Palhaço Peteleco interagem no salão e na área kids com fotos, brincadeiras e esculturas de balões.",
    ageRange: "Para toda a família",
    image: "/images/original/sobre-22.jpg",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    title: "Casa da Árvore e Cidadezinha Farra na Villa",
    caption: "Visão das mesas do salão direto para a Casa da Árvore, Auto Posto, Mercadinho e Hospital.",
    category: "espaco-kids",
    image: "/images/original/hero-space.jpeg",
  },
  {
    id: "gal-2",
    title: "Piscina de Bolinhas e Área Baby",
    caption: "Piscina de bolinhas, brinquedão azul e casinhas temáticas com recreadores.",
    category: "espaco-kids",
    image: "/images/original/sobre-26.jpg",
  },
  {
    id: "gal-3",
    title: "Farrinha na Fachada da Casa",
    caption: "Nosso mascote Farrinha recebendo as famílias na Alameda São Caetano, 395.",
    category: "mascote",
    image: "/images/original/sobre-30.jpg",
  },
  {
    id: "gal-4",
    title: "Farrinha e Palhaço Peteleco",
    caption: "A dupla mais querida das crianças durante os almoços e fins de semana.",
    category: "mascote",
    image: "/images/original/sobre-22.jpg",
  },
  {
    id: "gal-5",
    title: "Salão Interno Climatizado",
    caption: "Mesas e sofás confortáveis para reunir toda a família e amigos.",
    category: "salao",
    image: "/images/original/sobre-27.jpg",
  },
  {
    id: "gal-6",
    title: "Terraço Externo",
    caption: "Área externa arejada com ombrelones para aproveitar os dias ensolarados.",
    category: "salao",
    image: "/images/original/sobre-19.jpg",
  },
  {
    id: "gal-7",
    title: "Tábua de Carne Mista no Rechaud",
    caption: "Picanha, filé mignon e ancho fatiados com creme de gorgonzola e farofa.",
    category: "gastronomia",
    image: "/images/original/sobre-1.jpg",
  },
  {
    id: "gal-8",
    title: "Parmegiana Gigante de Filé",
    caption: "Filé empanado gratinado com molho da casa, arroz à grega e fritas.",
    category: "gastronomia",
    image: "/images/original/sobre-28.jpg",
  },
  {
    id: "gal-9",
    title: "Gin de Pitaya e Drinks Autorais",
    caption: "Carta completa de drinks refrescantes, cervejas e opções sem álcool.",
    category: "gastronomia",
    image: "/images/original/sobre-12.jpg",
  },
];

export const RESERVATION_RULES = [
  "Trabalhamos com reservas de mesas, principalmente aos finais de semana e feriados.",
  "Garantimos que sua mesa estará reservada, porém não é possível escolher a mesa específica nem o salão (superior ou inferior).",
  "Não é cobrado nenhum valor de entrada, nem mesmo para o uso dos brinquedos do Espaço Kids.",
  "Temos recreadores na área kids; caso o menor precise de acompanhante, é permitida a entrada do responsável.",
  "Tolerância de 15 minutos para o horário da reserva; após esse prazo a mesa é liberada para a fila de espera.",
  "Funcionamento com pratos à la carte, porções e comandas individuais.",
  "Não é permitido juntar as mesas nem montar mesa de decoração.",
  "Não é permitida a entrada de alimentos ou bebidas, salvo unicamente o bolo para o parabéns mediante assinatura do termo de responsabilidade.",
];
