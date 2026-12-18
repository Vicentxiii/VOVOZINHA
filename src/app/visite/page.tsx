import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { blurFor } from "@/lib/blur";
import { contactLinks, mapsLinks, SITE_URL, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Visite a loja em Extrema-MG | Laticínio Vovozinha" },
  description:
    "Qualquer pessoa pode comprar na loja da fábrica do Laticínio Vovozinha em Extrema-MG, aberta todos os dias das 08h às 18h. Também fornecemos no atacado para mercados.",
  alternates: { canonical: `${SITE_URL}/visite` },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: `${SITE_URL}/visite`,
    siteName: siteConfig.name,
    title: "Visite a loja em Extrema-MG | Laticínio Vovozinha",
    description:
      "Loja aberta ao público para comprar queijos e laticínios no varejo em Extrema-MG.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Laticínio Vovozinha em Extrema-MG",
      },
    ],
  },
};

const faqs = [
  {
    question: "Onde fica?",
    answer:
      "O Laticínio Vovozinha fica na Estrada Municipal Pedro Rosa da Silva, 51, Extrema — MG, CEP 37640-000.",
  },
  {
    question: "Qual o horário?",
    answer: "A loja abre todos os dias, das 08h às 18h.",
  },
  {
    question: "Abre domingo?",
    answer: "Sim. A loja abre todos os dias, das 08h às 18h, incluindo domingo.",
  },
  {
    question: "Como falo no WhatsApp?",
    answer:
      "Fale pelo WhatsApp ou telefone (35) 99848-0114.",
  },
  {
    question: "Posso comprar direto na loja, sem ser mercado?",
    answer:
      "Pode. A loja da fábrica do Laticínio Vovozinha em Extrema-MG é aberta ao público todos os dias, das 08h às 18h, para você comprar queijos e laticínios no varejo. O atacado para mercados é um atendimento adicional.",
  },
] as const;

export default function VisitePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": `${SITE_URL}/visite#store`,
        name: siteConfig.name,
        description:
          "Loja da fábrica em Extrema-MG, aberta ao público para comprar queijos e laticínios no varejo. O atacado para mercados é um atendimento adicional.",
        url: `${SITE_URL}/visite`,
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
        hasMap: mapsLinks.place,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/visite#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/visite#breadcrumb`,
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
            name: "Visite-nos",
            item: `${SITE_URL}/visite`,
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
          <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="text-ouro text-[0.6875rem] font-semibold tracking-[0.2em] uppercase">
                Loja em Extrema-MG
              </p>
              <h1 className="font-display mt-5 text-4xl leading-[1.06] text-balance sm:text-6xl lg:text-7xl">
                Visite a loja do Laticínio Vovozinha em Extrema-MG
              </h1>
              <p className="mt-7 max-w-3xl text-base leading-relaxed text-papel/85 sm:text-lg">
                Qualquer pessoa pode comprar na loja da fábrica do Laticínio Vovozinha, na Estrada Municipal Pedro Rosa da Silva, 51, Extrema — MG. Estamos abertos todos os dias das 08h às 18h. Para falar conosco, use o WhatsApp ou telefone (35) 99848-0114. Também atendemos mercados no atacado em todo o Brasil.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={mapsLinks.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-ouro text-veu hover:bg-ouro-claro inline-flex h-13 items-center justify-center gap-3 rounded-full px-7 text-sm font-semibold"
                >
                  <Icon name="mapPin" className="size-5" />
                  Como chegar
                </a>
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-papel/35 hover:bg-papel/10 inline-flex h-13 items-center justify-center gap-3 rounded-full border px-7 text-sm font-semibold"
                >
                  <Icon name="whatsapp" className="size-5" />
                  WhatsApp
                </a>
              </div>
            </div>
            <figure className="border-papel/20 overflow-hidden rounded-3xl border">
              <Image
                src="/images/fachada.webp"
                alt="Fachada do Laticínio Vovozinha em Extrema-MG"
                width={800}
                height={600}
                sizes="(max-width: 1024px) 100vw, 40vw"
                quality={75}
                placeholder="blur"
                blurDataURL={blurFor("/images/fachada.webp")}
                className="h-auto w-full object-cover"
              />
            </figure>
          </div>
        </Container>
      </section>

      <Section tone="default" padding="lg">
        <Container size="wide">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div className="border-line bg-surface rounded-3xl border p-7 sm:p-9">
              <h2 className="font-display text-mata text-3xl">Informações da loja</h2>
              <dl className="mt-7 space-y-6">
                <div>
                  <dt className="text-ink-subtle text-xs font-semibold tracking-[0.14em] uppercase">Endereço</dt>
                  <dd className="text-ink mt-2 leading-relaxed">
                    Estrada Municipal Pedro Rosa da Silva, 51<br />
                    Extrema — MG, CEP 37640-000
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-subtle text-xs font-semibold tracking-[0.14em] uppercase">Horário</dt>
                  <dd className="text-ink mt-2">{siteConfig.hours.label}</dd>
                </div>
                <div>
                  <dt className="text-ink-subtle text-xs font-semibold tracking-[0.14em] uppercase">Contato</dt>
                  <dd className="mt-2">
                    <a className="text-mata font-semibold" href={contactLinks.phone}>
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-subtle text-xs font-semibold tracking-[0.14em] uppercase">Instagram</dt>
                  <dd className="mt-2">
                    <a
                      className="text-mata font-semibold"
                      href="https://www.instagram.com/laticiniovovozinha/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @laticiniovovozinha
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border-line overflow-hidden rounded-3xl border p-2">
              <iframe
                src={mapsLinks.embed}
                title={mapsLinks.embedTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="aspect-[4/3] w-full rounded-2xl border-0 lg:aspect-[5/4]"
              />
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-canvas-soft p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-mata font-semibold">4,6 no Google · 1.975 avaliações</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/" className="text-mata font-semibold underline underline-offset-4">Página inicial</Link>
              <Link href="/atacado" className="text-mata font-semibold underline underline-offset-4">Atacado para mercados</Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="soft" padding="lg">
        <Container size="wide">
          <SectionHeader
            eyebrow="Perguntas frequentes"
            title="Visita à loja"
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
        </Container>
      </Section>
    </>
  );
}
