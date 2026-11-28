import { asset } from "@/lib/asset";
import type { BrandTone } from "@/styles/tokens/colors";

/**
 * Projetos da home e das páginas de detalhe (/projetos/<slug>). Edite aqui:
 * textos, ordem e mídia de cada projeto.
 *
 * Mídia (opcional; sem ela aparece um espaço reservado):
 * - vídeo: gere com `npm run video -- <gravação> <slug>`. O script cria
 *   `public/projects/<slug>/` com video.mp4 (H.264), video.webm (AV1) e
 *   poster.jpg, no formato 4:3 dos cards.
 * - imagem: coloque em `public/projects/<slug>/` (4:3, 1440×1080 ou maior).
 *
 * As telas são de ambientes locais com dados fictícios (nenhum dado real de
 * cliente aparece). Kit de captura: prints, iPhone e vídeo em 4:3.
 */

export type ProjectMedia =
  | {
      kind: "video";
      /** H.264: toca em qualquer navegador. */
      mp4: string;
      /** AV1 (WebM): bem mais leve, usado quando o navegador suporta. */
      av1?: string;
      /** Primeiro quadro, mostrado na hora (otimizado pelo next/image). */
      poster: string;
    }
  | { kind: "image"; src: string };

/** Cor do projeto: uma das cores da marca (card da hero, espaço reservado). */
export type ProjectTone = BrandTone;

/** Tipo do projeto, para o filtro da seção Projetos. */
export type ProjectKind = "erp" | "ecommerce" | "site" | "app" | "ia";

/** Categorias do filtro, na ordem em que aparecem. */
export const PROJECT_KINDS: { kind: ProjectKind; label: string }[] = [
  { kind: "erp", label: "ERP e sistemas" },
  { kind: "ecommerce", label: "E-commerce" },
  { kind: "site", label: "Sites" },
  { kind: "app", label: "Apps" },
  { kind: "ia", label: "IA" },
];

/** Conteúdo da página de detalhe (estudo de caso). */
export type CaseStudy = {
  client: string;
  role: string;
  scope: string;
  /** Frase de abertura, grande. */
  lead: string;
  /** Parágrafo de contexto. Trechos entre *asteriscos* saem em itálico serifado. */
  story: string;
  problem: string;
  solution: string;
  result: string;
  /** Imagens da seção "Do projeto" (4:3). Sem elas, espaços reservados. */
  gallery?: string[];
  /** Módulos em destaque (sistemas com várias áreas). */
  modules?: { name: string; description: string }[];
};

export type Project = {
  slug: string;
  title: string;
  /** Aparece à direita do título, em maiúsculas. */
  category: string;
  /** Tipo, para o filtro da seção Projetos. */
  kind: ProjectKind;
  description: string;
  /** Linha de baixo, ex.: "Next.js + PostgreSQL". */
  stack: string;
  year: number;
  /** Cor do espaço reservado enquanto não há mídia. */
  tone: ProjectTone;
  media?: ProjectMedia;
  /** Link externo do projeto (site no ar), mostrado no detalhe. */
  href?: string;
  /** Cor predominante do projeto (hex): o fundo desfocado do topo do detalhe. */
  accent?: string;
  /** Sistema interno, sem acesso público: o detalhe mostra "URL privada". */
  privateUrl?: boolean;
  caseStudy: CaseStudy;
};

