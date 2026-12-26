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
  title: { absolute: "Doces da fazenda em Extrema-MG | Laticínio Vovozinha" },
  description:
    "Loja da fábrica em Extrema-MG para comprar doces e quitandas no varejo, aberta todos os dias das 08h às 18h.",
  alternates: { canonical: `${SITE_URL}/doces-da-fazenda` },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: `${SITE_URL}/doces-da-fazenda`,
    siteName: siteConfig.name,
    title: "Doces da fazenda em Extrema-MG | Laticínio Vovozinha",
    description:
      "Loja da fábrica em Extrema-MG para comprar doces e quitandas no varejo, aberta todos os dias das 08h às 18h.",
    images: [
      {
        url: SOCIAL_IMAGE_URL,
        ...SOCIAL_IMAGE_SIZE,
        alt: "Doces da fazenda na loja do Laticínio Vovozinha em Extrema-MG",
      },
    ],
  },
};

// TODO: confirmar lista de doces com o cliente
const sweets = [
  {
    name: "Doces caseiros",
    description: "Passe na loja e conheça as opções disponíveis para levar para casa.",
  },
  {
    name: "Quitandas",
    description: "Encontre quitandas para o café e para levar com você; consulte as opções do dia.",
  },
] as const;

const faqs = [
  {
    question: "Quais doces posso encontrar?",
    answer:
      "A seleção de doces caseiros e quitandas pode variar. Consulte as opções disponíveis na loja ou pelo WhatsApp (35) 99848-0114.",
  },
  {
    question: "Posso comprar no varejo?",
    answer:
      "Sim. A loja da fábrica é aberta ao público para compras no varejo, todos os dias, das 08h às 18h.",
  },
  {
    question: "Onde fica a loja?",
    answer: `Na ${siteConfig.address.street}, ${siteConfig.address.city}-${siteConfig.address.state}. Aberta todos os dias, das 08h às 18h.`,
  },
  {
    question: "Também atendem mercados no atacado?",
    answer:
      "Sim. O atacado é um serviço adicional para mercados e estabelecimentos. Consulte o atendimento pelo WhatsApp (35) 99848-0114.",
  },
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    buildStoreSchema({
      id: `${SITE_URL}/doces-da-fazenda#store`,
      description:
        "Loja da fábrica em Extrema-MG para comprar doces, quitandas e outros produtos no varejo.",
    }),
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/doces-da-fazenda#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/doces-da-fazenda#doces`,
      name: "Categorias de doces e quitandas da loja do Laticínio Vovozinha",
      numberOfItems: sweets.length,
      itemListElement: sweets.map((sweet, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: sweet.name,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/doces-da-fazenda#breadcrumb`,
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
          name: "Doces da fazenda",
          item: `${SITE_URL}/doces-da-fazenda`,
        },
      ],
    },
  ],
};

export default function DocesDaFazendaPage() {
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
              Doces da loja da fábrica
            </p>
            <h1 className="font-display mt-5 text-4xl leading-[1.06] text-balance sm:text-6xl lg:text-7xl">
              Doces da fazenda na loja da fábrica em Extrema-MG
            </h1>
            <p className="text-papel/85 mt-7 max-w-3xl text-base leading-relaxed sm:text-lg">
              Passe na loja da fábrica e escolha com calma entre as opções de doces e quitandas.
              Qualquer pessoa é bem-vinda para comprar no varejo; mercados podem consultar o{" "}
              <Link href="/atacado" className="underline underline-offset-4">
                atacado
              </Link>{" "}
              como um serviço adicional. Você também encontra{" "}
              <Link href="/queijos" className="underline underline-offset-4">
                queijos artesanais
              </Link>{" "}
              na loja da fábrica.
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
            eyebrow="Produção da fazenda"
            title="Doces e quitandas para levar para casa"
            description="Passe na loja para conhecer as opções disponíveis. Para consultar a seleção do dia, fale pelo WhatsApp (35) 99848-0114."
            align="left"
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sweets.map((sweet) => (
              <li key={sweet.name} className="border-line bg-surface rounded-2xl border p-7">
                <h2 className="font-display text-mata text-2xl">{sweet.name}</h2>
                <p className="text-ink-muted mt-3 leading-relaxed">{sweet.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="soft" padding="lg">
        <Container size="wide">
          <SectionHeader
            eyebrow="Perguntas frequentes"
            title="Sobre os doces da fazenda"
            align="left"
          />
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
