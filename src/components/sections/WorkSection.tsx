import { ArrowUpRight, Globe2 } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const projects = [
  {
    name: "Josi Piercer",
    description: "Estúdio de piercing em Araranguá-SC",
    url: "https://josipiercer.netlify.app/",
    address: "josipiercer.netlify.app",
    style: "josi",
  },
  {
    name: "Stella Piercer Studio",
    description: "Estúdio de piercing",
    url: "https://stella-piercer-studio.netlify.app/",
    address: "stella-piercer-studio.netlify.app",
    style: "stella",
  },
  {
    name: "Ana Maciel",
    description: "Body piercing com joalheria em titânio, em Porto Velho-RO",
    url: "https://ana-maciel-piercer.netlify.app/",
    address: "ana-maciel-piercer.netlify.app",
    style: "ana",
  },
];

export function WorkSection() {
  return (
    <section id="trabalhos" className="py-20 sm:py-24 lg:py-28" aria-labelledby="trabalhos-titulo">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Trabalhos selecionados"
          title={
            <span id="trabalhos-titulo">
              Sites que já estão <em className="font-normal text-blue">no ar.</em>
            </span>
          }
          description="Projetos reais, cada um com sua própria personalidade e uma experiência pensada para transformar visitas em conversas."
        />

        <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.url} delay={index * 100} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-card shadow-soft transition-shadow duration-300 hover:shadow-lift">
                <div
                  className={cn(
                    "relative flex h-[350px] shrink-0 flex-col justify-between overflow-hidden p-7 sm:p-9 md:p-7",
                    project.style === "josi" && "bg-navy text-on-dark",
                    project.style === "stella" && "bg-blue text-on-dark",
                    project.style === "ana" &&
                      "bg-linear-to-br from-blue via-navy to-night text-on-dark",
                  )}
                >
                  <div
                    className="absolute -top-20 -right-20 size-64 rounded-full border border-sky/35"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute -top-8 -right-8 size-40 rounded-full border border-sky/35"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute right-10 bottom-20 size-32 rounded-full bg-sky/20 blur-2xl"
                    aria-hidden="true"
                  />

                  <div className="relative flex items-center justify-between text-[0.58rem] font-semibold tracking-[0.2em] text-sky uppercase">
                    <span>Website</span>
                    <span>0{index + 1}</span>
                  </div>

                  <div className="relative my-auto py-8">
                    {project.style === "josi" && (
                      <p className="font-display text-5xl leading-[0.95] font-normal tracking-[-0.05em] sm:text-6xl md:text-[2.6rem] lg:text-5xl xl:text-[2.6rem] 2xl:text-[3rem]">
                        Josi <em className="text-sky">Piercer</em>
                      </p>
                    )}
                    {project.style === "stella" && (
                      <p className="font-display text-5xl leading-[0.95] font-normal tracking-[-0.05em] sm:text-6xl md:text-[2.6rem] lg:text-5xl xl:text-[2.6rem] 2xl:text-[3rem]">
                        STELLA
                        <span className="mt-3 block font-sans text-xs font-medium tracking-[0.48em] text-sky">
                          PIERCER STUDIO
                        </span>
                      </p>
                    )}
                    {project.style === "ana" && (
                      <p className="font-display text-5xl leading-[0.95] font-normal tracking-[-0.05em] sm:text-6xl md:text-[2.6rem] lg:text-5xl xl:text-[2.6rem] 2xl:text-[3rem]">
                        Ana <em className="text-sky">Maciel</em>
                        <span className="mt-4 block font-sans text-[0.62rem] font-medium tracking-[0.32em] text-sky">
                          BODY PIERCING
                        </span>
                      </p>
                    )}
                  </div>

                  <div className="relative flex min-w-0 items-center gap-2 rounded-full border border-sky/30 bg-night/20 px-4 py-3 text-xs text-on-dark-muted backdrop-blur-sm">
                    <Globe2 className="size-4 shrink-0 text-sky" aria-hidden="true" />
                    <span className="truncate">{project.address}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col items-start gap-5 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8 md:flex-col md:items-start md:p-7">
                  <div>
                    <h3 className="text-2xl font-medium text-navy">{project.name}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{project.description}</p>
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "mt-auto shrink-0 sm:mt-0 md:mt-auto",
                    )}
                    aria-label={`Visitar site ${project.name} (abre em nova aba)`}
                  >
                    Visitar site
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <div className="mb-6 flex items-center gap-4">
            <h3 className="shrink-0 font-sans text-xs font-semibold tracking-[0.18em] text-navy uppercase">
              Identidade visual — casos conceito
            </h3>
            <div className="h-px flex-1 bg-navy/10" aria-hidden="true" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <article className="relative overflow-hidden rounded-3xl border border-navy/10 bg-ink p-7 sm:p-8">
              <span className="absolute top-5 right-5 rounded-full border border-navy/10 bg-card px-3 py-1 text-[0.6rem] font-semibold tracking-[0.12em] text-blue uppercase">
                Conceito
              </span>
              <p className="font-display text-4xl tracking-[0.08em] text-navy">SEDA</p>
              <p className="mt-1 text-[0.6rem] font-semibold tracking-[0.48em] text-blue">STUDIO</p>
              <p className="mt-8 text-sm text-muted-foreground">
                Identidade conceitual para estúdio de depilação.
              </p>
            </article>
            <article className="relative overflow-hidden rounded-3xl border border-navy/10 bg-ink p-7 sm:p-8">
              <span className="absolute top-5 right-5 rounded-full border border-navy/10 bg-card px-3 py-1 text-[0.6rem] font-semibold tracking-[0.12em] text-blue uppercase">
                Conceito
              </span>
              <div className="flex items-center gap-4">
                <span className="flex size-12 items-center justify-center rounded-full border border-blue font-display text-xl text-blue italic">
                  HB
                </span>
                <div>
                  <p className="font-display text-2xl text-navy">Helena Bastos</p>
                  <p className="mt-1 text-[0.55rem] font-semibold tracking-[0.28em] text-blue uppercase">
                    Advocacia
                  </p>
                </div>
              </div>
              <p className="mt-8 text-sm text-muted-foreground">
                Identidade conceitual para escritório de advocacia.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
