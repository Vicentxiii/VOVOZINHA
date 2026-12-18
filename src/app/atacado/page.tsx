import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { blurFor } from "@/lib/blur";
import { SITE_URL, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Queijos e Laticínios no atacado para mercados",
  description:
    "Atacado de queijos e laticínios para mercados em todo o Brasil. Conheça o fornecimento do Laticínio Vovozinha em Extrema-MG e solicite orçamento pelo WhatsApp.",
  alternates: { canonical: `${SITE_URL}/atacado` },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: `${SITE_URL}/atacado`,
    siteName: siteConfig.name,
    title: "Queijos e Laticínios no atacado para mercados",
    description:
      "Fornecimento de queijos e laticínios do Laticínio Vovozinha para mercados em todo o Brasil.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Queijo de Minas no atacado — Laticínio Vovozinha",
      },
    ],
  },
};

const faqs = [
  {
    question: "Vocês vendem no atacado?",
    answer:
      "Sim. O Laticínio Vovozinha fornece queijos e laticínios no atacado para mercados. Solicite um orçamento pelo WhatsApp (35) 99848-0114.",
  },
  {
    question: "Fornecem para mercados fora de Minas?",
    answer:
      "Sim. O fornecimento no atacado atende mercados em todo o Brasil. Os detalhes de atendimento devem ser confirmados pelo WhatsApp (35) 99848-0114.",
  },
  {
    question: "Como peço orçamento?",
    answer:
      "Envie uma mensagem pelo WhatsApp (35) 99848-0114 informando o tipo de estabelecimento, a região de entrega e os queijos ou laticínios de interesse.",
  },
  {
    question: "Qual o pedido mínimo?",
    answer:
      "O pedido mínimo é confirmado no orçamento pelo WhatsApp (35) 99848-0114. Não há um número publicado neste site.",
  },
] as const;

const wholesaleMessage =
  "Olá! Gostaria de solicitar um orçamento de queijo e laticínios no atacado para meu mercado.";
