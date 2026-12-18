import { profile } from "./profile";

export type LinkIcon = "whatsapp" | "user";

export interface LinkItem {
  label: string;
  /** URL externa completa, ou caminho interno começando com "/". */
  href: string;
  icon: LinkIcon;
}

/** Botões da página inicial, na ordem em que aparecem. */
export const links: LinkItem[] = [
  { label: "Fale comigo no WhatsApp", href: profile.whatsappUrl, icon: "whatsapp" },
  { label: "Quem sou eu", href: "/sobre", icon: "user" },
];
