import { ArrowDown, ArrowUpRight, Check } from "lucide-react";

import { MirrorMark } from "@/components/brand/MirrorMark";
import { Reveal } from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { CONTACT_MAILTO } from "@/lib/contact";
import { cn } from "@/lib/utils";

const assurances = [
  "Sem mensalidade de hospedagem",
  "Preço fixo de criação",
  "Site rápido e responsivo",
];

const tickerItems = ["Sites", "Landing pages", "Identidade visual"];

function HeroTicker() {
  return (
    <div className="mb-7">
      <p className="sr-only">Sites, landing pages e identidade visual</p>
      <div className="hero-ticker overflow-hidden" aria-hidden="true">
        <div className="hero-ticker-track flex w-max text-[0.66rem] font-semibold tracking-[0.2em] text-blue uppercase sm:text-xs">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {tickerItems.map((item) => (
                <li key={item} className="flex items-center whitespace-nowrap">
                  <span>{item}</span>
                  <span className="mx-4 text-sky">•</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[620px] opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 -right-40 size-[540px] rounded-full bg-sky/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        <div className="min-w-0">
          <Reveal>
            <HeroTicker />
            <h1 className="max-w-3xl text-balance font-display text-[2.75rem] leading-[1.04] font-medium tracking-[-0.045em] text-navy sm:text-6xl lg:text-[4.15rem] xl:text-[4.65rem]">
              Seu negócio merece um <em className="font-normal text-blue">site</em> que trabalha por
              você.
            </h1>
          </Reveal>

          <Reveal delay={100}>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              A Effigies Digital cria sites e landing pages profissionais para prestadores de
              serviço que querem ser encontrados, passar confiança e receber contatos de verdade.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={CONTACT_MAILTO} className={cn(buttonVariants({ size: "lg" }), "group")}>
                Pedir orçamento
                <ArrowUpRight
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#trabalhos"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group")}
              >
                Ver trabalhos
                <ArrowDown
                  className="transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <ul className="mt-10 grid gap-3 border-t border-navy/10 pt-7 sm:grid-cols-3">
              {assurances.map((assurance) => (
                <li
                  key={assurance}
                  className="flex items-center gap-2.5 text-xs leading-5 font-medium text-navy"
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-blue">
                    <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {assurance}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={140} className="lg:pl-4">
          <div className="relative mx-auto aspect-[4/4.7] w-full max-w-[460px] overflow-hidden rounded-[2.5rem] border border-navy/10 bg-ink shadow-soft">
            <div
              className="absolute inset-5 rounded-[2rem] border border-navy/10"
              aria-hidden="true"
            />
            <div
              className="absolute top-1/2 left-1/2 size-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky/60"
              aria-hidden="true"
            />
            <div
              className="absolute top-1/2 left-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky/25 blur-2xl"
              aria-hidden="true"
            />
            <p className="absolute top-9 left-9 text-[0.58rem] font-semibold tracking-[0.23em] text-blue uppercase">
              Seu reflexo digital
            </p>
            <span
              className="absolute top-9 right-9 size-2 rounded-full bg-blue"
              aria-hidden="true"
            />
            <MirrorMark
              animated
              decorative={false}
              className="mirror-float absolute top-[42%] left-1/2 h-[52%] w-auto -translate-x-1/2 -translate-y-1/2 md:top-[52%] md:h-[72%]"
            />
            <div className="absolute right-8 bottom-8 left-8 flex items-end justify-between gap-4 border-t border-navy/15 pt-5">
              <p className="max-w-[190px] font-display text-xl leading-6 text-navy">
                Presença que reflete o seu trabalho.
              </p>
              <span className="font-display text-4xl text-blue italic" aria-hidden="true">
                e.
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
