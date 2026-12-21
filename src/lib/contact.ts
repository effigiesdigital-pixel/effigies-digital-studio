export const CONTACT_EMAIL = "effigiesdigital@gmail.com";
export const QUOTE_SUBJECT = "Quero um orçamento de site";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(QUOTE_SUBJECT)}`;
export const CONTACT_WHATSAPP_NUMBER = "5548998152367";
export const CONTACT_WHATSAPP_LABEL = "(48) 99815-2367";
export const CONTACT_WHATSAPP_URL = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Vim pelo site da Effigies Digital e quero um orçamento.")}`;
export const CONTACT_INSTAGRAM_HANDLE = "@Effigies_Digital";
export const CONTACT_INSTAGRAM_URL = "https://www.instagram.com/effigies_digital/";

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
