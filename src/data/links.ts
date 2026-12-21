import type { IconName } from "../components/Icon.astro";
import { profile } from "./profile";

export interface LinkItem {
  label: string;
  /** URL externa completa, ou caminho interno começando com "/". */
  href: string;
  icon: IconName;
}

/** Botões da página inicial, na ordem em que aparecem. */
export const links: LinkItem[] = [
  { label: "Fale comigo no WhatsApp", href: profile.whatsappUrl, icon: "whatsapp" },
  { label: "Projetos", href: "/projetos", icon: "projects" },
  { label: "Quem sou eu", href: "/sobre", icon: "user" },
];
