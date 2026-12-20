import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Conversa e briefing",
    text: "Você conta sobre seu negócio, seus serviços e o que precisa comunicar.",
  },
  {
    number: "02",
    title: "Proposta e desenho do site",
    text: "Organizamos o conteúdo e criamos uma proposta visual com a cara da sua marca.",
  },
  {
    number: "03",
    title: "Aprovação com você",
    text: "Você revisa cada detalhe e pede os ajustes combinados antes da publicação.",
  },
  {
    number: "04",
    title: "Publicação no ar",
    text: "Com tudo aprovado, seu site é publicado e fica pronto para receber visitas.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="como-funciona"
      className="py-20 sm:py-24 lg:py-28"
      aria-labelledby="processo-titulo"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Como funciona"
          title={
            <span id="processo-titulo">
              Do primeiro papo ao site <em className="font-normal text-blue">no ar.</em>
            </span>
          }
          description="Um processo próximo e bem explicado, para você saber o que acontece em cada etapa."
        />

        <div className="relative mt-14">
          <div
            className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-sky md:block"
            aria-hidden="true"
          />
          <div
            className="absolute top-7 bottom-8 left-7 w-px bg-sky md:hidden"
            aria-hidden="true"
          />
          <ol className="grid gap-9 md:grid-cols-4 md:gap-6">
            {steps.map((step, index) => (
              <li key={step.number} className="relative">
                <Reveal delay={index * 90}>
                  <div className="flex items-start gap-5 md:block">
                    <div className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border border-sky bg-card font-display text-lg text-blue italic shadow-soft md:mb-8">
                      {step.number}
                    </div>
                    <div className="min-w-0 pt-1.5 md:pt-0">
                      <h3 className="text-xl leading-6 font-medium text-navy">{step.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground md:max-w-[250px]">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
