/**
 * Dados do Laticínio Vovozinha e configuração global do site.
 * Fonte única de verdade para marca, contato, localização e links.
 *
 * Regra: não incluir aqui nada que não tenha sido confirmado pelo cliente.
 * Preços, produtos, certificações e depoimentos NÃO vivem aqui.
 */

/** URL publica de producao, sem barra final. Fonte unica para SEO e links absolutos. */
export const SITE_URL = "https://laticiniovovozinha.com.br";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/Logo%20vovozinha%20refeito.png`;
export const SOCIAL_IMAGE_SIZE = { width: 1536, height: 1024 } as const;

export const siteConfig = {
  name: "Laticínio Vovozinha",
  shortName: "Vovozinha",
  url: SITE_URL,
  locale: "pt-BR",
  themeColor: "#263a27",

  seo: {
    title: "Queijos e Laticínios em Extrema-MG | Laticínio Vovozinha",
    description:
      "Loja da fábrica em Extrema-MG, aberta todos os dias das 08h às 18h para compra no varejo. Também fornece queijos e laticínios no atacado para mercados em todo o Brasil.",
    keywords: [
      "laticínio em Extrema",
      "queijo artesanal Extrema",
      "queijo no atacado",
      "atacado de queijos para mercados",
      "fornecedor de laticínios Brasil",
      "queijos de Minas",
      "doces tradicionais Extrema",
      "produtos regionais Extrema",
      "Rota do Queijo Extrema",
      "queijo Minas Gerais",
      "loja da fábrica Extrema",
    ],
  },

  address: {
    street: "Estrada Municipal Pedro Rosa da Silva, 51",
    city: "Extrema",
    state: "MG",
    zip: "37640-000",
    country: "Brasil",
    countryCode: "BR",
    plusCode: "4MXQ+4G Extrema, Minas Gerais",
  },

  contact: {
    /** Exibido na página. */
    phoneDisplay: "(35) 99848-0114",
    /** Formato E.164, usado em tel: e wa.me. */
    phoneE164: "+5535998480114",
    whatsappNumber: "5535998480114",
    instagram: "@laticiniovovozinha",
    instagramUrl: "https://www.instagram.com/laticiniovovozinha/",
  },

  hours: {
    days: "Todos os dias",
    opens: "08:00",
    closes: "18:00",
    label: "Todos os dias · 08h às 18h",
    /** Formato legível por leitores de tela. */
    accessible: "Aberto todos os dias, das 8h às 18h",
  },

  /** Dados públicos do perfil no Google, fornecidos pelo cliente. */
  rating: {
    score: 4.6,
    scoreLabel: "4,6",
    reviews: 1975,
    reviewsLabel: "+1.900 avaliações",
  },

  nav: [
    { label: "Início", href: "/" },
    { label: "Produtos", href: "/#sabores" },
    { label: "Queijos", href: "/queijos" },
    { label: "Onde comprar", href: "/onde-comprar" },
    { label: "Atacado", href: "/atacado" },
    { label: "Visite-nos", href: "/visite" },
    { label: "Contato", href: "/#contato" },
  ],

  cta: {
    arrive: { label: "Como chegar", href: "#visite" },
    products: { label: "Conheça nossos produtos", href: "#sabores" },
    contact: { label: "Fale Conosco", href: "https://wa.me/5535998480114" },
    whatsapp: { label: "Falar no WhatsApp", href: "https://wa.me/5535998480114" },
  },
} as const;

/** Query única usada para montar todos os links do Google Maps. */
const addressQuery = [
  siteConfig.name,
  siteConfig.address.street,
  `${siteConfig.address.city} - ${siteConfig.address.state}`,
  siteConfig.address.zip,
].join(", ");

export const mapsLinks = {
  /** Abre o trajeto até o estabelecimento. */
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressQuery)}`,
  /** Abre o ponto no mapa. */
  place: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressQuery)}`,
  /** Mapa embutido, sem chave de API. */
  embed: `https://www.google.com/maps?q=${encodeURIComponent(addressQuery)}&output=embed`,
  embedTitle: `Mapa da localização do ${siteConfig.name}`,
} as const;

export const contactLinks = {
  phone: `tel:${siteConfig.contact.phoneE164}`,
  whatsapp: `https://wa.me/${siteConfig.contact.whatsappNumber}`,
} as const;

export type SiteConfig = typeof siteConfig;
export type NavItem = (typeof siteConfig.nav)[number];
