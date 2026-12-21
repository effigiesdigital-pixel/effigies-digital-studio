import { describe, expect, it } from "vitest";

import {
  buildContactMailto,
  CONTACT_EMAIL,
  CONTACT_INSTAGRAM_URL,
  CONTACT_MAILTO,
  CONTACT_WHATSAPP_URL,
} from "@/lib/contact";

describe("contato por e-mail", () => {
  it("usa o assunto de orçamento no botão principal", () => {
    const url = new URL(CONTACT_MAILTO);

    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe(CONTACT_EMAIL);
    expect(url.searchParams.get("subject")).toBe("Quero um orçamento de site");
  });

  it("prepara a mensagem com os dados preenchidos e o destinatário correto", () => {
    const url = new URL(
      buildContactMailto({
        name: "Ana",
        email: "ana@exemplo.com",
        about: "Atendo como designer de sobrancelhas.",
      }),
    );

    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe(CONTACT_EMAIL);
    expect(url.searchParams.get("subject")).toBe("Orçamento de site — Ana");
    expect(url.searchParams.get("body")).toBe(
      "Nome: Ana\nE-mail: ana@exemplo.com\n\nSobre o negócio:\nAtendo como designer de sobrancelhas.",
    );
  });
});

describe("canais oficiais de contato", () => {
  it("usa o número oficial na URL do WhatsApp", () => {
    expect(CONTACT_WHATSAPP_URL.startsWith("https://wa.me/5548998152367")).toBe(true);
  });

  it("aponta para o perfil oficial da Effigies Digital no Instagram", () => {
    expect(CONTACT_INSTAGRAM_URL).toBe("https://www.instagram.com/effigies_digital/");
  });
});
