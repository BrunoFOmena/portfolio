import type { ImageMetadata } from "astro";

/**
 * Dados do perfil. Edite aqui para mudar nome, bio, foto e contato.
 * Os itens marcados com TODO ainda são provisórios.
 */

/** Número no formato internacional, só dígitos: 55 + DDD + número. */
const WHATSAPP_NUMBER = "5500000000000"; // TODO: seu número
const WHATSAPP_MESSAGE = "Olá! Vim pelo seu portfólio.";

export const profile = {
  name: "Bruno", // TODO: nome completo
  bio: "Desenvolvedor",
  /** Para usar uma foto: salve em src/assets/foto.jpg e troque por `import foto from "../assets/foto.jpg"`. */
  photo: undefined as ImageMetadata | undefined,
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
};
