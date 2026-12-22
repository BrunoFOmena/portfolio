import avatar from "../assets/avatar.jpg";

/** Dados do perfil. Edite aqui para mudar nome, bio, foto e contatos. */

/** Número no formato internacional, só dígitos: 55 + DDD + número. */
const WHATSAPP_NUMBER = "5582991142730";

/** Link do WhatsApp com uma mensagem já escrita. */
export function whatsappLink(message = "Olá! Vim pelo seu portfólio."): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const profile = {
  name: "Bruno Feliciano de Omena",
  shortName: "Bruno",
  bio: "Dashboards e dados para você faturar mais",
  avatar,
  githubUrl: "https://github.com/BrunoFOmena",
  whatsappUrl: whatsappLink(),
};
