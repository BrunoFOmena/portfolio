/** Conteúdo da página "Quem sou eu". */

export const services = [
  {
    slug: "/diagnostico",
    title: "Diagnóstico de faturamento",
    text: "Analiso os dados do seu negócio e entrego as falhas que estão custando dinheiro, em ordem de impacto.",
  },
  {
    slug: "/dashboards",
    title: "Dashboards",
    text: "Os números que importam em uma tela só, para decidir com dados e não com achismo.",
  },
  {
    slug: "/ferramentas",
    title: "Ferramentas de análise",
    text: "Sob medida para o seu negócio: cruzam vendas, clientes e custos e mostram o que precisa de atenção.",
  },
  {
    slug: "/integracoes",
    title: "Integração de dados",
    text: "Junto o que está espalhado em planilhas, sistema, WhatsApp e pagamentos em um lugar só.",
  },
  {
    slug: "/automacoes",
    title: "Automações",
    text: "Corrigem as falhas encontradas: recuperam clientes, cobram follow-up e acabam com o trabalho manual.",
  },
  {
    slug: "/sistemas",
    title: "Sistemas sob medida",
    text: "Quando a planilha não dá mais conta, um sistema feito para a sua operação.",
  },
];

/** Onde o faturamento costuma escapar (seção "Onde o dinheiro escapa"). */
export const leaks = [
  {
    icon: "UserX",
    title: "Clientes que não voltam",
    text: "Quem comprou uma vez e sumiu, sem ninguém perceber.",
  },
  {
    icon: "FileClock",
    title: "Orçamentos parados",
    text: "Propostas enviadas que nunca receberam um follow-up.",
  },
  {
    icon: "CalendarX",
    title: "Agenda furada",
    text: "Faltas e horários vagos que viram receita perdida todo mês.",
  },
  {
    icon: "TrendingDown",
    title: "Serviços que dão prejuízo",
    text: "O que vende muito, mas deixa pouca margem no fim do mês.",
  },
  {
    icon: "Megaphone",
    title: "Marketing sem retorno",
    text: "Dinheiro investido em canais que não trazem cliente.",
  },
  {
    icon: "HandCoins",
    title: "Inadimplência",
    text: "Valores a receber que ninguém está cobrando.",
  },
] as const;

export const sectors = [
  { name: "Saúde", icon: "Stethoscope" },
  { name: "Varejo", icon: "ShoppingBag" },
  { name: "Educação", icon: "GraduationCap" },
  { name: "Alimentação", icon: "UtensilsCrossed" },
  { name: "Imobiliário", icon: "Building" },
  { name: "Serviços", icon: "Briefcase" },
  { name: "Indústria", icon: "Factory" },
  { name: "Agronegócio", icon: "Sprout" },
  { name: "Finanças", icon: "Landmark" },
  { name: "Logística", icon: "Truck" },
  { name: "Beleza", icon: "Sparkles" },
  { name: "Jurídico", icon: "Scale" },
] as const;

export const highlights = [
  "Você fala direto com quem analisa e desenvolve, do primeiro contato à entrega",
  "Falhas apresentadas com números, não com achismo",
  "Escopo, prazo e valor combinados antes de começar",
  "Seus dados tratados com sigilo e de acordo com a LGPD",
];

export const steps = [
  {
    title: "Conversa",
    text: "Você me conta como o negócio funciona e onde estão os dados: planilhas, sistema, extratos.",
  },
  {
    title: "Diagnóstico",
    text: "Analiso os números e te entrego as falhas que estão custando dinheiro, em ordem de impacto.",
  },
  {
    title: "Ferramenta",
    text: "Construo o dashboard ou a ferramenta para corrigir as falhas e acompanhar cada uma.",
  },
  {
    title: "Resultado",
    text: "Acompanhamos juntos os números para ver o faturamento reagir.",
  },
];
