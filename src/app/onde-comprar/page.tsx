import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { blurFor } from "@/lib/blur";
import { contactLinks, mapsLinks, SITE_URL, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Onde comprar queijos em Extrema-MG | Laticínio Vovozinha",
  description:
    "Compre queijos artesanais, queijo Minas e laticínios no varejo na loja da fábrica em Extrema-MG. Veja endereço, horário e como chegar.",
  alternates: { canonical: `${SITE_URL}/onde-comprar` },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: `${SITE_URL}/onde-comprar`,
    siteName: siteConfig.name,
    title: "Onde comprar queijos em Extrema-MG | Laticínio Vovozinha",
    description:
      "Queijos artesanais e laticínios em Extrema-MG, na loja da fábrica aberta todos os dias.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Onde comprar queijos em Extrema-MG",
      },
    ],
  },
};

const faqs = [
  {
    question: "Onde posso comprar queijos em Extrema?",
    answer:
      "Você pode comprar diretamente na loja da fábrica do Laticínio Vovozinha, na Estrada Municipal Pedro Rosa da Silva, 51, Extrema-MG.",
  },
  {
    question: "A loja vende para o público?",
    answer: "Sim. Qualquer pessoa pode visitar a loja e comprar queijos e laticínios no varejo.",
  },
  {
    question: "A loja abre todos os dias?",
    answer: "Sim. A loja abre todos os dias, das 08h às 18h.",
  },
  {
    question: "Também vendem queijo no atacado?",
    answer:
      "Sim. Mercados e estabelecimentos podem solicitar atendimento no atacado pelo WhatsApp (35) 99848-0114.",
  },
] as const;

