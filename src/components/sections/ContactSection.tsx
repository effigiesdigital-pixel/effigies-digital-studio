import { ArrowUpRight, Instagram, Mail, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Reveal } from "@/components/Reveal";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  buildContactMailto,
  CONTACT_EMAIL,
  CONTACT_INSTAGRAM_HANDLE,
  CONTACT_INSTAGRAM_URL,
  CONTACT_MAILTO,
  CONTACT_WHATSAPP_URL,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const mailto = buildContactMailto({
      name: String(form.get("nome") ?? ""),
      email: String(form.get("email") ?? ""),
      about: String(form.get("sobre") ?? ""),
    });

    setPrepared(true);
    window.location.href = mailto;
  }

  return (
    <section
      id="contato"
      className="bg-ink px-3 py-3 sm:px-5 sm:py-5"
      aria-labelledby="contato-titulo"
    >
      <div className="mx-auto grid max-w-[1400px] overflow-hidden rounded-[2rem] bg-card shadow-soft lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="relative overflow-hidden bg-navy p-7 sm:p-12 lg:p-16">
          <div
            className="pointer-events-none absolute -right-28 -bottom-28 size-80 rounded-full border border-dark-line"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full border border-dark-line"
            aria-hidden="true"
          />
          <div className="relative">
            <p className="text-[0.68rem] font-semibold tracking-[0.22em] text-sky uppercase">
              Vamos conversar
            </p>
            <h2
              id="contato-titulo"
              className="mt-6 text-balance font-display text-4xl leading-[1.08] font-medium tracking-[-0.035em] text-on-dark sm:text-5xl"
            >
              Vamos tirar seu negócio <em className="font-normal text-sky">do papel?</em>
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-on-dark-muted">
              Conte o que você faz e o que imagina para sua presença digital. A primeira conversa é
              simples, humana e sem compromisso.
            </p>
            <a
              href={CONTACT_MAILTO}
              className={cn(buttonVariants({ variant: "light", size: "lg" }), "group mt-9")}
            >
              <Mail aria-hidden="true" />
              Enviar e-mail
              <ArrowUpRight
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 block w-fit text-sm break-all text-on-dark-muted underline decoration-sky/50 underline-offset-4 transition-colors hover:text-on-dark"
            >
              {CONTACT_EMAIL}
            </a>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "w-full border-sky/60 text-on-dark hover:border-sky hover:bg-on-dark/10 hover:text-on-dark sm:w-auto",
                )}
              >
                <MessageCircle aria-hidden="true" />
                Chamar no WhatsApp
              </a>
              <a
                href={CONTACT_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "w-full border-sky/60 text-on-dark hover:border-sky hover:bg-on-dark/10 hover:text-on-dark sm:w-auto",
                )}
              >
                <Instagram aria-hidden="true" />
                Instagram {CONTACT_INSTAGRAM_HANDLE}
              </a>
            </div>
            <p className="mt-8 text-sm text-on-dark-muted">
              ou chame no direct do nosso{" "}
              <a
                href={CONTACT_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-dark underline decoration-sky/50 underline-offset-4 transition-colors hover:text-sky"
              >
                Instagram
              </a>
              .
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} className="p-7 sm:p-12 lg:p-16">
          <div className="max-w-xl">
            <h3 className="text-3xl font-medium tracking-[-0.025em] text-navy">
              Prefere escrever por aqui?
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Preencha os campos e abra a mensagem pronta no seu aplicativo de e-mail.
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="nome" className="text-navy">
                  Nome
                </Label>
                <Input
                  id="nome"
                  name="nome"
                  autoComplete="name"
                  required
                  placeholder="Como você se chama?"
                  className="h-12 rounded-xl border-navy/15 bg-background px-4 text-navy placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-blue"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-navy">
                  E-mail
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="voce@exemplo.com"
                  className="h-12 rounded-xl border-navy/15 bg-background px-4 text-navy placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-blue"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sobre" className="text-navy">
                  Conte sobre seu negócio
                </Label>
                <Textarea
                  id="sobre"
                  name="sobre"
                  required
                  rows={5}
                  placeholder="O que você faz e como imagina seu site?"
                  className="resize-none rounded-xl border-navy/15 bg-background px-4 py-3 text-navy placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-blue"
                />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Preparar mensagem
                <Send aria-hidden="true" />
              </Button>
              <p className="text-xs leading-5 text-muted-foreground">
                Nada é salvo neste site: a mensagem segue pelo seu próprio aplicativo de e-mail.
              </p>
              <p aria-live="polite" className="text-sm font-medium text-blue">
                {prepared ? "Mensagem preparada. Se nada abrir, use o botão “Enviar e-mail”." : ""}
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
