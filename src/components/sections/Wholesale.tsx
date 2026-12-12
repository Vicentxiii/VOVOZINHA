"use client";

import { useState } from "react";

import { Container } from "@/components/layout/Container";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { contactLinks, siteConfig } from "@/lib/site";

const faqs = [
  {
    question: "Vocês vendem queijo no atacado?",
    answer:
      "Sim. O Laticínio Vovozinha atende varejo em Extrema-MG e fornece queijos e laticínios no atacado. Peça orçamento pelo WhatsApp (35) 99848-0114.",
  },
  {
    question: "Fornecem para mercados fora de Minas?",
    answer:
      "Sim. O fornecimento no atacado atende mercados em todo o Brasil. Para confirmar atendimento, disponibilidade e condições, fale pelo WhatsApp (35) 99848-0114.",
  },
  {
    question: "Como peço orçamento no atacado?",
    answer:
      "Solicite seu orçamento pelo WhatsApp (35) 99848-0114. Informe o tipo de estabelecimento, a região de entrega e os queijos ou laticínios de interesse.",
  },
] as const;

export function Wholesale() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="atacado" tone="wood" padding="lg">
      <Container size="wide">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Atacado para mercados"
              title="Queijos e laticínios para o seu mercado."
              description="Atendemos varejo em Extrema-MG e fornecemos no atacado para mercados em todo o Brasil."
              align="left"
              tone="dark"
            />

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="border-papel/15 bg-papel/8 rounded-2xl border p-5">
                <Icon name="basket" className="text-ouro size-6" />
                <h3 className="mt-4 font-semibold">Quem pode comprar</h3>
                <p className="mt-2 text-sm leading-relaxed text-papel/70">
                  Mercados e estabelecimentos interessados em queijos e laticínios no atacado.
                </p>
              </div>
              <div className="border-papel/15 bg-papel/8 rounded-2xl border p-5">
                <Icon name="cheese" className="text-ouro size-6" />
                <h3 className="mt-4 font-semibold">O que fornecemos</h3>
                <p className="mt-2 text-sm leading-relaxed text-papel/70">
                  Queijos e laticínios. Consulte disponibilidade pelo WhatsApp.
                </p>
              </div>
            </div>

            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ouro text-veu mt-7 inline-flex h-13 items-center justify-center gap-3 rounded-full px-7 text-[0.9375rem] font-semibold transition-colors duration-300 hover:bg-ouro-claro"
            >
              <Icon name="whatsapp" className="size-5" />
              Pedir orçamento no WhatsApp
            </a>
          </div>

          <div className="border-papel/15 bg-papel/10 rounded-3xl border p-5 sm:p-7">
            <h3 className="font-display text-papel text-2xl sm:text-3xl">Perguntas sobre o atacado</h3>
            <div className="mt-5 divide-y divide-papel/15">
              {faqs.map((faq, index) => {
                const open = openIndex === index;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : index)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-5 py-5 text-left font-semibold text-papel"
                    >
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "text-ouro shrink-0 text-2xl leading-none transition-transform",
                          open && "rotate-45",
                        )}
                      >
                        +
                      </span>
                    </button>
                    {open ? (
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-papel/70">{faq.answer}</p>
                    ) : null}
                  </div>
                );
              })}
            </div>
            <p className="border-papel/15 text-papel/55 mt-5 border-t pt-5 text-xs leading-relaxed">
              Pedido mínimo, preços, prazo, frete, transportadora e condições de pagamento são
              confirmados no orçamento pelo WhatsApp {siteConfig.contact.phoneDisplay}.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
