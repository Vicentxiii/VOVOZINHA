import type { Metadata, Viewport } from "next";
import { Kaushan_Script, Manrope } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBar } from "@/components/layout/MobileBar";
import { fontDisplay, fontManuscrita } from "@/app/fonts";
import { SITE_URL, siteConfig } from "@/lib/site";

import "./globals.css";

// Corpo e manuscrita de reserva nao disputam banda com a fonte do H1.
const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-manrope",
  fallback: ["system-ui", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

const description = siteConfig.seo.description;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.shortName}`,
  },
  description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.seo.keywords],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "food",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: `${SITE_URL}/`,
    siteName: siteConfig.name,
    title: siteConfig.seo.title,
    description,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — queijos artesanais em Extrema, Minas Gerais`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description,
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: siteConfig.themeColor },
    { media: "(prefers-color-scheme: dark)", color: "#171a16" },
  ],
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

/** Dados estruturados do estabelecimento (schema.org LocalBusiness). */
const kaushan = Kaushan_Script({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-script",
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": `${SITE_URL}/#store`,
      name: siteConfig.name,
      description,
      url: `${SITE_URL}/`,
      telephone: siteConfig.contact.phoneDisplay,
      image: `${SITE_URL}/opengraph-image`,
      priceRange: "$$",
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
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: siteConfig.hours.opens,
        closes: siteConfig.hours.closes,
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${siteConfig.name}, ${siteConfig.address.street}, ${siteConfig.address.city} - ${siteConfig.address.state}`,
      )}`,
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

export default function RootLayout(props: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.locale}
      className={`${manrope.variable} ${fontDisplay.variable} ${kaushan.variable} ${fontManuscrita.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-canvas text-ink antialiased">
        <script
          type="application/ld+json"
          // Schema.org gerado no servidor a partir da configuracao central.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <a
          href="#conteudo"
          className="focus:bg-mata focus:text-papel sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:h-auto focus:w-auto focus:rounded-full focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:[clip:auto]"
        >
          Pular para o conteúdo
        </a>

        <div className="flex min-h-dvh flex-col">
          <Header />
          {/* Espaco reservado para a barra fixa inferior do mobile. */}
          <main id="conteudo" className="flex-1 pb-20 md:pb-0">
            {props.children}
          </main>
          <Footer />
        </div>

        <MobileBar />
      </body>
    </html>
  );
}
