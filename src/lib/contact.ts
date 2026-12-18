export const CONTACT_EMAIL = "effigiesdigital@gmail.com";
export const QUOTE_SUBJECT = "Quero um orçamento de site";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(QUOTE_SUBJECT)}`;

export type ContactMessage = {
  name: string;
  email: string;
  about: string;
};

export function buildContactMailto(message: ContactMessage) {
  const subject = `Orçamento de site — ${message.name.trim()}`;
  const body = [
    `Nome: ${message.name.trim()}`,
    `E-mail: ${message.email.trim()}`,
    "",
    "Sobre o negócio:",
    message.about.trim(),
  ].join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