const wholesaleWhatsapp = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
  wholesaleMessage,
)}`;

export default function AtacadoPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": `${SITE_URL}/atacado#store`,
        name: siteConfig.name,
        description:
          "Loja da fábrica em Extrema-MG, aberta ao público para comprar queijos e laticínios no varejo. Também fornece queijo de Minas e laticínios no atacado para mercados em todo o Brasil.",
        url: `${SITE_URL}/atacado`,
        telephone: siteConfig.contact.phoneE164,
        image: `${SITE_URL}/opengraph-image`,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.state,
          postalCode: siteConfig.address.zip,
          addressCountry: siteConfig.address.countryCode,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: 4.6,
          reviewCount: 1975,
          bestRating: 5,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: siteConfig.hours.opens,
          closes: siteConfig.hours.closes,
        },
        sameAs: [siteConfig.contact.instagramUrl],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/atacado#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/atacado#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Página inicial",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Atacado",
            item: `${SITE_URL}/atacado`,
          },
        ],
      },
    ],
  };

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
              Atendimento no atacado
            </p>
            <h1 className="font-display mt-5 text-4xl leading-[1.06] text-balance sm:text-6xl lg:text-7xl">
              Queijo de Minas no atacado para mercados em todo o Brasil
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-relaxed text-papel/85 sm:text-lg">
              O Laticínio Vovozinha fornece queijos e laticínios no atacado para mercados e revendedores em todo o Brasil. A loja fica em Extrema-MG. Para receber orçamento, fale pelo WhatsApp (35) 99848-0114 e informe a região de entrega e os itens de interesse.{" "}
              <Link href="/visite" className="underline underline-offset-4">
                Quer comprar no varejo? Nossa loja da fábrica em Extrema-MG é aberta ao público todos os dias, das 08h às 18h.
              </Link>
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={wholesaleWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ouro text-veu hover:bg-ouro-claro inline-flex h-13 items-center justify-center gap-3 rounded-full px-7 text-sm font-semibold"
              >
                <Icon name="whatsapp" className="size-5" />
                Pedir orçamento no WhatsApp
              </a>
              <Link
                href="/visite"
                className="border-papel/35 hover:bg-papel/10 inline-flex h-13 items-center justify-center rounded-full border px-7 text-sm font-semibold"
              >
                Conhecer a loja
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="default" padding="lg">
        <Container size="wide">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-line bg-surface rounded-2xl border p-7">
              <Icon name="basket" className="text-folha size-7" />
              <h2 className="font-display text-mata mt-5 text-3xl">Para quem é</h2>
              <p className="text-ink-muted mt-4 leading-relaxed">
                Mercados e estabelecimentos revendedores interessados em queijos e laticínios no atacado.
              </p>
            </div>
            <div className="border-line bg-surface rounded-2xl border p-7">
              <Icon name="cheese" className="text-folha size-7" />
              <h2 className="font-display text-mata mt-5 text-3xl">O que fornecemos</h2>
              <p className="text-ink-muted mt-4 leading-relaxed">
                Queijos e laticínios das categorias da loja: Queijos, Doces, Regionais e Quitandas. Os itens disponíveis são confirmados no orçamento.
              </p>
            </div>
          </div>

          <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <SectionHeader
                eyebrow="Orçamento"
                title="Como pedir"
                description="Três passos simples para solicitar o fornecimento no atacado."
                align="left"
              />
              <ol className="mt-8 space-y-5">
                {[
                  "Informe o tipo de estabelecimento e a região de entrega.",
                  "Envie os queijos ou laticínios que têm interesse.",
                  "Receba pelo WhatsApp a confirmação e o orçamento.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="bg-ouro text-veu grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold">
                      {index + 1}
                    </span>
                    <p className="pt-1.5 leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="border-line overflow-hidden rounded-3xl border">
              <Image
                src="/images/loja-interior.webp"
                alt="Loja e prateleiras de produtos do Laticínio Vovozinha em Extrema-MG"
                width={800}
                height={600}
                sizes="(max-width: 1024px) 100vw, 45vw"
                quality={75}
                placeholder="blur"
                blurDataURL={blurFor("/images/loja-interior.webp")}
                className="h-auto w-full object-cover"
              />
            </figure>
          </div>
        </Container>
      </Section>

      <Section tone="soft" padding="lg">
        <Container size="wide">
          <div className="border-line bg-surface shadow-lift rounded-3xl border p-7 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-mata font-semibold">4,6 no Google · 1.975 avaliações</p>
                <p className="text-ink-muted mt-2">Avaliações públicas no perfil do Google.</p>
                <p className="text-ink-muted mt-3 max-w-xl">
                  É cliente final? Você também é bem-vindo na{" "}
                  <Link href="/visite" className="text-mata font-semibold underline underline-offset-4">
                    nossa loja da fábrica em Extrema-MG
                  </Link>
                  , aberta todos os dias das 08h às 18h.
                </p>
              </div>
              <a
                href={wholesaleWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-marinho text-papel hover:bg-marinho-claro inline-flex h-13 items-center justify-center gap-3 rounded-full px-7 text-sm font-semibold"
              >
                <Icon name="whatsapp" className="size-5" />
                Solicitar orçamento
              </a>
            </div>
          </div>

          <div className="mt-16">
            <SectionHeader
              eyebrow="Perguntas frequentes"
              title="Atacado"
              align="left"
            />
            <div className="mt-8 divide-y divide-line border-y border-line">
              {faqs.map((faq) => (
                <details key={faq.question} className="group">
                  <summary className="text-mata flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-semibold">
                    {faq.question}
                    <span className="text-oliva text-xl" aria-hidden="true">+</span>
                  </summary>
                  <p className="text-ink-muted pb-5 pr-8 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-ink-muted text-sm">Confira a loja ou solicite seu orçamento.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/" className="text-mata font-semibold underline underline-offset-4">Voltar à página inicial</Link>
              <Link href="/visite" className="text-mata font-semibold underline underline-offset-4">Visitar a loja em Extrema-MG</Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
