import { Categories } from "@/components/sections/Categories";
import { CheeseRoute } from "@/components/sections/CheeseRoute";
import { Experience } from "@/components/sections/Experience";
import { Family } from "@/components/sections/Family";
import { FinalCta } from "@/components/sections/FinalCta";
import { Flavors } from "@/components/sections/Flavors";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Testimonials } from "@/components/sections/Testimonials";
import { Visit } from "@/components/sections/Visit";
import { Wholesale } from "@/components/sections/Wholesale";
import { SITE_URL, siteConfig } from "@/lib/site";

/**
 * Jornada da landing, na ordem do briefing:
 * DESCOBRIR -> DESEJAR -> CONFIAR -> VISITAR
 *
 * Esta pagina apenas orquestra as sections. Todo texto e dado visual
 * vem de `src/content` e `src/lib/site.ts`.
 */
export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": `${SITE_URL}/#store`,
        name: siteConfig.name,
        description:
          "Loja da fábrica em Extrema-MG, aberta ao público para comprar queijos e laticínios no varejo. Também fornece queijo de Minas e laticínios no atacado para mercados em todo o Brasil.",
        url: SITE_URL,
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
          ratingValue: siteConfig.rating.score,
          reviewCount: siteConfig.rating.reviews,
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
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: siteConfig.name,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Vocês vendem queijo no atacado?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sim. O Laticínio Vovozinha atende varejo em Extrema-MG e fornece queijos e laticínios no atacado. Peça orçamento pelo WhatsApp (35) 99848-0114.",
            },
          },
          {
            "@type": "Question",
            name: "Fornecem para mercados fora de Minas?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sim. O fornecimento no atacado atende mercados em todo o Brasil. Para confirmar atendimento, disponibilidade e condições, fale pelo WhatsApp (35) 99848-0114.",
            },
          },
          {
            "@type": "Question",
            name: "Como peço orçamento no atacado?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Solicite seu orçamento pelo WhatsApp (35) 99848-0114. Informe o tipo de estabelecimento, a região de entrega e os queijos ou laticínios de interesse.",
            },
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
      <Hero />
      <Categories />
      <Testimonials />
      <Wholesale />
      <Experience />
      <Manifesto />
      <Flavors />
      <Family />
      <CheeseRoute />
      <Gallery />
      <FinalCta />
      <Visit />
    </>
  );
}
