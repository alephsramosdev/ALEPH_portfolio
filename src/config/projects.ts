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
 * Os textos dos estudos de caso abaixo são exemplos: troque pelos reais.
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
};

export type Project = {
  slug: string;
  title: string;
  /** Aparece à direita do título, em maiúsculas. */
  category: string;
  description: string;
  /** Linha de baixo, ex.: "Next.js + PostgreSQL". */
  stack: string;
  year: number;
  /** Cor do espaço reservado enquanto não há mídia. */
  tone: ProjectTone;
  media?: ProjectMedia;
  /** Link externo do projeto (site no ar), mostrado no detalhe. */
  href?: string;
  caseStudy: CaseStudy;
};

/** Ordem de leitura: 1º à esquerda, 2º à direita, 3º à esquerda… */
export const projects: Project[] = [
  {
    slug: "sistema-erp",
    title: "Sistema ERP",
    category: "Sistema web",
    description:
      "Gestão de vendas, estoque e financeiro num só lugar, com fluxos complexos que parecem simples.",
    stack: "Next.js + PostgreSQL",
    year: 2026,
    tone: "yolk",
    caseStudy: {
      client: "Empresa de distribuição",
      role: "Full-stack e UI",
      scope: "Web, design system",
      lead: "Um ERP que tira o peso da rotina: vendas, estoque e financeiro conversando num lugar só.",
      story:
        "O desafio era juntar processos espalhados em planilhas sem assustar quem já trabalhava do jeito antigo. Desenhei cada fluxo a partir da tarefa do dia, não do módulo do sistema, e escondi a complexidade *onde ela não precisa aparecer*.",
      problem: "Informação duplicada em planilhas e retrabalho em todo fechamento de mês.",
      solution: "Fluxos guiados pela tarefa, integrações automáticas e um painel por função.",
      result: "Fechamento mais rápido e menos erros de lançamento já nas primeiras semanas.",
    },
  },
  {
    slug: "app-mobile",
    title: "App de campo",
    category: "Mobile",
    description:
      "App para equipes em campo, com registros rápidos e sincronização direta com o sistema.",
    stack: "React Native + Expo",
    year: 2026,
    tone: "azure",
    caseStudy: {
      client: "Equipe de operações",
      role: "Mobile e back-end",
      scope: "iOS, Android, offline",
      lead: "Um app para quem trabalha na rua: registra tudo em poucos toques, mesmo sem sinal.",
      story:
        "Técnico em campo não tem tempo para formulário longo. Cortei cada tela até sobrar o essencial e fiz o app funcionar *sem internet*, sincronizando sozinho quando o sinal volta.",
      problem: "Registros em papel que chegavam dias depois e se perdiam no caminho.",
      solution: "Formulários curtos, fotos anexadas na hora e sincronização offline primeiro.",
      result: "Dados do campo no sistema no mesmo dia, sem digitação em dobro.",
    },
  },
  {
    slug: "e-commerce",
    title: "E-commerce",
    category: "Loja virtual",
    description:
      "Loja online com catálogo, carrinho e checkout pensados para converter, do celular ao desktop.",
    stack: "Next.js + Stripe",
    year: 2026,
    tone: "ink",
    caseStudy: {
      client: "Marca de varejo",
      role: "Front-end e performance",
      scope: "Web, checkout",
      lead: "Uma loja que abre rápido e leva do produto ao pagamento sem tropeços.",
      story:
        "Comprar online é uma sequência de pequenas decisões. Desenhei catálogo, carrinho e checkout para que cada passo fosse óbvio, e tratei velocidade como parte do design: *cada segundo conta*.",
      problem: "Checkout longo e páginas lentas no celular afastavam quem ia comprar.",
      solution: "Checkout em uma página, imagens otimizadas e navegação pensada para o polegar.",
      result: "Compra mais fluida no celular e uma loja que a equipe mantém sozinha.",
    },
  },
  {
    slug: "portal-de-franquias",
    title: "Portal de franquias",
    category: "Plataforma",
    description:
      "Portal que conecta a rede de franquias: materiais, comunicados e indicadores em um lugar.",
    stack: "Next.js + Supabase",
    year: 2026,
    tone: "sky",
    caseStudy: {
      client: "Rede de franquias",
      role: "Produto e full-stack",
      scope: "Web, permissões",
      lead: "Um portal que coloca a rede inteira na mesma página: materiais, avisos e números.",
      story:
        "Cada franqueado recebia informação por um canal diferente. Organizei tudo por perfil de acesso, com o que importa para cada unidade *logo na entrada*.",
      problem: "Comunicados perdidos em grupos de mensagem e materiais desatualizados circulando.",
      solution: "Biblioteca única, avisos com confirmação de leitura e indicadores por unidade.",
      result: "Uma fonte única de verdade e menos perguntas repetidas para a franqueadora.",
    },
  },
  {
    slug: "observabilidade",
    title: "Observabilidade",
    category: "Dashboard",
    description:
      "Painéis de métricas e alertas para acompanhar a saúde dos sistemas em tempo real.",
    stack: "Next.js + Redis",
    year: 2026,
    tone: "white",
    caseStudy: {
      client: "Time de tecnologia",
      role: "Full-stack e dados",
      scope: "Web, tempo real",
      lead: "Painéis que mostram a saúde dos sistemas antes de alguém precisar reclamar.",
      story:
        "Métrica demais vira ruído. Escolhi poucos sinais que dizem se está tudo bem e desenhei alertas que avisam *com contexto*, não só com um número vermelho.",
      problem: "Falhas descobertas pelos usuários, não pela equipe.",
      solution: "Métricas em tempo real, alertas com contexto e histórico para investigar.",
      result: "Problemas vistos mais cedo e investigação mais curta quando algo sai do normal.",
    },
  },
  {
    slug: "site-institucional",
    title: "Site institucional",
    category: "Web design",
    description:
      "Site com animações suaves, SEO forte e foco total em performance.",
    stack: "Next.js + GSAP",
    year: 2026,
    tone: "azure",
    caseStudy: {
      client: "Empresa de serviços",
      role: "Design e front-end",
      scope: "Web, SEO, animações",
      lead: "Um site com movimento na medida certa, rápido de abrir e fácil de achar no Google.",
      story:
        "Animação boa é a que guia o olhar sem atrasar ninguém. Construí as transições com GSAP, cuidei do SEO desde a estrutura e mantive tudo *leve de verdade*.",
      problem: "Site antigo, lento e difícil de atualizar pela própria equipe.",
      solution: "Páginas leves, animações suaves e conteúdo organizado para buscadores.",
      result: "Mais visitas vindas de busca e um site que a equipe atualiza sozinha.",
    },
  },
];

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
