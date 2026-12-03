export type ProductFilterKey = 'saas' | 'fintech' | 'landing' | 'ecommerce' | 'ai' | 'consultoria';

export interface Product {
  id: string;
  filterKey: ProductFilterKey;
  cover?: string;
  /** Duas cores para a capa em gradiente (usada quando não há `cover`) */
  gradient: [string, string];
  badge?: { pt: string; en: string };
  delivery?: { pt: string; en: string };
  category: { pt: string; en: string };
  title: { pt: string; en: string };
  short: { pt: string; en: string };
  description: { pt: string; en: string };
  features: { pt: string[]; en: string[] };
  stack: string[];
  price?: { pt: string; en: string };
  /** Link externo opcional (demo, Behance, etc.) */
  link?: string;
}

export const products: Product[] = [
  {
    id: 'labs-email',
    filterKey: 'saas',
    cover: '/products/labs-email.png',
    gradient: ['#2c3b4d', '#1b2632'],
    badge: { pt: 'Mais pedido', en: 'Best seller' },
    delivery: { pt: '3–6 semanas', en: '3–6 weeks' },
    category: { pt: 'Plataforma SaaS', en: 'SaaS Platform' },
    title: { pt: 'LABS EMAIL | Plataforma SaaS', en: 'LABS EMAIL | Bulk Email SaaS' },
    short: {
      pt: 'Plataforma corporativa de envio de e-mails em massa com gestão de campanhas, planilhas e métricas em tempo real.',
      en: 'Enterprise bulk email dispatch platform with campaign management, spreadsheet imports, and real-time metrics.',
    },
    description: {
      pt: 'Plataforma completa de disparo de e-mails em massa e e-mail marketing corporativo desenvolvida para a BS Seguros (Labs Email). O sistema permite criar e disparar campanhas com alta entregabilidade a partir de múltiplos remetentes (Gmail, Outlook ou servidor dedicado), upload e validação de listas de contatos via planilha, gerenciamento de modelos/templates, relatórios analíticos de taxa de abertura e desempenho de cliques por link, além de controle de permissões de usuários.',
      en: 'Comprehensive bulk email dispatch and marketing SaaS platform built for BS Seguros (Labs Email). The system enables high-deliverability campaigns from multiple sender accounts (Gmail, Outlook, or custom SMTP), contact list validation via spreadsheet upload, customizable templates, detailed open rate reports, link click tracking, and multi-user access management.',
    },
    features: {
      pt: [
        'Disparo de e-mails em massa em 3 etapas (Destinatários, Conteúdo e Envio)',
        'Múltiplos remetentes integrados (Gmail, Outlook ou SMTP Padrão)',
        'Importação e validação de destinatários via upload de planilhas e JSON',
        'Biblioteca e gerenciador de modelos/templates personalizados',
        'Gestão e histórico completo de campanhas enviadas',
        'Relatório analítico de taxa de abertura em tempo real',
        'Rastreamento e métricas de desempenho de cliques nos links',
        'Gestão de múltiplos usuários, equipes e controle de acessos',
      ],
      en: [
        '3-step bulk email dispatch workflow (Recipients, Content, and Sending)',
        'Multi-sender support (Gmail, Outlook, or custom SMTP)',
        'Contact list import & validation via spreadsheet upload (.xlsx/.csv) and JSON',
        'Custom email template library and layout manager',
        'Complete campaign management and history log',
        'Real-time open rate and deliverability analytics report',
        'Link click tracking and performance CTR metrics',
        'Multi-user team management and role-based permissions',
      ],
    },
    stack: ['React', 'TypeScript', 'Node.js', 'SMTP / Email Gateway', 'Analytics', 'Segurança'],
    price: { pt: 'Sob orçamento', en: 'Custom quote' },
    link: 'https://app.labsemail.com.br/',
  },
  {
    id: 'cartoes-bs',
    filterKey: 'fintech',
    cover: '/products/cartoes-bs.png',
    gradient: ['#2c3b4d', '#3e536b'],
    delivery: { pt: '3–5 semanas', en: '3–5 weeks' },
    category: { pt: 'Fintech & Segurança', en: 'Fintech & Security' },
    title: { pt: 'BS Seguros | Cadastro Seguro', en: 'BS Seguros | Secure Card Flow' },
    short: {
      pt: 'Sistema seguro e tokenizado de cadastro e validação de cartões de crédito com criptografia e LGPD.',
      en: 'Secure tokenized credit card registration and validation system with encryption and LGPD compliance.',
    },
    description: {
      pt: 'Aplicação web desenvolvida para a BS Seguros (parceria Porto Seguro) com foco em segurança de dados e conformidade estrita com a LGPD. O sistema realiza o cadastro seguro e tokenizado de dados de cartão de crédito com validação dinâmica em tempo real (bandeiras, algoritmo de Luhn), visualização interativa do cartão 3D e rotina programada de exclusão automática dos dados em até 48 horas.',
      en: 'Web application developed for BS Seguros (Porto Seguro partner) focusing on data security and strict LGPD compliance. The system performs secure, tokenized registration of credit card details with real-time dynamic validation (card brand, Luhn algorithm), interactive 3D card preview, and scheduled automated data deletion within 48 hours.',
    },
    features: {
      pt: [
        'Ambiente seguro com criptografia de dados ponta a ponta',
        'Validação em tempo real de número, validade e algoritmo de Luhn',
        'Visualização interativa e dinâmica do cartão em 3D',
        'Conformidade LGPD com exclusão automática dos dados em 48h',
        'Interface responsiva, moderna e otimizada com Next.js e TypeScript',
      ],
      en: [
        'Secure environment with end-to-end data encryption',
        'Real-time card number, expiry date, and Luhn algorithm validation',
        'Interactive and dynamic 3D credit card preview',
        'LGPD compliance workflow with automated 48-hour data deletion',
        'Modern, responsive interface built with Next.js and TypeScript',
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Criptografia', 'LGPD'],
    price: { pt: 'Sob orçamento', en: 'Custom quote' },
    link: 'https://cartoes.segurosbs.com.br/',
  },
  {
    id: 'paloma-mendes-saldanha',
    filterKey: 'landing',
    cover: '/products/paloma-mendes.png',
    gradient: ['#a35139', '#7d3b28'],
    badge: { pt: 'Entrega rápida', en: 'Fast delivery' },
    delivery: { pt: '1–2 semanas', en: '1–2 weeks' },
    category: { pt: 'Landing Page', en: 'Landing Page' },
    title: { pt: 'Landing Page Institucional Premium', en: 'Premium Institutional Landing Page' },
    short: {
      pt: 'Site institucional sob medida para especialistas e empresas, focado em autoridade, SEO e conversão.',
      en: 'Tailor-made institutional landing page for experts and companies, focused on authority, SEO, and conversion.',
    },
    description: {
      pt: 'Desenvolvimento de landing page completa (case Drª Paloma Mendes Saldanha — Doutora e Mestre em Direito, especialista em Proteção de Dados, Ética e IA). Reúne áreas de atuação, trajetória, galeria de eventos e palestras, vitrine de publicações e canais de contato direto.',
      en: 'Full landing page development (case Dr. Paloma Mendes Saldanha — Ph.D. in Law, Data Protection & AI specialist). Includes practice areas, trajectory, events gallery, publications showcase, and direct contact channels.',
    },
    features: {
      pt: [
        'Design responsivo e institucional premium',
        'Apresentação de áreas de atuação e bio profissional',
        'Vitrine de publicações, artigos ou portfólio',
        'Galeria de eventos, palestras e premiações',
        'SEO otimizado, alta performance e formulário integrado',
      ],
      en: [
        'Responsive and premium institutional design',
        'Practice areas and professional biography showcase',
        'Publications, articles, or portfolio showcase',
        'Events, lectures, and awards gallery',
        'Optimized SEO, high performance, and integrated contact form',
      ],
    },
    stack: ['React', 'TypeScript', 'SEO Otimizado', 'Mobile First', 'Design System'],
    price: { pt: 'Sob orçamento', en: 'Custom quote' },
    link: 'https://www.palomamendesaldanha.com/',
  },
  {
    id: 'basicourbano',
    filterKey: 'ecommerce',
    cover: '/products/basico-urbano.png',
    gradient: ['#2c3b4d', '#a35139'],
    delivery: { pt: '2–4 semanas', en: '2–4 weeks' },
    category: { pt: 'E-commerce', en: 'E-commerce' },
    title: { pt: 'Básico Urbano | Loja Virtual Completa', en: 'Básico Urbano | Full Online Store' },
    short: {
      pt: 'Loja virtual com catálogo de variações, cálculo de frete em tempo real e checkout com PIX e cartão.',
      en: 'Online store with product variations, real-time shipping calculation, and PIX/card checkout.',
    },
    description: {
      pt: 'Desenvolvimento e estruturação de loja virtual moderna e responsiva para a marca Básico Urbano. A plataforma conta com catálogo dinâmico de moda com variações (tamanhos e cores), carrinho de compras interativo, cálculo de frete em tempo real e integração com gateway de pagamento seguro para recebimento via PIX, boleto e cartão de crédito.',
      en: 'Development and structuring of a modern and responsive online store for the Básico Urbano brand. The platform features a dynamic fashion catalog with size and color variations, interactive cart, real-time shipping calculation, and secure payment gateway integration for PIX, bank slip, and credit cards.',
    },
    features: {
      pt: [
        'Catálogo dinâmico de produtos com variações (tamanho/cor)',
        'Gateway de pagamento integrado (PIX, Cartão e Boleto)',
        'Cálculo de frete em tempo real e rastreio',
        'Checkout otimizado para alta taxa de conversão',
        'Experiência de navegação fluida em celulares e desktop',
      ],
      en: [
        'Dynamic product catalog with variations (size/color)',
        'Integrated payment gateway (PIX, Card, and Bank slip)',
        'Real-time shipping calculation and tracking',
        'Checkout optimized for high conversion rates',
        'Smooth mobile-first and desktop shopping experience',
      ],
    },
    stack: ['E-commerce', 'Payment Gateway', 'API de Frete', 'JavaScript', 'Checkout Seguro'],
    price: { pt: 'Sob orçamento', en: 'Custom quote' },
    link: 'https://www.basicourbano.com.br/',
  },
  {
    id: 'ai-agents-mcp',
    filterKey: 'ai',
    gradient: ['#2c3b4d', '#a35139'],
    badge: { pt: 'Destaque IA', en: 'AI Featured' },
    delivery: { pt: '2–4 semanas', en: '2–4 weeks' },
    category: { pt: 'IA & Agentes', en: 'AI & Agents' },
    title: { pt: 'Agentes de IA, RAG & Automação MCP', en: 'AI Agents, RAG & MCP Automation' },
    short: {
      pt: 'Assistentes inteligentes, fluxos com RAG, servidores MCP e agentes autônomos integrados ao seu negócio.',
      en: 'Intelligent assistants, RAG pipelines, MCP servers, and autonomous agents integrated with your business.',
    },
    description: {
      pt: 'Arquitetura e desenvolvimento sob medida de soluções com Inteligência Artificial Generativa: agentes autônomos com Mastra/SDKs oficiais, servidores MCP conectados aos seus dados internos, pipelines de RAG para busca inteligente em documentos e automação de processos operacionais.',
      en: 'Custom Generative AI engineering: autonomous agents with Mastra/official SDKs, MCP servers connected to internal systems, RAG pipelines for smart document retrieval, and workflow automation.',
    },
    features: {
      pt: [
        'Agentes autônomos conectados às ferramentas da empresa',
        'Servidores MCP (Tools, Resources e Prompts) sob medida',
        'Pipelines de RAG com busca semântica na base interna',
        'Context Engineering, Rules e Skills para alta precisão',
        'Integração com Gemini, Claude, OpenAI e APIs existentes',
      ],
      en: [
        'Autonomous agents connected to company tools',
        'Custom MCP Servers (Tools, Resources, and Prompts)',
        'RAG pipelines with semantic search over internal docs',
        'Context Engineering, Rules, and Skills for high precision',
        'Integration with Gemini, Claude, OpenAI, and existing APIs',
      ],
    },
    stack: ['AI Agents', 'MCPs', 'RAG', 'Mastra', 'TypeScript', 'NestJS'],
    price: { pt: 'Sob orçamento', en: 'Custom quote' },
  },
  {
    id: 'consultoria-tech',
    filterKey: 'consultoria',
    gradient: ['#3b4d61', '#2c3b4d'],
    delivery: { pt: 'Sessão ou sprint', en: 'Session or sprint' },
    category: { pt: 'Consultoria', en: 'Consulting' },
    title: { pt: 'Consultoria de Arquitetura & IA', en: 'Architecture & AI Consulting' },
    short: {
      pt: 'Diagnóstico técnico, revisão de arquitetura Full Stack e plano prático de adoção de IA para times.',
      en: 'Technical assessment, Full Stack architecture review, and practical AI adoption roadmap for teams.',
    },
    description: {
      pt: 'Consultoria técnica focada em destravar gargalos de arquitetura, performance front-end/back-end e adoção prática de IA Generativa no fluxo de engenharia (Spec-Driven Development, Rules, Skills e governança de código).',
      en: 'Technical consulting focused on resolving architecture bottlenecks, front-end/back-end performance, and practical Generative AI adoption in engineering workflows (Spec-Driven Development, Rules, Skills, and code governance).',
    },
    features: {
      pt: [
        'Auditoria de arquitetura (React, Next.js, NestJS, Micro Frontends)',
        'Plano prático de adoção de IA no time de engenharia',
        'Definição de Rules, Skills, MCPs e padrões de código',
        'Mentoria técnica para squads e lideranças',
      ],
      en: [
        'Architecture audit (React, Next.js, NestJS, Micro Frontends)',
        'Practical AI adoption roadmap for engineering teams',
        'Setup of Rules, Skills, MCPs, and code standards',
        'Technical mentoring for squads and tech leads',
      ],
    },
    stack: ['Arquitetura', 'Spec-Driven Dev', 'Code Review', 'IA em Times'],
    price: { pt: 'Sob orçamento', en: 'Custom quote' },
  },
];

