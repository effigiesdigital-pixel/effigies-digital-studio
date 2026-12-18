import { Check } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const points = [
  "Preço fixo pela criação",
  "Sem mensalidade de hospedagem",
  "Alterações combinadas antes",
];

export function PricingSection() {
  return (
    <section
      id="cobranca"
      className="relative overflow-hidden bg-navy py-20 sm:py-24 lg:py-32"
      aria-labelledby="cobranca-titulo"
    >
      <div
        className="pointer-events-none absolute -top-32 -right-32 size-[500px] rounded-full border border-dark-line"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 -right-20 size-[360px] rounded-full border border-dark-line"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <SectionHeading
            dark
            eyebrow="Nosso jeito de cobrar"
            title={
              <span id="cobranca-titulo">
                Acessível, transparente e <em className="font-normal text-sky">sem surpresas.</em>
              </span>
            }
          />
          <Reveal delay={100}>
            <div className="mt-7 max-w-2xl space-y-5 text-base leading-7 text-on-dark-muted">
              <p>
                A Effigies Digital entende o receio de quem quer um site: preços abusivos do mercado
                e mensalidades de hospedagem que nunca acabam.
              </p>
              <p>
                Aqui, o modelo é simples: você paga um preço fixo pela criação do site, sem
                mensalidade de hospedagem. Ajustes e inclusões depois que o site está pronto e
                aprovado podem ter cobrança adicional, combinada antes.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <ul className="space-y-3" aria-label="Condições de criação">
            {points.map((point, index) => (
              <li
                key={point}
                className="flex items-center gap-4 rounded-2xl border border-dark-line bg-primary-foreground/[0.06] p-5 backdrop-blur-sm"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky text-night">
                  <Check className="size-4" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="font-medium text-on-dark">{point}</span>
                <span className="ml-auto font-display text-sm text-sky italic" aria-hidden="true">
                  0{index + 1}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-6 text-on-dark-muted">
            Clareza no combinado. Cuidado em cada entrega.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
