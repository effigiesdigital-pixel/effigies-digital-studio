import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { buttonVariants } from "@/components/ui/button";
import { CONTACT_MAILTO } from "@/lib/contact";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Serviços", href: "#servicos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Domínio", href: "#dominio-registro" },
  { label: "Dúvidas", href: "#duvidas" },
  { label: "Contato", href: "#contato" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex h-[4.5rem] items-center justify-between rounded-2xl border border-navy/10 bg-background/90 px-4 shadow-soft backdrop-blur-xl sm:px-6">
          <a
            href="#inicio"
            aria-label="Effigies Digital — voltar ao início"
            onClick={() => setMenuOpen(false)}
          >
            <Logo />
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[0.82rem] font-medium text-navy transition-colors hover:text-blue"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={CONTACT_MAILTO}
              className={cn(buttonVariants({ size: "sm" }), "hidden md:inline-flex")}
            >
              Pedir orçamento
              <ArrowUpRight aria-hidden="true" />
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-navy/15 text-navy transition-colors hover:bg-ink lg:hidden"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id="menu-mobile"
            aria-label="Menu móvel"
            className="absolute inset-x-0 top-[5.25rem] rounded-3xl border border-navy/10 bg-background p-4 shadow-lift lg:hidden"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-4 py-3.5 font-medium text-navy transition-colors hover:bg-ink hover:text-blue"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={CONTACT_MAILTO}
                className={cn(buttonVariants(), "mt-3 w-full")}
                onClick={() => setMenuOpen(false)}
              >
                Pedir orçamento
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
