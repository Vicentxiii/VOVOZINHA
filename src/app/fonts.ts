import localFont from "next/font/local";

/**
 * DM Serif Display Regular — fonte do H1 (`font-display`).
 *
 * Arquivo WOFF2, subset latin, self-hosted. Antes vinha de `next/font/google`;
 * o mesmo arquivo woff2 gerado pelo Next foi trazido para `src/fonts/` para
 * controle explicito de preload, display e fallback com metricas ajustadas.
 * Gerado pelo Next a partir do subset latin do Google Fonts, sem CDN externo.
 * E a unica variante usada: weight 400, sem italico e sem outros subsets.
 */
export const fontDisplay = localFont({
  src: "../fonts/DMSerifDisplay-Regular-latin.woff2",
  display: "swap",
  preload: true,
  weight: "400",
  style: "normal",
  variable: "--font-dm-serif",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

/**
 * Golden Hills Script — fonte manuscrita da identidade.
 *
 * Convertida de TTF (46,3 KB) para WOFF2 (14,6 KB) sem perda visual.
 * Preload desligado: so aparece no manifesto, abaixo da dobra.
 *
 * ATENÇÃO — LICENÇA: o arquivo se chama DEMO. Antes de publicar, confirme
 * a licença comercial com o autor. Enquanto isso, a Kaushan Script
 * (OFL, livre para uso comercial) está no fim da pilha como reserva.
 */
export const fontManuscrita = localFont({
  src: "../fonts/GoldenHills-DEMO.woff2",
  display: "swap",
  preload: false,
  variable: "--font-manuscrita",
  weight: "400",
  style: "normal",
  fallback: ["Kaushan Script", "Segoe Script", "Bradley Hand", "cursive"],
});
