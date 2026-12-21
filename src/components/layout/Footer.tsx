import { ArrowUpRight } from "lucide-react";

import { Logo } from "@/components/brand/Logo";
import {
  CONTACT_EMAIL,
  CONTACT_INSTAGRAM_HANDLE,
  CONTACT_INSTAGRAM_URL,
  CONTACT_WHATSAPP_LABEL,
  CONTACT_WHATSAPP_URL,
} from "@/lib/contact";

const navigation = [
  { label: "Serviços", href: "#servicos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Domínio", href: "#dominio-registro" },
  { label: "Dúvidas", href: "#duvidas" },
  { label: "Contato", href: "#contato" },
];

export function Footer() {
  return (
    <footer>
      <div className="bg-navy text-on-dark">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_0.7fr_1fr] md:py-20">
          <div>
            <a href="#inicio" aria-label="Effigies Digital — voltar ao início">
              <Logo variant="white" />
            </a>
            <p className="mt-6 max-w-xs font-display text-2xl leading-8 text-on-dark-muted">
              Sites e identidade visual para quem presta serviço.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-sky uppercase">
              Navegação
            </h2>
            <nav aria-label="Navegação do rodapé" className="mt-5 flex flex-col items-start gap-3">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-on-dark-muted transition-colors hover:text-on-dark"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-sky uppercase">
              Contato
            </h2>
            <p className="mt-5 text-sm leading-6 text-on-dark-muted">
              Conte sua ideia. Fale por e-mail, WhatsApp ou Instagram.
            </p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex max-w-full items-center gap-2 text-sm break-all text-on-dark underline decoration-sky/60 underline-offset-4 transition-colors hover:text-sky"
              >
                {CONTACT_EMAIL}
                <ArrowUpRight className="shrink-0" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-2 text-sm break-all text-on-dark underline decoration-sky/60 underline-offset-4 transition-colors hover:text-sky"
              >
                {CONTACT_WHATSAPP_LABEL}
                <ArrowUpRight className="shrink-0" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-2 text-sm break-all text-on-dark underline decoration-sky/60 underline-offset-4 transition-colors hover:text-sky"
              >
                {CONTACT_INSTAGRAM_HANDLE}
                <ArrowUpRight className="shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="h-px bg-sky" aria-hidden="true" />
      <div className="bg-night text-on-dark-muted">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Effigies Digital. Todos os direitos reservados.</p>
          <p>Feito com cuidado em azul e branco.</p>
        </div>
      </div>
    </footer>
  );
}
