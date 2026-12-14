import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { hero } from "@/content/home";
import { blurFor } from "@/lib/blur";

/**
 * Hero em tela cheia sobre a fotografia da Vovóznha.
 *
 * Estrutura da referência:
 *   fundo  -> foto real, veu escuro a esquerda
 *   topo   -> eyebrow, titulo em duas linhas, descricao, dois botoes
 * O header fica por cima, transparente (ver components/layout/Header.tsx).
 */
export function Hero() {
  return (
    <section
      id="top"
      className="bg-veu relative isolate flex min-h-svh flex-col justify-end overflow-hidden"
    >
      {/* Fotografia de fundo */}
      <Image
        src={hero.photo.src ?? "/images/hero.webp"}
        alt={hero.photo.alt}
        fill
        sizes="100vw"
        quality={90}
        /* Next 16: `priority` esta depreciado; eager + high priority marca o LCP. */
        loading="eager"
        fetchPriority="high"
        decoding="async"
        placeholder="blur"
        blurDataURL={blurFor("/images/hero.webp")}
        className="absolute inset-0 -z-10 object-cover [object-position:77%_center] sm:[object-position:74%_center] md:object-center"
      />
      <div aria-hidden="true" className="hero-scrim absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-top-scrim absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.07] mix-blend-overlay"
      />

      <Container
        size="wide"
        className="relative w-full pt-24 pb-28 sm:pt-32 sm:pb-28 md:pb-20 lg:pb-24"
      >
        <div className="max-w-2xl">
          <p className="text-ouro animate-fade-up flex items-center gap-3 text-[0.8125rem] font-semibold tracking-[0.34em] uppercase [animation-delay:60ms]">
            {hero.eyebrow}
          </p>

          {/* Sem fade-up: o H1 e o LCP, precisa pintar no primeiro paint. */}
          <h1 className="font-display text-creme mt-4 text-[2.125rem] leading-[1.04] text-balance sm:mt-6 sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="animate-fade-up text-papel/85 mt-5 max-w-lg text-base leading-relaxed [animation-delay:220ms] sm:mt-6 sm:text-lg">
            {hero.description}
          </p>

          <div className="animate-fade-up mt-6 flex flex-col gap-3 [animation-delay:300ms] sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={hero.primaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ouro text-veu hover:bg-ouro-claro inline-flex h-13 items-center justify-center gap-3 rounded-full px-7 text-[0.9375rem] font-semibold transition-colors duration-300"
            >
              <Icon name="whatsapp" className="size-5" />
              {hero.primaryCta.label}
              <Icon name="arrowRight" className="size-4.5" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="border-papel/45 text-papel hover:border-papel hover:bg-papel/10 inline-flex h-13 items-center justify-center gap-2.5 rounded-full border px-7 text-[0.9375rem] font-semibold transition-colors duration-300"
            >
              <Icon name="mapPin" className="size-5" />
              {hero.secondaryCta.label}
            </a>
          </div>

          <div className="animate-fade-up mt-2 flex items-center gap-2 [animation-delay:360ms] sm:mt-5 sm:gap-2.5">
            <span
              className="text-estrela flex shrink-0 gap-0.5"
              role="img"
              aria-label="5 estrelas no Google"
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Icon key={index} name="star" className="size-3.5 sm:size-4" />
              ))}
            </span>
            <p className="text-papel/80 text-xs whitespace-nowrap sm:text-sm">
              4,6 no Google · 1.975 avaliações
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
