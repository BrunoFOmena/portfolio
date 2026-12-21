import type { ImageMetadata } from "astro";
import agenda from "../assets/projetos/alvora-odonto/agenda-do-dia.webp";
import financeiro from "../assets/projetos/alvora-odonto/financeiro.webp";
import odontograma from "../assets/projetos/alvora-odonto/odontograma.webp";
import orcamentos from "../assets/projetos/alvora-odonto/orcamentos.webp";
import painel from "../assets/projetos/alvora-odonto/painel-de-analises.webp";
import prontuario from "../assets/projetos/alvora-odonto/prontuario.webp";
import recepcao from "../assets/projetos/alvora-odonto/recepcao.webp";
import relacionamento from "../assets/projetos/alvora-odonto/relacionamento.webp";
import f360Campanhas from "../assets/projetos/face360/campanhas.webp";
import f360Inativos from "../assets/projetos/face360/clientes-inativos.webp";
import f360Conversa from "../assets/projetos/face360/conversa-whatsapp.webp";
import f360Dashboard from "../assets/projetos/face360/dashboard.webp";
import f360Ficha from "../assets/projetos/face360/ficha-do-cliente.webp";
import f360NovaCampanha from "../assets/projetos/face360/nova-campanha.webp";
import f360Recuperacoes from "../assets/projetos/face360/recuperacoes.webp";
import f360Relatorios from "../assets/projetos/face360/relatorios.webp";

export interface Project {
  /** Usado na âncora (/projetos#slug) e na pasta das mídias em public/projetos. */
  slug: string;
  name: string;
  category: string;
  description: string;
  screens: { image: ImageMetadata; title: string; text: string }[];
}

/** Projetos na ordem em que aparecem. */
export const projects: Project[] = [
  {
    slug: "alvora-odonto",
    name: "Alvora Odonto",
    category: "Sistema de gestão para clínicas odontológicas",
    description:
      "Agenda, prontuário, orçamentos e financeiro da clínica em um só lugar, do agendamento do paciente ao dinheiro no caixa.",
    screens: [
      {
        image: painel,
        title: "Painel de análises",
        text: "Receita, ticket médio e faltas, comparados com o período anterior.",
      },
      {
        image: agenda,
        title: "Agenda do dia",
        text: "Todos os dentistas lado a lado, com lista de espera para encaixes.",
      },
      {
        image: recepcao,
        title: "Recepção",
        text: "Quem chegou, quem está em atendimento e o que falta receber hoje.",
      },
      {
        image: odontograma,
        title: "Odontograma",
        text: "Cada dente e cada face registrados na ficha do paciente.",
      },
      {
        image: prontuario,
        title: "Prontuário",
        text: "Evolução clínica em linha do tempo, assinada pelo profissional.",
      },
      {
        image: orcamentos,
        title: "Orçamentos",
        text: "Funil de aprovação, motivos de recusa e aviso de quem ficou sem retorno.",
      },
      {
        image: financeiro,
        title: "Financeiro",
        text: "Contas a pagar e a receber, fluxo de caixa e resultado do mês.",
      },
      {
        image: relacionamento,
        title: "Satisfação dos pacientes",
        text: "Nota de satisfação (NPS) geral e por profissional.",
      },
    ],
  },
  {
    slug: "face360",
    name: "FACE360",
    category: "Sistema de recuperação de clientes para clínicas de estética",
    description:
      "Encontra quem deixou de voltar, chama pelo WhatsApp e mostra quanto dinheiro cada campanha trouxe de volta.",
    screens: [
      {
        image: f360Dashboard,
        title: "Dashboard",
        text: "Quanto a clínica recuperou no mês e quais clientes pedem atenção hoje.",
      },
      {
        image: f360Inativos,
        title: "Clientes para recuperar",
        text: "Quem passou do prazo de retorno, em ordem de prioridade.",
      },
      {
        image: f360Campanhas,
        title: "Campanhas",
        text: "Cada campanha com respostas, agendamentos e receita recuperada.",
      },
      {
        image: f360NovaCampanha,
        title: "Nova campanha",
        text: "Escolha o público e veja na hora quantos clientes vão receber.",
      },
      {
        image: f360Conversa,
        title: "Conversas do WhatsApp",
        text: "As respostas dos clientes chegam em um só lugar, prontas para agendar.",
      },
      {
        image: f360Recuperacoes,
        title: "Recuperações",
        text: "Do primeiro contato ao valor recebido, etapa por etapa.",
      },
      {
        image: f360Ficha,
        title: "Ficha do cliente",
        text: "Atendimentos, mensagens e autorizações em uma linha do tempo.",
      },
      {
        image: f360Relatorios,
        title: "Relatórios",
        text: "Quais campanhas trouxeram clientes de volta e quanto renderam.",
      },
    ],
  },
];
