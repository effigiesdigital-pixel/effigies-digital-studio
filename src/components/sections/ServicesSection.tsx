import { Fingerprint, MonitorSmartphone, MousePointerClick } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const services = [
  {
    icon: MonitorSmartphone,
    label: "Presença completa",
    title: "Sites institucionais",
    text: "Apresentam seu negócio, serviços e contato em um só lugar.",
  },
  {
    icon: MousePointerClick,
    label: "Foco em ação",
    title: "Landing pages",
    text: "Uma página focada em uma única ação, ideal para divulgar um serviço ou campanha.",
  },
  {
    icon: Fingerprint,
    label: "Cara de marca",
    title: "Identidade visual",
    text: "Logo, cores e tipografia para o seu negócio ter cara de marca.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="servicos"
      className="bg-ink py-20 sm:py-24 lg:py-28"
      aria-labelledby="servicos-titulo"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Serviços"
          title={
            <span id="servicos-titulo">
              Tudo para sua marca <em className="font-normal text-blue">existir bem</em> no digital.
            </span>
          }
          description="Design com intenção, navegação simples e uma apresentação à altura da qualidade do seu serviço."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 90}>
                <article className="group h-full rounded-3xl border border-navy/10 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-9">
                  <div className="flex h-36 items-center justify-center rounded-2xl bg-ink">
                    <Icon
                      className="size-14 text-blue transition-transform duration-300 group-hover:scale-105"
                      strokeWidth={1.15}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-8 text-[0.65rem] font-semibold tracking-[0.18em] text-blue uppercase">
                    {service.label}
                  </p>
                  <h3 className="mt-3 text-[1.7rem] font-medium tracking-[-0.025em] text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">{service.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
