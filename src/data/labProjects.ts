export interface LabProject {
  id: string;
  kind: 'pessoais' | 'opensource';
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
    id: 'portfolio-dev',
    kind: 'pessoais',
    badge: { pt: 'Projeto Pessoal', en: 'Personal Project' },
    title: {
      pt: 'Portfólio Interativo & Lojinha Sob Demanda',
      en: 'Interactive Portfolio & On-Demand Storefront',
    },
    short: {
      pt: 'Site pessoal em React e TypeScript com vitrine e-commerce interativa, galeria dos anos e bilingue (PT/EN).',
      en: 'Personal React & TypeScript site with interactive storefront, yearly gallery, and bilingual support (PT/EN).',
    },
    desc: {
      pt: 'Projeto pessoal desenvolvido do zero em React, TypeScript e CSS customizado, combinando apresentação profissional, timeline de carreira, roadmap de estudos, galeria cronológica desde 2021 e uma vitrine interativa estilo e-commerce com sacola de orçamento.',
      en: 'Personal project built from scratch in React, TypeScript, and custom CSS, combining professional profile, career timeline, study roadmap, chronological gallery since 2021, and an interactive storefront with quote bag.',
    },
    stack: ['React', 'TypeScript', 'Vite', 'Design System'],
    github: 'https://github.com/larialbu',
  },
  {
    id: 'ai-second-brain',
    kind: 'pessoais',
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
    id: 'socratic-code-mentor',
    kind: 'opensource',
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
    id: 'mcp-starter-oss',
    kind: 'opensource',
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
