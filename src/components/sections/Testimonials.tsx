"use client";

import Image from "next/image";
import { useState } from "react";

import { Container } from "@/components/layout/Container";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { reviews, googleReviews } from "@/content/home";
import { cn } from "@/lib/utils";
import type { GoogleReview } from "@/types";

/** Cores de avatar no estilo das que o Google usa quando nao ha foto. */
const AVATAR_TONES = [
  "bg-mata text-papel",
  "bg-marinho text-papel",
  "bg-terra text-papel",
  "bg-folha text-papel",
  "bg-madeira text-papel",
  "bg-oliva text-papel",
];

function avatarTone(index: number): string {
  return AVATAR_TONES[index % AVATAR_TONES.length];
}

function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span
      className={cn("text-estrela flex gap-0.5", className)}
      role="img"
      aria-label={`Nota ${rating} de 5`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Icon
          key={index}
          name="star"
          className={cn("size-4", index < rating ? "opacity-100" : "opacity-25")}
        />
      ))}
    </span>
  );
}

function ReviewCard({ review, index }: { review: GoogleReview; index: number }) {
  return (
    <li className="border-line bg-surface shadow-lift flex w-[19rem] shrink-0 flex-col gap-4 rounded-2xl border p-6 sm:w-[24rem]">
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold",
            avatarTone(index),
          )}
        >
          {review.initials}
        </span>

        <div className="min-w-0">
          <p className="text-ink truncate text-[0.9375rem] font-semibold">{review.author}</p>
          <p className="text-ink-subtle mt-0.5 text-[0.8125rem]">
            {review.guideLevel} · {review.guideReviews.toLocaleString("pt-BR")} avaliações ·{" "}
            {review.photos.toLocaleString("pt-BR")} fotos
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <Stars rating={review.rating} />
        <span className="text-ink-subtle text-[0.8125rem]">
          {review.edited ? "Editado " : ""}
          {review.timeAgo}
        </span>
      </div>

      <p className="text-ink-muted text-[0.9375rem] leading-relaxed text-pretty">{review.text}</p>
    </li>
  );
}

/**
 * Carrossel continuo das avaliacoes do Google.
 *
 * O trilho e duplicado e animado de 0 a -50%, o que produz um laco
 * infinito sem JavaScript. Pausa ao passar o mouse. Com
 * prefers-reduced-motion o laco e desligado e vira rolagem horizontal.
 */
export function Testimonials() {
  const [videoStarted, setVideoStarted] = useState(false);

  return (
    <Section id="avaliacoes" tone="default">
      <Container size="wide">
        <SectionHeader
          eyebrow={reviews.eyebrow}
          title={reviews.title}
          description={reviews.description}
        />
      </Container>

      <div className="mt-14 grid gap-10 sm:mt-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-12">
        <div className="fade-x relative overflow-hidden">
          <div className="animate-marquee-lento flex w-max hover:[animation-play-state:paused]">
            {/* primeira passada: visivel e lida por leitores de tela */}
            <ul className="flex shrink-0 gap-5 pr-5">
              {googleReviews.map((review, index) => (
                <ReviewCard key={review.author} review={review} index={index} />
              ))}
            </ul>

            {/* segunda passada: cópia idêntica, invisível, só para fechar o laco */}
            <ul className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
              {googleReviews.map((review, index) => (
                <ReviewCard key={`dup-${review.author}`} review={review} index={index} />
              ))}
            </ul>
          </div>
        </div>

        <figure>
          <div className="shadow-lift relative aspect-video overflow-hidden rounded-2xl border border-ouro/70 bg-marinho">
            {videoStarted ? (
              <iframe
                src="https://player.vimeo.com/video/1254794129?autoplay=1&muted=0&title=0&byline=0&portrait=0&badge=0&controls=1&pip=1&keyboard=1&dnt=1"
                title="Vídeo de apresentação do Laticínio Vovozinha"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setVideoStarted(true)}
                className="group absolute inset-0 h-full w-full cursor-pointer"
                aria-label="Reproduzir vídeo de apresentação do Laticínio Vovozinha"
              >
                <Image
                  src="/images/video-vovozinha-thumbnail.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-marinho/20 transition-colors group-hover:bg-marinho/10" />
                <span className="absolute top-1/2 left-1/2 grid size-18 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-papel/80 bg-papel/95 text-marinho shadow-[0_12px_35px_rgba(13,21,38,0.35)] transition-transform duration-300 group-hover:scale-110">
                  <Icon name="play" className="ml-1 size-7" />
                </span>
              </button>
            )}
          </div>
          <figcaption className="text-ink mt-4 text-center text-base leading-relaxed sm:text-lg lg:text-left">
            Em 2 minutinhos você entende por que somos pioneiros em queijos e laticínios em Extrema.
          </figcaption>
        </figure>
      </div>

      <Container size="wide">
        <div className="mt-10 flex items-center justify-center gap-3 lg:justify-start">
          <Image
            src="/google-logo-icon-symbol-free-png.webp"
            alt="Google"
            width={72}
            height={24}
            sizes="72px"
            className="h-6 w-auto object-contain"
          />
          <p className="text-ink-subtle text-xs leading-relaxed">
            Avaliações e notas conforme exibidas no perfil público do Laticínio&nbsp;Vovozinha
          </p>
        </div>
      </Container>
    </Section>
  );
}
