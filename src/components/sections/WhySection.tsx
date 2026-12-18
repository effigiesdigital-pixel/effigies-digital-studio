import { ArrowUpRight, BadgeCheck, Search, Send } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const reasons = [
  {
    icon: Search,
    number: "01",
    title: "Seja encontrado",
    text: "Quem procura no Google ou no Instagram encontra você, não só seu concorrente.",
  },
  {
    icon: BadgeCheck,
    number: "02",
    title: "Passe confiança",
    text: "Um endereço próprio mostra profissionalismo e organiza seus serviços.",
  },
  {
    icon: Send,
    number: "03",
    title: "Receba contatos",
    text: "Um botão que leva o cliente direto até você, sem fricção.",
  },
];

export function WhySection() {
  return (
    <section id="por-que-site" className="py-20 sm:py-24 lg:py-28" aria-labelledby="por-que-titulo">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Por que ter um site"
          title={
            <span id="por-que-titulo">
              Seu trabalho merece ser visto com{" "}
              <em className="font-normal text-blue">outros olhos.</em>
            </span>
          }
          description="Uma presença digital bem cuidada aproxima as pessoas certas e comunica o valor do que você faz — mesmo antes da primeira conversa."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={index * 90}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-navy/10 bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-blue/30 hover:shadow-lift sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-ink text-blue transition-colors group-hover:bg-blue group-hover:text-primary-foreground">
                      <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm text-blue italic">{reason.number}</span>
                  </div>
                  <h3 className="mt-12 text-2xl font-medium tracking-[-0.025em] text-navy">
                    {reason.title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">{reason.text}</p>
                  <ArrowUpRight
                    className="absolute right-7 bottom-7 size-4 text-sky opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