export default function OndeComprarPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": `${SITE_URL}/onde-comprar#store`,
        name: siteConfig.name,
        description:
          "Loja da fábrica em Extrema-MG para comprar queijos artesanais e laticínios no varejo.",
        url: `${SITE_URL}/onde-comprar`,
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
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: siteConfig.hours.opens,
          closes: siteConfig.hours.closes,
        },
        sameAs: [siteConfig.contact.instagramUrl],
        hasMap: mapsLinks.place,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/onde-comprar#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/onde-comprar#breadcrumb`,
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
            name: "Onde comprar",
            item: `${SITE_URL}/onde-comprar`,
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
                Loja da fábrica em Extrema-MG
              </p>
              <h1 className="font-display mt-5 text-4xl leading-[1.06] text-balance sm:text-6xl lg:text-7xl">
                Onde comprar queijos em Extrema
              </h1>
              <p className="text-papel/85 mt-7 max-w-3xl text-base leading-relaxed sm:text-lg">
                A loja do Laticínio Vovozinha fica na estrada municipal Pedro Rosa da Silva, em
                Extrema-MG. Você encontra queijos fabricados no local, outros derivados do leite e
                produtos regionais. O atendimento é aberto ao público todos os dias.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={mapsLinks.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-ouro text-veu hover:bg-ouro-claro inline-flex h-13 items-center justify-center gap-3 rounded-full px-7 text-sm font-semibold"
                >
                  <Icon name="mapPin" className="size-5" />
                  Traçar rota
                </a>
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-papel/35 hover:bg-papel/10 inline-flex h-13 items-center justify-center gap-3 rounded-full border px-7 text-sm font-semibold"
                >
                  <Icon name="whatsapp" className="size-5" />
                  Perguntar pelo WhatsApp
                </a>
              </div>
            </div>
            <figure className="border-papel/20 overflow-hidden rounded-3xl border">
              <Image
                src="/images/fachada.webp"
                alt="Fachada da loja do Laticínio Vovozinha em Extrema-MG"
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

      <Section id="queijos-artesanais" tone="default" padding="lg">
        <Container size="wide">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <figure className="border-line overflow-hidden rounded-3xl border">
              <Image
                src="/images/loja-interior.webp"
                alt="Queijos artesanais expostos na loja da fábrica em Extrema"
                width={800}
                height={600}
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={75}
                placeholder="blur"
                blurDataURL={blurFor("/images/loja-interior.webp")}
                className="h-auto w-full object-cover"
              />
            </figure>
            <div>
              <SectionHeader
                eyebrow="Venda no local"
                title="Queijos artesanais"
                description={
                  <>
                    Escolha o queijo no balcão da loja e tire dúvidas sobre os sabores disponíveis
                    no dia.{" "}
                    <Link
                      href="/queijos"
                      className="text-mata font-semibold underline underline-offset-4"
                    >
                      Conheça os queijos fabricados na loja.
                    </Link>{" "}
                    <Link
                      href="/doces-da-fazenda"
                      className="text-mata font-semibold underline underline-offset-4"
                    >
                      Conheça os doces da fazenda.
                    </Link>
                  </>
                }
                align="left"
              />
              <p className="text-ink-muted mt-6 leading-relaxed">
                Parte da experiência é conhecer os produtos fabricados na produção da própria
                empresa. Quando disponível, a degustação ajuda você a decidir antes de levar.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="queijo-minas" tone="soft" padding="lg">
        <Container size="wide">
          <SectionHeader
            eyebrow="Tradicional"
            title="Queijo de Minas"
            description="Uma escolha típica da região mineira, disponível conforme a produção e a seleção do dia."
            align="left"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              "Consulte as variedades disponíveis no balcão.",
              "Peça para conhecer os sabores antes da compra.",
              "Confira a produção da semana e escolha seu formato.",
            ].map((text) => (
              <div key={text} className="border-line bg-surface rounded-2xl border p-6">
                <Icon name="cheese" className="text-folha size-7" />
                <p className="text-ink mt-4 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="varejo" tone="default" padding="lg">
        <Container size="wide">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div className="border-line bg-surface rounded-3xl border p-7 sm:p-9">
              <p className="text-oliva text-xs font-semibold tracking-[0.16em] uppercase">
                Comprar na loja
              </p>
              <h2 className="font-display text-mata mt-4 text-3xl sm:text-4xl">
                Varejo em Extrema
              </h2>
              <dl className="mt-7 space-y-6">
                <div>
                  <dt className="text-ink-subtle text-xs font-semibold tracking-[0.14em] uppercase">
                    Endereço
                  </dt>
                  <dd className="text-ink mt-2 leading-relaxed">
                    Estrada Municipal Pedro Rosa da Silva, 51
                    <br />
                    Extrema — MG, CEP 37640-000
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-subtle text-xs font-semibold tracking-[0.14em] uppercase">
                    Horário
                  </dt>
                  <dd className="text-ink mt-2">{siteConfig.hours.label}</dd>
                </div>
                <div>
                  <dt className="text-ink-subtle text-xs font-semibold tracking-[0.14em] uppercase">
                    Contato
                  </dt>
                  <dd className="mt-2">
                    <a className="text-mata font-semibold" href={contactLinks.phone}>
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
              <a
                href={mapsLinks.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-marinho text-papel hover:bg-marinho-claro mt-8 inline-flex h-12 items-center gap-3 rounded-full px-6 text-sm font-semibold"
              >
                <Icon name="mapPin" className="size-5" />
                Como chegar
              </a>
            </div>
            <div className="border-line overflow-hidden rounded-3xl border p-2">
              <iframe
                src={mapsLinks.embed}
                title={mapsLinks.embedTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="aspect-[4/3] w-full rounded-2xl border-0 lg:h-full"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section id="atacado" tone="dark" padding="lg">
        <Container size="wide">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-musgo text-xs font-semibold tracking-[0.16em] uppercase">
                Mercados e revendedores
              </p>
              <h2 className="font-display mt-4 text-4xl text-balance sm:text-5xl">
                Busca abastecimento para revenda?
              </h2>
              <p className="text-papel/75 mt-5 max-w-2xl leading-relaxed">
                O atendimento no atacado contempla mercados e estabelecimentos. Fale conosco para
                confirmar disponibilidade, região de entrega e condições comerciais.
              </p>
            </div>
            <Link
              href="/atacado"
              className="bg-ouro text-veu hover:bg-ouro-claro inline-flex h-13 items-center justify-center gap-3 rounded-full px-7 text-sm font-semibold"
            >
              Ver atendimento no atacado
              <Icon name="arrowRight" className="size-4.5" />
            </Link>
          </div>
        </Container>
      </Section>

      <Section tone="soft" padding="lg">
        <Container size="wide">
          <SectionHeader
            eyebrow="Perguntas frequentes"
            title="Antes de fazer a compra"
            align="left"
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <article key={faq.question} className="border-line bg-surface rounded-2xl border p-6">
                <h2 className="font-display text-mata text-xl">{faq.question}</h2>
                <p className="text-ink-muted mt-3 leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
