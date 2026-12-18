import { Globe2, House, LockKeyhole, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function DomainSection() {
  const [customDomain, setCustomDomain] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => setCustomDomain((current) => !current), 2800);
    return () => window.clearInterval(interval);
  }, [playing]);

  return (
    <section
      id="dominio"
      className="bg-ink py-20 sm:py-24 lg:py-28"
      aria-labelledby="dominio-titulo"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Sem tecniquês"
            title={
              <span id="dominio-titulo">
                Domínio e hospedagem, <em className="font-normal text-blue">sem mistério.</em>
              </span>
            }
          />
          <Reveal delay={100}>
            <div className="mt-8 space-y-6 text-base leading-7 text-muted-foreground">
              <div className="flex gap-4">
                <Globe2
                  className="mt-1 size-5 shrink-0 text-blue"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-semibold text-navy">Domínio é o endereço</strong> que as
                  pessoas digitam para chegar até você, como seunegocio.com.br.
                </p>
              </div>
              <div className="flex gap-4">
                <House
                  className="mt-1 size-5 shrink-0 text-blue"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-semibold text-navy">Hospedagem é a casa</strong> onde o
                  site fica guardado para poder ser acessado a qualquer momento.
                </p>
              </div>
              <p>
                A Effigies Digital publica os sites na{" "}
                <strong className="font-semibold text-navy">Netlify</strong>. Por isso, sem um
                domínio próprio, o endereço termina em “.netlify.app”. Quando você registra o
                próprio domínio, ele é conectado à hospedagem e esse complemento some.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="rounded-[2rem] border border-navy/10 bg-card p-5 shadow-soft sm:p-8">
            <div className="rounded-2xl border border-navy/10 bg-background p-4 sm:p-6">
              <div className="mb-5 flex gap-1.5" aria-hidden="true">
                <span className="size-2 rounded-full bg-sky" />
                <span className="size-2 rounded-full bg-sky/60" />
                <span className="size-2 rounded-full bg-sky/30" />
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-navy/10 bg-ink px-4 py-4">
                <LockKeyhole className="size-4 shrink-0 text-blue" aria-hidden="true" />
                <span
                  className="min-w-0 flex-1 truncate font-mono text-xs text-navy sm:text-sm"
                  key={customDomain ? "proprio" : "netlify"}
                >
                  <span className="address-text">
                    {customDomain ? "seunegocio.com.br" : "seunegocio.netlify.app"}
                  </span>
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[0.6rem] font-semibold tracking-[0.16em] text-blue uppercase">
                    {customDomain ? "Seu endereço próprio" : "Hospedagem Netlify"}
                  </p>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {customDomain ? "Mais curto, mais sua cara." : "Para começar sem complicação."}
                  </p>
                </div>
                <span className="font-display text-3xl text-sky italic" aria-hidden="true">
                  www
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPlaying((current) => !current)}
              className="mt-5 inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-ink hover:text-navy"
            >
              {playing ? (
                <Pause className="size-3.5" aria-hidden="true" />
              ) : (
                <Play className="size-3.5" aria-hidden="true" />
              )}
              {playing ? "Pausar animação" : "Retomar animação"}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
