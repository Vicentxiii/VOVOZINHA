import type { Metadata } from "next";

import { mapsLinks, SITE_URL, siteConfig } from "@/lib/site";

export function buildStoreSchema({
  id,
  description,
}: {
  id: string;
  description: string;
}) {
  return {
    "@type": "Store",
    "@id": id,
    name: siteConfig.name,
    description,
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
    hasMap: mapsLinks.place,
  };
}

/**
 * Blocos de metadata reutilizaveis.
 *
 * O layout raiz ja exporta o metadata completo da home. Estas funcoes servem
 * para paginas futuras: espelham o padrao sem repetir campos.
 *
 * Atencao: no App Router o merge de metadata e raso — um `openGraph`
 * declarado no filho substitui inteiro o do pai, nao mescla campo a campo.
 * Por isso o `openGraph` e montado aqui completo.
 */
export function buildPageMetadata({
  title,
  description = siteConfig.seo.description,
  path = "/",
  noIndex = false,
}: {
  title: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: path,
      siteName: siteConfig.name,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
