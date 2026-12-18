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
import { homeFaqs } from "@/content/home";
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
        mainEntity: homeFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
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
