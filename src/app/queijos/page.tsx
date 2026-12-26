import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import {
  contactLinks,
  SOCIAL_IMAGE_SIZE,
  SOCIAL_IMAGE_URL,
  SITE_URL,
  siteConfig,
} from "@/lib/site";
import { buildStoreSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Queijos artesanais em Extrema-MG | Laticínio Vovozinha" },
  description:
    "Loja da fábrica em Extrema-MG com Minas frescal, meia cura, parmesão capa preta e outros queijos fabricados no local, aberta todos os dias das 08h às 18h.",
  alternates: { canonical: `${SITE_URL}/queijos` },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: `${SITE_URL}/queijos`,
    siteName: siteConfig.name,
    title: "Queijos artesanais em Extrema-MG | Laticínio Vovozinha",
    description:
      "Loja da fábrica em Extrema-MG com Minas frescal, meia cura, parmesão capa preta e outros queijos fabricados no local, aberta todos os dias das 08h às 18h.",
    images: [
      {
        url: SOCIAL_IMAGE_URL,
        ...SOCIAL_IMAGE_SIZE,
        alt: "Queijos fabricados na loja da fábrica do Laticínio Vovozinha em Extrema-MG",
      },
    ],
  },
};

const cheeses = [
  {
    name: "Minas frescal",
    description:
      "Queijo fresco de textura macia e sabor suave. Pode ser servido puro, em saladas ou em preparos leves.",
  },
  {
    name: "Minas padrão",
    description:
      "Tem massa mais firme e sabor equilibrado. É uma escolha comum para sanduíches e receitas.",
  },
  {
    name: "Meia cura",
    description:
      "O ponto de maturação intermediário costuma trazer textura mais firme e sabor mais presente que o de um queijo fresco. Vai bem à mesa ou em preparos.",
  },
  {
    name: "Curado/caipira",
    description:
      "Queijos curados costumam ter textura firme e sabor concentrado. Podem ser servidos em pedaços ou ralados em receitas.",
  },
  {
    name: "Parmesão capa preta",
    description:
      "O parmesão tem textura firme e sabor marcante. Costuma ser servido em lascas ou ralado em pratos.",
  },
  {
    name: "Mussarela (peça, trança, nozinho e palito)",
    description:
      "De textura elástica e sabor suave, a mussarela é comum em sanduíches e preparos quentes. A loja também fabrica essas quatro apresentações.",
  },
  {
    name: "Provolone",
    description:
      "Tipo de queijo de massa firme e sabor característico. Pode ser servido em porções ou usado em preparos.",
  },
  {
    name: "Prato/cobocó",
    description: "De textura macia e sabor suave, é uma opção comum em sanduíches e lanches.",
  },
  {
    name: "Reino",
    description: "Queijo de textura firme e sabor marcante, servido em pedaços ou em receitas.",
  },
  {
    name: "Temperados/recheados",
    description:
      "Opções de queijos temperados ou recheados. Consulte na loja ou pelo WhatsApp as variedades disponíveis.",
  },
] as const;

const cheeseNames = cheeses.map((cheese) => cheese.name).join(", ");

const faqs = [
  {
    question: "Quais queijos vocês fabricam?",
    answer: `Fabricamos: ${cheeseNames}.`,
  },
  {
    question: "Posso provar antes de comprar?",
    answer:
      "Sim. Há degustação na loja; consulte a equipe sobre os queijos disponíveis para provar no dia.",
  },
  {
    question: "Vocês vendem esses queijos no atacado para mercados?",
    answer:
      "Sim. Mercados podem solicitar atendimento no atacado. Confirme disponibilidade e formatos pelo WhatsApp (35) 99848-0114.",
  },
  {
    question: "Onde compro e qual o horário?",
    answer:
      "Na loja da fábrica, na Estrada Municipal Pedro Rosa da Silva, 51, Extrema-MG. Aberta todos os dias, das 08h às 18h.",
  },
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    buildStoreSchema({
      id: `${SITE_URL}/queijos#store`,
      description:
        "Loja da fábrica em Extrema-MG para comprar queijos artesanais e laticínios no varejo.",
    }),
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/queijos#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/queijos#queijos`,
      name: "Queijos fabricados pelo Laticínio Vovozinha",
      numberOfItems: cheeses.length,
      itemListElement: cheeses.map((cheese, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: cheese.name,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/queijos#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Queijos",
          item: `${SITE_URL}/queijos`,
        },
      ],
    },
  ],
};

export default function QueijosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="bg-marinho text-papel relative overflow-hidden pt-32 pb-20 sm:pb-24">
        <div aria-hidden="true" className="paper absolute inset-0 opacity-20" />
        <Container size="wide" className="relative">
          <div className="max-w-4xl">
            <p className="text-ouro text-[0.6875rem] font-semibold tracking-[0.2em] uppercase">
              Queijos da loja da fábrica
            </p>
            <h1 className="font-display mt-5 text-4xl leading-[1.06] text-balance sm:text-6xl lg:text-7xl">
              Queijos fabricados na loja da fábrica em Extrema-MG
            </h1>
            <p className="text-papel/85 mt-7 max-w-3xl text-base leading-relaxed sm:text-lg">
              Qualquer pessoa pode comprar na loja da fábrica em Extrema-MG e aproveitar a
              degustação no local. Mercados podem consultar o atendimento no{" "}
              <Link href="/atacado" className="underline underline-offset-4">
                atacado
              </Link>
              . Conheça também os{" "}
              <Link href="/doces-da-fazenda" className="underline underline-offset-4">
                doces da fazenda
              </Link>
              .
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ouro text-veu hover:bg-ouro-claro inline-flex h-13 items-center justify-center gap-3 rounded-full px-7 text-sm font-semibold"
              >
                <Icon name="whatsapp" className="size-5" />
                Falar no WhatsApp
              </a>
              <Link
                href="/visite"
                className="border-papel/35 hover:bg-papel/10 inline-flex h-13 items-center justify-center rounded-full border px-7 text-sm font-semibold"
              >
                Visitar a loja
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="default" padding="lg">
        <Container size="wide">
          <SectionHeader
            eyebrow="Produção própria"
            title="Queijos fabricados no local"
            description="Conheça os tipos de queijo da loja. Disponibilidade e formatos são confirmados na loja ou pelo WhatsApp (35) 99848-0114."
            align="left"
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cheeses.map((cheese) => (
              <li key={cheese.name} className="border-line bg-surface rounded-2xl border p-7">
                <h2 className="font-display text-mata text-2xl">{cheese.name}</h2>
                <p className="text-ink-muted mt-3 leading-relaxed">{cheese.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="soft" padding="lg">
        <Container size="wide">
          <SectionHeader eyebrow="Perguntas frequentes" title="Sobre os queijos" align="left" />
          <div className="divide-line border-line mt-8 divide-y border-y">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="text-mata flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-semibold">
                  {faq.question}
                  <span className="text-oliva text-xl" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="text-ink-muted pr-8 pb-5 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