/** Ordem de leitura: 1º à esquerda, 2º à direita, 3º à esquerda… */
const list: Project[] = [
  {
    slug: "erp-fast",
    accent: "#E1251B",
    title: "ERP Fast",
    category: "Sistema web",
    kind: "erp",
    description:
      "O sistema interno da maior rede de construção a seco do Brasil: vendas, CRM, gamificação, RH, auditoria e NPS.",
    stack: "Next.js + FastAPI + PostgreSQL",
    year: 2026,
    tone: "yolk",
    media: { kind: "image", src: "/projects/erp-fast/molde-capa.png" },
    caseStudy: {
      client: "Fast Sistemas Construtivos",
      role: "Produto e desenvolvimento full-stack",
      scope: "Web, mobile, integrações SAP",
      lead: "Um sistema só para a rede inteira: do vendedor na loja à diretoria, cada um vê o que precisa decidir.",
      story:
        "A rede cresceu mais rápido que as ferramentas: SAP para pedidos, planilha para meta, grupo de WhatsApp para todo o resto. Construí o portal em módulos que conversam com o SAP e entre si, e desenhei cada tela a partir *da decisão que ela ajuda a tomar*.",
      problem: "Metas, clientes e processos espalhados entre SAP, planilhas e mensagens.",
      solution: "Portal em módulos com painel por perfil, CRM, gamificação de vendas, RH, auditoria e NPS.",
      result: "A operação comercial e administrativa da rede num lugar só, ligada ao SAP.",
      gallery: ["/projects/erp-fast/molde-galeria-1.png", "/projects/erp-fast/molde-galeria-2.png", "/projects/erp-fast/molde-galeria-3.png", "/projects/erp-fast/molde-galeria-4.png", "/projects/erp-fast/molde-galeria-5.png", "/projects/erp-fast/molde-galeria-6.png"],
      modules: [
        { name: "Painel do vendedor", description: "Vendas do mês, ritmo, projeção, metas por canal e missões do dia em uma tela." },
        { name: "Arena Fast", description: "Gamificação comercial: ranking por temporada, missões, níveis e loja de recompensas em FastCoins." },
        { name: "PipeFast", description: "CRM com funil kanban de oportunidades, tempo de resposta, origem e gestão de leads." },
        { name: "RH", description: "Colaboradores, organograma automático, clima com anonimato e painel executivo de headcount." },
        { name: "Auditoria interna", description: "Ciclos por área, não conformidades, planos de ação e fluxo de aprovação." },
        { name: "NPS", description: "Pesquisa pós-entrega pelo WhatsApp, com evolução semanal e ranking por loja." },
        { name: "Assistente", description: "Kanban de tarefas por departamento, com responsáveis, prazos e checklist." },
        { name: "Gestão de obras", description: "Projetos ligados ao CRM, acompanhados da etapa de projeto até a entrega." },
      ],
    },
  },
  {
    slug: "qg-dnv",
    accent: "#E1251B",
    title: "QG e Agente DNV",
    category: "IA para diretoria",
    kind: "ia",
    description:
      "Central da diretoria da Fast com o Agente DNV: lê o WhatsApp e os números do varejo e transforma em planos de ação.",
    stack: "Next.js + FastAPI + LLMs",
    year: 2026,
    tone: "ink",
    media: { kind: "image", src: "/projects/qg-dnv/molde-capa.png" },
    caseStudy: {
      client: "Fast Sistemas Construtivos",
      role: "Produto, IA e full-stack",
      scope: "Web, agentes de IA, WhatsApp",
      lead: "Um agente que escuta a rede, cruza com os números e entrega para a diretoria o que fazer a seguir.",
      story:
        "A diretoria recebia ideias e problemas por dezenas de conversas. O Agente DNV organiza cada mensagem, estima impacto e propõe a ação; a diretoria só aprova, ajusta ou descarta, e o que foi aprendido *volta para a base de conhecimento*.",
      problem: "Ideias e problemas da rede perdidos em conversas, sem dono nem prioridade.",
      solution: "Agente que classifica o WhatsApp, gera planos de ação com impacto estimado e fila de aprovação.",
      result: "Uma fila única de decisões da diretoria, com histórico e base de conhecimento viva.",
      gallery: ["/projects/qg-dnv/molde-galeria-1.png", "/projects/qg-dnv/molde-galeria-2.png", "/projects/qg-dnv/molde-galeria-3.png", "/projects/qg-dnv/molde-galeria-4.png", "/projects/qg-dnv/molde-galeria-5.png", "/projects/qg-dnv/molde-galeria-6.png"],
      modules: [
        { name: "WhatsApp", description: "Conversas da rede organizadas pelo agente, com planos de ação sugeridos." },
        { name: "Aprovação", description: "Ideias com impacto estimado e confiança, para aprovar, ajustar ou descartar." },
        { name: "Dashboard de ação", description: "O que foi aprovado, em andamento e entregue, por área e responsável." },
        { name: "Cérebro", description: "Base de conhecimento que o agente consulta e que cresce com cada decisão." },
        { name: "Fluxo do agente", description: "As etapas que cada mensagem percorre, do recebimento à proposta." },
        { name: "Relatório por IA", description: "Resumo do período gerado pelo agente para a reunião de diretoria." },
      ],
    },
  },
  {
    slug: "app-fast",
    accent: "#E1251B",
    title: "Fast Hub",
    category: "App iOS",
    kind: "app",
    description:
      "App para gerentes aprovarem orçamentos e descontos da rede Fast direto do celular, em segundos.",
    stack: "React Native + Expo",
    year: 2026,
    tone: "azure",
    media: { kind: "image", src: "/projects/app-fast/molde-capa.png" },
    caseStudy: {
      client: "Fast Sistemas Construtivos",
      role: "Design e desenvolvimento mobile",
      scope: "iOS, aprovações, 2FA",
      lead: "A fila de aprovações da rede inteira no bolso do gerente, com margem e total à vista.",
      story:
        "Desconto parado esperando aprovação é venda esfriando. Desenhei o app em volta de uma única pergunta, *aprovo ou não?*: margem em destaque, tempo de espera, itens e quem pediu, com recusa em dois toques e motivo pronto.",
      problem: "Pedidos de desconto parados até o gerente abrir o computador.",
      solution: "Fila por canal (varejo, atacado, cliente manual), detalhe completo e recusa com motivo.",
      result: "Aprovação feita de onde o gerente estiver, com o vendedor avisado na hora.",
      gallery: ["/projects/app-fast/molde-galeria-1.png", "/projects/app-fast/molde-galeria-2.png", "/projects/app-fast/molde-galeria-3.png"],
    },
  },
  {
    slug: "loja-fast",
    accent: "#E1251B",
    title: "Loja Fast",
    category: "E-commerce",
    kind: "ecommerce",
    description:
      "Loja online de drywall, steel frame e casas prontas, com catálogo técnico, carrinho e checkout com Pix.",
    stack: "Next.js + Panda CSS + FastAPI",
    year: 2026,
    tone: "ink",
    href: "https://loja.fastsistemasconstrutivos.com.br",
    media: { kind: "image", src: "/projects/loja-fast/molde-capa.png" },
    caseStudy: {
      client: "Fast Sistemas Construtivos",
      role: "Design e desenvolvimento full-stack",
      scope: "Web, mobile, checkout",
      lead: "Uma loja de material de obra que explica o produto, calcula a quantidade e fecha a compra.",
      story:
        "Placa de gesso não se compra por impulso: o cliente precisa de espessura, rendimento e frete. Organizei o catálogo como a obra pensa e deixei a técnica *a um toque*, sem esconder o botão de comprar.",
      problem: "Produto técnico, difícil de comparar e de quantificar sem falar com um vendedor.",
      solution: "Catálogo por sistema construtivo, ficha técnica, calculadora, Loja de Casas e checkout em etapas.",
      result: "Do produto ao Pix sem sair da loja, no celular ou no computador.",
      gallery: ["/projects/loja-fast/molde-galeria-1.png", "/projects/loja-fast/molde-galeria-2.png", "/projects/loja-fast/molde-galeria-3.png", "/projects/loja-fast/molde-galeria-4.png"],
    },
  },
  {
    slug: "erp-le-ange",
    accent: "#8DBB3C",
    title: "Sistema Le Ange",
    category: "ERP de hotelaria",
    kind: "erp",
    description:
      "ERP da Pousada Le Ange: reservas, mapa de ocupação, financeiro, estoque, guia do hóspede e atendimento.",
    stack: "Next.js + PostgreSQL",
    year: 2026,
    tone: "sky",
    media: { kind: "image", src: "/projects/erp-le-ange/molde-capa.png" },
    caseStudy: {
      client: "Pousada Le Ange",
      role: "Produto e desenvolvimento full-stack",
      scope: "Web, multiunidade, automações",
      lead: "Uma pousada com duas unidades operada de um lugar só, da reserva ao fechamento do caixa.",
      story:
        "Recepção, cozinha e financeiro trabalhavam em ferramentas separadas. Juntei tudo num sistema só, com Serra e Mar lado a lado, e deixei cada tela falar a língua *de quem está no balcão*.",
      problem: "Reservas, estoque e contas espalhados em planilhas e no WhatsApp.",
      solution: "Mapa de reservas, gestão financeira com conciliação, estoque por ponto de venda e guia do hóspede.",
      result: "A operação das duas unidades num painel, com o site e o motor de reservas ligados ao mesmo banco.",
      gallery: ["/projects/erp-le-ange/molde-galeria-1.png", "/projects/erp-le-ange/molde-galeria-2.png", "/projects/erp-le-ange/molde-galeria-3.png", "/projects/erp-le-ange/molde-galeria-4.png", "/projects/erp-le-ange/molde-galeria-5.png"],
      modules: [
        { name: "Mapa de reservas", description: "Ocupação por suíte e por dia nas duas unidades, com bloqueios e status." },
        { name: "Gestão financeira", description: "Fluxo de caixa, contas a pagar e a receber, contas bancárias e transferências." },
        { name: "Estoque e cardápio", description: "Itens, pontos de venda, inventário e alerta de estoque abaixo do mínimo." },
        { name: "Guia do hóspede", description: "Conteúdo publicado para o celular do hóspede, com prévia ao vivo." },
        { name: "Motor de reservas", description: "Reserva direta pelo site, ligada às suítes, preços e políticas do sistema." },
        { name: "Atendimento e CRM", description: "Conversas do WhatsApp, funis de venda e agentes de IA para respostas." },
      ],
    },
  },
  {
    slug: "atelie-milena-kerbage",
    accent: "#798568",
    title: "ERP Milena Kerbage",
    category: "ERP",
    kind: "erp",
    description:
      "ERP do ateliê de enxoval bordado, integrado direto à API oficial da Meta: WhatsApp e Instagram no mesmo funil de vendas.",
    stack: "Next.js + PostgreSQL + API oficial da Meta",
    year: 2026,
    tone: "yolk",
    privateUrl: true,
    media: { kind: "image", src: "/projects/atelie-milena-kerbage/molde-capa.png" },
    caseStudy: {
      client: "Ateliê Milena Kerbage",
      role: "Design e desenvolvimento full-stack",
      scope: "ERP, WhatsApp e Instagram",
      lead: "Um ateliê artesanal com a organização de uma empresa grande, sem perder o carinho de cada peça.",
      story:
        "Cada enxoval começa numa conversa no WhatsApp ou no Instagram e termina numa entrega. Integrei o ERP direto à *API oficial da Meta*: as mensagens dos dois canais caem no mesmo funil, ligadas à ficha de cada cliente.",
      problem: "Pedidos e orçamentos controlados de cabeça, com as conversas espalhadas entre WhatsApp e Instagram.",
      solution: "Integração direta com a API oficial da Meta (WhatsApp e Instagram), funil em kanban, fichas de clientes e painel do mês.",
      result: "Atendimento dos dois canais e vendas num só lugar, sem depender de ferramentas de terceiros.",
      modules: [
        { name: "API oficial da Meta", description: "Integração direta com WhatsApp e Instagram, sem intermediários: mensagens, mídias e status em tempo real." },
        { name: "Conversas", description: "Caixa única dos dois canais, com respostas rápidas, notas internas e responsável por conversa." },
        { name: "Funil de vendas", description: "Kanban do primeiro contato ao fechamento, com valor por etapa e conversão do mês." },
        { name: "Fichas de clientes", description: "Dados do bebê, campanha de origem, histórico e arquivos de cada cliente." },
        { name: "Painel do mês", description: "Entrada no funil, ritmo de vendas, projeção e ticket médio num relance." },
        { name: "Equipe e acessos", description: "Usuários, funções e permissões de cada pessoa do ateliê." },
      ],
      gallery: ["/projects/atelie-milena-kerbage/molde-galeria-1.png", "/projects/atelie-milena-kerbage/molde-galeria-2.png", "/projects/atelie-milena-kerbage/molde-galeria-3.png", "/projects/atelie-milena-kerbage/molde-galeria-4.png", "/projects/atelie-milena-kerbage/molde-galeria-5.png", "/projects/atelie-milena-kerbage/molde-galeria-6.png"],
    },
  },
  {
    slug: "site-le-ange",
    accent: "#8DBB3C",
    title: "Pousada Le Ange",
    category: "Site",
    kind: "site",
    description:
      "Site das unidades Serra e Mar, com pacotes de fim de semana, acomodações e reserva pelo WhatsApp.",
    stack: "React + Vite + Firebase",
    year: 2026,
    tone: "white",
    href: "https://pousadaleange.com.br",
    media: { kind: "image", src: "/projects/site-le-ange/molde-capa.png" },
    caseStudy: {
      client: "Pousada Le Ange",
      role: "Design e front-end",
      scope: "Web, pacotes, SEO",
      lead: "Um site que vende a experiência antes da diária: duas pousadas, uma pet friendly de verdade.",
      story:
        "Quem procura pousada decide pela foto e pelo preço do pacote. Coloquei as duas unidades lado a lado e os pacotes lendo direto do sistema, para o site *nunca mostrar preço velho*.",
      problem: "Pacotes atualizados à mão e informação diferente em cada canal.",
      solution: "Páginas por unidade, acomodações com galeria e pacotes vindos da API do ERP.",
      result: "Preços e pacotes sempre iguais aos do sistema, com o contato a um toque.",
      gallery: ["/projects/site-le-ange/molde-galeria-1.png", "/projects/site-le-ange/molde-galeria-2.png", "/projects/site-le-ange/molde-galeria-3.png", "/projects/site-le-ange/molde-galeria-4.png"],
    },
  },
  {
    slug: "site-fast",
    accent: "#E1251B",
    title: "Site Fast",
    category: "Site institucional",
    kind: "site",
    description:
      "Site da maior rede de construção a seco do Brasil, com calculadora de materiais e mapa das lojas.",
    stack: "Next.js + Supabase",
    year: 2026,
    tone: "yolk",
    href: "https://fastsistemasconstrutivos.com.br",
    media: { kind: "image", src: "/projects/site-fast/molde-capa.png" },
    caseStudy: {
      client: "Fast Sistemas Construtivos",
      role: "Design e desenvolvimento front-end",
      scope: "Web, PT/ES, conteúdo",
      lead: "O site da rede: explica o sistema construtivo, calcula o material e leva até a loja mais perto.",
      story:
        "Construção a seco ainda é novidade para muita gente. O site ensina antes de vender: cada sistema tem sua página, e a calculadora transforma *a parede que o cliente imagina* em lista de material.",
      problem: "Pouca gente entende drywall e steel frame a ponto de pedir orçamento.",
      solution: "Páginas por sistema, calculadora de materiais, mapa de lojas e versão em espanhol.",
      result: "Um site estático e rápido, com o conteúdo editável pelo painel.",
      gallery: ["/projects/site-fast/molde-galeria-1.png", "/projects/site-fast/molde-galeria-2.png", "/projects/site-fast/molde-galeria-3.png", "/projects/site-fast/molde-galeria-4.png"],
    },
  },
  {
    slug: "kdea",
    title: "KDEA",
    category: "Site",
    kind: "site",
    // Textos provisórios: revisar.
    description: "Site institucional desenvolvido para a KDEA.",
    stack: "Next.js",
    year: 2026,
    tone: "azure",
    href: "https://kdea.com.br",
    media: { kind: "image", src: "/projects/kdea/molde-capa.png" },
    caseStudy: {
      client: "KDEA",
      role: "Design e desenvolvimento",
      scope: "Web",
      lead: "Site institucional desenvolvido para a KDEA.",
      story: "Texto do estudo de caso em breve.",
      problem: "Em breve.",
      solution: "Em breve.",
      result: "Em breve.",
      gallery: ["/projects/kdea/molde-galeria-1.png", "/projects/kdea/molde-galeria-2.png", "/projects/kdea/molde-galeria-3.png"],
    },
  },
  {
    slug: "sofa-express",
    title: "Sofá Express",
    category: "E-commerce",
    kind: "ecommerce",
    // Textos provisórios: revisar.
    description: "Loja online de sofás, do catálogo ao pedido.",
    stack: "Web",
    year: 2026,
    tone: "ink",
    media: { kind: "image", src: "/projects/sofa-express/molde-capa.png" },
    caseStudy: {
      client: "Sofá Express",
      role: "Design e desenvolvimento",
      scope: "Web",
      lead: "Loja online de sofás, do catálogo ao pedido.",
      story: "Texto do estudo de caso em breve.",
      problem: "Em breve.",
      solution: "Em breve.",
      result: "Em breve.",
      gallery: ["/projects/sofa-express/molde-galeria-1.png", "/projects/sofa-express/molde-galeria-2.png", "/projects/sofa-express/molde-galeria-3.png"],
    },
  },
  {
    slug: "fast-homes",
    title: "Fast Homes",
    category: "Casas prontas",
    kind: "site",
    // Textos provisórios: revisar.
    description: "Vitrine das casas prontas em construção a seco da Fast.",
    stack: "Web",
    year: 2026,
    tone: "yolk",
    media: { kind: "image", src: "/projects/fast-homes/molde-capa.png" },
    caseStudy: {
      client: "Fast Homes",
      role: "Design e desenvolvimento",
      scope: "Web",
      lead: "Vitrine das casas prontas em construção a seco da Fast.",
      story: "Texto do estudo de caso em breve.",
      problem: "Em breve.",
      solution: "Em breve.",
      result: "Em breve.",
      gallery: ["/projects/fast-homes/molde-galeria-1.png", "/projects/fast-homes/molde-galeria-2.png", "/projects/fast-homes/molde-galeria-3.png"],
    },
  },
  {
    slug: "steel-conecta",
    title: "Steel Conecta",
    category: "Plataforma",
    kind: "erp",
    // Textos provisórios: revisar.
    description: "Plataforma que conecta quem constrói em steel frame.",
    stack: "Web",
    year: 2026,
    tone: "sky",
    media: { kind: "image", src: "/projects/steel-conecta/molde-capa.png" },
    caseStudy: {
      client: "Steel Conecta",
      role: "Design e desenvolvimento",
      scope: "Web",
      lead: "Plataforma que conecta quem constrói em steel frame.",
      story: "Texto do estudo de caso em breve.",
      problem: "Em breve.",
      solution: "Em breve.",
      result: "Em breve.",
      gallery: ["/projects/steel-conecta/molde-galeria-1.png", "/projects/steel-conecta/molde-galeria-2.png", "/projects/steel-conecta/molde-galeria-3.png"],
    },
  },
  {
    slug: "r-solucoes-transportes",
    title: "R Soluções e Transportes",
    category: "Site",
    kind: "site",
    // Textos provisórios: revisar.
    description: "Site da transportadora, com serviços e contato direto.",
    stack: "Web",
    year: 2026,
    tone: "white",
    media: { kind: "image", src: "/projects/r-solucoes-transportes/molde-capa.png" },
    caseStudy: {
      client: "R Soluções e Transportes",
      role: "Design e desenvolvimento",
      scope: "Web",
      lead: "Site da transportadora, com serviços e contato direto.",
      story: "Texto do estudo de caso em breve.",
      problem: "Em breve.",
      solution: "Em breve.",
      result: "Em breve.",
      gallery: ["/projects/r-solucoes-transportes/molde-galeria-1.png", "/projects/r-solucoes-transportes/molde-galeria-2.png", "/projects/r-solucoes-transportes/molde-galeria-3.png"],
    },
  },
  {
    slug: "recompre-joias",
    accent: "#D7B053",
    title: "Recompre Joias",
    category: "E-commerce",
    kind: "ecommerce",
    description:
      "Vitrine de joias seminovas em ouro 18k e prata 925, com catálogo por tipo de peça e a compra fechada no grupo VIP e no WhatsApp.",
    stack: "Next.js + React",
    year: 2026,
    tone: "yolk",
    href: "https://www.recomprejoias.com.br",
    media: { kind: "image", src: "/projects/recompre-joias/molde-capa.png" },
    caseStudy: {
      client: "Recompre Joias",
      role: "Design e desenvolvimento",
      scope: "Web, mobile, catálogo",
      lead: "Joia de verdade por um preço acessível, apresentada com o cuidado de uma joalheria.",
      story:
        "Joia seminova precisa passar confiança antes de tudo. O site aposta no preto, no creme e em fotos grandes das peças, explica de onde vem cada joia e mostra o caminho da compra em *quatro passos*, do grupo VIP à entrega.",
      problem: "Peças vendidas só pelo Instagram e pelo WhatsApp, sem um lugar que mostrasse o catálogo e passasse credibilidade.",
      solution: "Site com o propósito da marca, joias personalizadas, catálogo de ouro e prata por tipo de peça e o passo a passo da compra.",
      result: "O cliente chega ao WhatsApp já sabendo a peça que quer e confiando na procedência, com o pedido de orçamento a um clique.",
      gallery: ["/projects/recompre-joias/molde-galeria-1.png", "/projects/recompre-joias/molde-galeria-2.png", "/projects/recompre-joias/molde-galeria-3.png", "/projects/recompre-joias/molde-galeria-4.png", "/projects/recompre-joias/molde-galeria-5.png", "/projects/recompre-joias/molde-galeria-6.png"],
    },
  },
  {
    slug: "nuri-viagens",
    accent: "#E087AB",
    title: "Nuri Viagens",
    category: "Site",
    kind: "site",
    description:
      "Site da agência que leva doramaníacas para a Coreia do Sul: pacotes VIP e solo, assinatura para parcelar a viagem, a equipe e os depoimentos de quem já foi.",
    stack: "Next.js + React",
    year: 2026,
    tone: "white",
    href: "https://www.nuriviagens.com.br",
    media: { kind: "image", src: "/projects/nuri-viagens/molde-capa.png" },
    caseStudy: {
      client: "Nuri Viagens",
      role: "Design e desenvolvimento",
      scope: "Web, mobile, pacotes",
      lead: "Transformar a fantasia dos doramas em uma viagem que dá para planejar e pagar.",
      story:
        "Quem sonha com a Coreia chega cheia de referências de dorama. O site fala essa língua: fotos reais das viajantes, o coreano no fundo das seções, a equipe apresentada pelo nome e os pacotes comparados lado a lado, com o preço *parcelado* em destaque.",
      problem: "Pacotes vendidos só por conversa no Instagram e no WhatsApp, com as mesmas dúvidas respondidas uma a uma.",
      solution: "Site com os pacotes VIP e solo, a assinatura e a assessoria, a equipe, mais de mil clientes atendidos e os depoimentos com fotos da viagem.",
      result: "As clientes chegam ao atendimento já com o pacote escolhido e confiando na agência, e o Instagram leva para um lugar só.",
      gallery: ["/projects/nuri-viagens/molde-galeria-1.png", "/projects/nuri-viagens/molde-galeria-2.png", "/projects/nuri-viagens/molde-galeria-3.png", "/projects/nuri-viagens/molde-galeria-4.png", "/projects/nuri-viagens/molde-galeria-5.png", "/projects/nuri-viagens/molde-galeria-6.png"],
    },
  },
  {
    slug: "sitio-esperanca",
    accent: "#084734",
    title: "Sítio Esperança",
    category: "Site",
    kind: "site",
    description:
      "Site da hospedagem em Miguel Pereira (RJ): suítes, atrações, passeios da cidade, eventos e reserva online ou pelo WhatsApp.",
    stack: "Next.js + React",
    year: 2024,
    tone: "white",
    href: "https://www.sitioesperancamp.com.br",
    media: { kind: "image", src: "/projects/sitio-esperanca/molde-capa.png" },
    caseStudy: {
      client: "Sítio Esperança",
      role: "Design e desenvolvimento",
      scope: "Web, mobile, reservas",
      lead: "Um site que faz a pessoa sentir o sítio antes de chegar, e reservar sem sair dele.",
      story:
        "Hospedagem se vende pela foto. O site abre com o jardim e a piscina em tela cheia, mostra as atrações e os passeios de Miguel Pereira e leva cada suíte para uma página própria, com tudo o que ela oferece e o *Reservar agora* sempre à mão.",
      problem: "As reservas dependiam de conversa no WhatsApp e de anúncios em sites de terceiros.",
      solution: "Site com as seis suítes, atrações, avaliações do Google, eventos e reserva direta pelo motor de reservas ou pelo WhatsApp.",
      result: "Os hóspedes chegam à reserva já conhecendo a suíte, e o sítio tem um canal próprio para vender diárias e eventos.",
      gallery: ["/projects/sitio-esperanca/molde-galeria-1.png", "/projects/sitio-esperanca/molde-galeria-2.png", "/projects/sitio-esperanca/molde-galeria-3.png", "/projects/sitio-esperanca/molde-galeria-4.png", "/projects/sitio-esperanca/molde-galeria-5.png", "/projects/sitio-esperanca/molde-galeria-6.png"],
    },
  },
  {
    slug: "loja-milena-kerbage",
    accent: "#798568",
    title: "Loja Milena Kerbage",
    category: "E-commerce",
    kind: "ecommerce",
    description:
      "Loja online do ateliê de enxoval bordado: pronta entrega, peças personalizadas e a edição do mês, com o pedido fechado pelo WhatsApp.",
    stack: "Next.js + Emotion + PostgreSQL",
    year: 2026,
    tone: "white",
    href: "https://loja.ateliemilenakerbage.com.br",
    media: { kind: "image", src: "/projects/loja-milena-kerbage/molde-capa.png" },
    caseStudy: {
      client: "Ateliê Milena Kerbage",
      role: "Design e desenvolvimento full-stack",
      scope: "Web, mobile, catálogo",
      lead: "Uma loja que mostra o bordado de perto e deixa a mãe montar o enxoval no próprio ritmo.",
      story:
        "Enxoval é uma compra afetiva e cheia de detalhes. A loja mostra cada peça em fotos grandes, separa o que está *pronto para levar* do que é feito sob medida e leva o pedido para a conversa com o ateliê.",
      problem: "Catálogo enviado foto por foto no WhatsApp, sem um lugar para ver todas as peças.",
      solution: "Loja com pronta entrega, personalizados, edição do mês, busca e sacola enviada pelo WhatsApp.",
      result: "As clientes chegam à conversa já sabendo o que querem, com o catálogo sempre atualizado pelo ERP.",
      gallery: ["/projects/loja-milena-kerbage/molde-galeria-1.png", "/projects/loja-milena-kerbage/molde-galeria-2.png", "/projects/loja-milena-kerbage/molde-galeria-3.png", "/projects/loja-milena-kerbage/molde-galeria-4.png", "/projects/loja-milena-kerbage/molde-galeria-5.png", "/projects/loja-milena-kerbage/molde-galeria-6.png"],
    },
  },
];

function withAsset(media: ProjectMedia | undefined): ProjectMedia | undefined {
  if (!media) return media;
  return media.kind === "image" ? { ...media, src: asset(media.src) } : { ...media, poster: asset(media.poster) };
}

/** Imagens com o endereço final (bucket R2 em produção; ver src/lib/asset.ts). */
export const projects: Project[] = list.map((project) => ({
  ...project,
  media: withAsset(project.media),
  caseStudy: { ...project.caseStudy, gallery: project.caseStudy.gallery?.map((src) => asset(src)) },
}));

/** Endereço da página de detalhe de um projeto. */
export const projectPath = (slug: string) => `/projetos/${slug}` as const;

/** Nome compartilhado entre o card e a capa do detalhe (a transição "voa" entre eles). */
export const projectTransitionName = (slug: string) => `projeto-${slug}`;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** Os próximos projetos depois deste (para "Mais projetos"), dando a volta na lista. */
export function nextProjects(slug: string, count: number) {
  const index = projects.findIndex((project) => project.slug === slug);
  return Array.from({ length: count }, (_, offset) => projects[(index + 1 + offset) % projects.length]);
}
