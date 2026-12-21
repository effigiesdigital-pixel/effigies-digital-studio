import { ArrowUpRight, Check, Globe2, Info, MonitorSmartphone } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DomainStep = {
  number: string;
  title: string;
  text: string;
  href?: string;
};

const steps: DomainStep[] = [
  {
    number: "01",
    title: "Escolha o nome",
    text: "Curto, fácil de falar e de escrever, parecido com o do seu negócio. O nome é único: quem registra primeiro, fica com ele.",
  },
  {
    number: "02",
    title: "Verifique a disponibilidade",
    text: "Consulte o nome desejado no site do Registro.br.",
    href: "https://registro.br",
  },
  {
    number: "03",
    title: "Faça o seu cadastro",
    text: "O domínio fica no seu nome. Dependendo da extensão (.br, .com.br etc.) é pedido CPF ou CNPJ; o próprio Registro.br mostra quais extensões estão disponíveis para o seu cadastro.",
  },
  {
    number: "04",
    title: "Pague o registro direto ao Registro.br",
    text: "O domínio é registrado por um período e precisa ser renovado para continuar seu.",
  },
  {
    number: "05",
    title: "Avise a Effigies Digital",
    text: "Com o domínio registrado, é só apontá-lo para a hospedagem e o endereço do site passa a ser o seu.",
  },
];

const responsibilities = [
  {
    title: "Entre você e o Registro.br",
    icon: Globe2,
    items: [
      "Escolher e registrar o domínio",
      "Ser o titular dos dados",
      "Pagar e renovar no prazo",
      "Manter o e-mail de contato atualizado",
    ],
  },
  {
    title: "Com a Effigies Digital",
    icon: MonitorSmartphone,
    items: [
      "Criar e publicar o site",
      "Conectar o seu domínio ao site depois que ele estiver registrado",
      "Orientar nos passos",
    ],
  },
];

export function DomainRegistrationSection() {
  return (
    <section
      id="dominio-registro"
      className="py-20 sm:py-24 lg:py-28"
      aria-labelledby="dominio-registro-titulo"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Como ter o seu domínio"
          title={
            <span id="dominio-registro-titulo">
              Seu domínio, <em className="font-normal text-blue">no seu nome.</em>
            </span>
          }
          description="O endereço do seu site pode ser só seu. Veja como registrar o domínio de forma segura, direto na fonte."
        />

        <div className="relative mt-14">
          <div
            className="absolute top-6 bottom-6 left-6 w-px bg-sky md:hidden"
            aria-hidden="true"
          />
          <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.number} className="relative pl-16 md:pl-0">
                <Reveal delay={index * 80} className="h-full">
                  <article className="relative flex h-full flex-col rounded-3xl border border-navy/10 bg-card p-5 shadow-soft sm:p-6">
                    <span className="absolute top-0 -left-16 flex size-12 items-center justify-center rounded-full border border-sky bg-card font-display text-base text-blue italic shadow-soft md:static md:mb-5">
                      {step.number}
                    </span>
                    <h3 className="text-xl leading-7 font-medium text-navy">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p>
                    {step.href ? (
                      <div className="mt-auto pt-6">
                        <a
                          href={step.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "w-full sm:w-auto",
                          )}
                          aria-label="Ir para o Registro.br (abre em nova aba)"
                        >
                          Ir para o Registro.br
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-14">
          <div className="rounded-[2rem] border border-navy/10 bg-ink p-5 sm:p-8">
            <h3 className="text-2xl font-medium tracking-[-0.02em] text-navy sm:text-3xl">
              Quem é responsável por quê
            </h3>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {responsibilities.map((group) => {
                const Icon = group.icon;
                return (
                  <section
                    key={group.title}
                    className="rounded-3xl border border-navy/10 bg-card p-6 sm:p-7"
                    aria-label={group.title}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-blue">
                        <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <h4 className="font-display text-xl leading-6 font-medium text-navy">
                        {group.title}
                      </h4>
                    </div>
                    <ul className="mt-6 space-y-4">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
                        >
                          <Check
                            className="mt-1 size-4 shrink-0 text-blue"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-6">
          <div
            role="note"
            className="flex items-start gap-4 rounded-3xl border border-blue/45 bg-ink p-5 sm:p-7"
          >
            <Info className="mt-0.5 size-5 shrink-0 text-blue" aria-hidden="true" />
            <p className="text-sm leading-7 text-navy">
              O registro do domínio é uma relação direta entre você e o Registro.br, a entidade
              responsável pelos domínios .br no Brasil (mantido pelo NIC.br, ligado ao Comitê Gestor
              da Internet, o CGI.br). A Effigies Digital não registra, não paga e não é titular do
              seu domínio: essa parte é entre você e o Registro.br.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
