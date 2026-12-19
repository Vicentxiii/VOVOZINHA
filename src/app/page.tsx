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
import { buildStoreSchema } from "@/lib/seo";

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
      buildStoreSchema({
        id: `${SITE_URL}/#store`,
        description:
          "Loja da fábrica em Extrema-MG, aberta ao público para comprar queijos e laticínios no varejo. Também fornece queijo de Minas e laticínios no atacado para mercados em todo o Brasil.",
      }),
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
