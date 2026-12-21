export interface LabProject {
  id: string;
  kind: 'pessoais' | 'opensource';
  comingSoon?: boolean;
  badge: { pt: string; en: string };
  title: { pt: string; en: string };
  short: { pt: string; en: string };
  desc: { pt: string; en: string };
  stack: string[];
  github?: string;
  live?: string;
}

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'lari-recursos',
    kind: 'pessoais',
    comingSoon: false,
    badge: { pt: 'Portal · Recursos & Comunidade', en: 'Portal · Resources & Community' },
    title: {
      pt: 'Lari Recursos (Skills, Cupons & Roadmaps)',
      en: 'Lari Resources (Skills, Coupons & Roadmaps)',
    },
    short: {
      pt: 'Portal centralizando Agent Skills para IA, cupons exclusivos de parceiros (Alura, HostGator), roadmaps de estudo e ferramentas dev.',
      en: 'Central hub featuring AI Agent Skills, exclusive partner coupons (Alura, HostGator), study roadmaps, and dev tools.',
    },
    desc: {
      pt: 'Site dedicado em larialbu.github.io/lari-recursos/ que reúne em um só lugar minhas Agent Skills open source, cupons exclusivos de parceiros tech, trilhas de estudo, links úteis e materiais para desenvolvedores.',
      en: 'Dedicated site at larialbu.github.io/lari-recursos/ bringing together my open-source Agent Skills, exclusive tech partner coupons, study tracks, useful links, and developer materials.',
    },
    stack: ['Agent Skills', 'Cupons', 'Roadmaps', 'Recursos Tech'],
    live: 'https://larialbu.github.io/lari-recursos/',
    github: 'https://github.com/larialbu/lari-recursos',
  },
  {
    id: 'lari-skills',
    kind: 'opensource',
    comingSoon: false,
    badge: { pt: 'Agent Skill · Open Source', en: 'Agent Skill · Open Source' },
    title: {
      pt: 'lari-skills (13 Agent Skills)',
      en: 'lari-skills (13 Agent Skills)',
    },
    short: {
      pt: 'Repositório open source com 13 skills atômicas para agentes de IA, incluindo socratic-code-mentor, sdd-architect e rag-reviewer.',
      en: 'Open-source repo with 13 atomic AI agent skills, including socratic-code-mentor, sdd-architect, and rag-reviewer.',
    },
    desc: {
      pt: 'Conjunto de 13 Agent Skills open source mantidas em larialbu/lari-skills para engenharia de IA, code review socrático, SDD, pesquisa acadêmica, RAG e produção de conteúdo técnico.',
      en: 'Collection of 13 open-source Agent Skills maintained at larialbu/lari-skills for AI engineering, Socratic code review, SDD, academic research, RAG, and tech content.',
    },
    stack: ['Agent Skills', 'SKILL.md', 'MCP', 'Code Review'],
    github: 'https://github.com/larialbu/lari-skills',
  },
  {
    id: 'lari-sdd',
    kind: 'opensource',
    comingSoon: false,
    badge: { pt: 'SDD · Open Source', en: 'SDD · Open Source' },
    title: {
      pt: 'lari-sdd (Spec-Driven Development)',
      en: 'lari-sdd (Spec-Driven Development)',
    },
    short: {
      pt: 'Framework open source de Spec-Driven Development para especificar, planejar e validar entregas com agentes de IA.',
      en: 'Open-source Spec-Driven Development framework to specify, plan, and validate software delivery with AI agents.',
    },
    desc: {
      pt: 'Metodologia e templates em larialbu/lari-sdd para estruturar especificações técnicas, contratos e tarefas antes da geração de código com agentes de IA.',
      en: 'Methodology and templates at larialbu/lari-sdd to structure technical specifications, contracts, and tasks before AI-assisted code generation.',
    },
    stack: ['SDD', 'Spec-Driven', 'AI Agents', 'Architecture'],
    github: 'https://github.com/larialbu/lari-sdd',
  },
  {
    id: 'ai-second-brain',
    kind: 'pessoais',
    comingSoon: true,
    badge: { pt: 'IA & Produtividade', en: 'AI & Productivity' },
    title: {
      pt: 'Agentes Autônomos, RAG & Second Brain',
      en: 'Autonomous Agents, RAG & Second Brain',
    },
    short: {
      pt: 'Experimentos práticos com Context Engineering, Rules, Skills, Mastra e pipelines RAG para organização de conhecimento.',
      en: 'Hands-on experiments with Context Engineering, Rules, Skills, Mastra, and RAG pipelines for knowledge workflows.',
    },
    desc: {
      pt: 'Laboratório pessoal para testar arquiteturas de agentes autônomos com Mastra, servidores MCP customizados, Context Engineering e recuperação semântica (RAG) aplicada a fluxos reais de engenharia de software.',
      en: 'Personal lab to prototype autonomous agent architectures with Mastra, custom MCP servers, Context Engineering, and semantic retrieval (RAG) applied to real software engineering workflows.',
    },
    stack: ['Mastra', 'MCPs', 'RAG', 'TypeScript', 'AI Agents'],
    github: 'https://github.com/larialbu',
  },
  {
    id: 'mcp-starter-oss',
    kind: 'opensource',
    comingSoon: true,
    badge: { pt: 'Open Source', en: 'Open Source' },
    title: {
      pt: 'Templates Full Stack, MCP & Agentes IA',
      en: 'Full Stack, MCP & AI Agents Starters',
    },
    short: {
      pt: 'Repositórios públicos no GitHub com arquiteturas limpas em React, Next.js, NestJS e integrações com IA.',
      en: 'Public GitHub repositories with clean architectures in React, Next.js, NestJS, and AI integrations.',
    },
    desc: {
      pt: 'Conjunto de repositórios e boilerplates abertos mantidos no GitHub (@larialbu) para ajudar desenvolvedores a estruturar aplicações escaláveis com TypeScript, Clean Architecture, servidores MCP e boas práticas de código.',
      en: 'Collection of open boilerplates and repositories maintained on GitHub (@larialbu) to help developers structure scalable apps with TypeScript, Clean Architecture, MCP servers, and clean code.',
    },
    stack: ['TypeScript', 'NestJS', 'Next.js', 'MCP', 'Clean Arch'],
    github: 'https://github.com/larialbu',
  },
];
