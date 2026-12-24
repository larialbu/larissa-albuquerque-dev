import { useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Icon } from '../atoms/Icons';
import { Modal } from '../organisms/Modal';

interface HardSkillsProps {
  t: TranslationSet;
  u: UI;
  lang?: Lang;
  mode?: 'full' | 'skills-only' | 'roadmap-only';
  embedded?: boolean;
}

interface RoadmapPhase {
  id: string;
  phase: string;
  status: 'done' | 'current' | 'upcoming';
  statusLabel: { pt: string; en: string };
  title: { pt: string; en: string };
  desc: { pt: string; en: string };
  bullets: { pt: string[]; en: string[] };
  stack: string[];
}

const ROADMAP_DATA: Record<'ia' | 'eng' | 'pesquisa', RoadmapPhase[]> = {
  ia: [
    {
      id: 'ia-1',
      phase: 'Fase 01',
      status: 'done',
      statusLabel: { pt: '✓ Concluído & Aplicado', en: '✓ Completed & Applied' },
      title: {
        pt: 'LLMs, Harness, Context Engineering & Spec-Driven Development',
        en: 'LLMs, Harness, Context Engineering & Spec-Driven Development',
      },
      desc: {
        pt: 'Fundamentos do mercado de IA, arquitetura de LLMs, desenho de Harness e engenharia de contexto avançada com Rules, Skills, MCPs e desenvolvimento orientado a especificações (Spec-Driven Development).',
        en: 'AI market foundations, LLM architecture, Harness design, and advanced Context Engineering with Rules, Skills, MCPs, and Spec-Driven Development.',
      },
      bullets: {
        pt: [
          'Visão de mercado em IA e fundamentos de LLMs',
          'Harness e Context Engineering para alta precisão em prompts',
          'Criação e padronização de Rules, Skills e MCPs',
          'Spec-Driven Development e orquestração com Mastra',
        ],
        en: [
          'AI market landscape and LLM core foundations',
          'Harness and Context Engineering for high-precision outputs',
          'Authoring and standardizing Rules, Skills, and MCPs',
          'Spec-Driven Development and orchestration with Mastra',
        ],
      },
      stack: ['LLM', 'Harness', 'Context Engineering', 'Rules', 'Skills', 'MCPs', 'Spec-Driven Development', 'Mastra'],
    },
    {
      id: 'ia-2',
      phase: 'Fase 02',
      status: 'current',
      statusLabel: { pt: '● Em andamento · Foco Atual', en: '● In progress · Current Focus' },
      title: {
        pt: 'Agentes Autônomos, Construção de Agentes & Protocolo MCP',
        en: 'Autonomous Agents, Agent Engineering & MCP',
      },
      desc: {
        pt: 'Arquitetura e implementação de agentes autônomos capazes de planejar, raciocinar e executar fluxos ponta a ponta conectados a ferramentas e sistemas corporativos com MCPs, Skills e Mastra.',
        en: 'Architecture and engineering of autonomous agents capable of planning, reasoning, and executing end-to-end workflows connected to tools and enterprise systems via MCPs, Skills, and Mastra.',
      },
      bullets: {
        pt: [
          'Arquitetura de Agentes Autônomos com loops de execução e memória',
          'Construção de Agentes especializados com ferramentas customizadas',
          'Servidores MCP (Tools, Resources e Prompts) em sistemas reais',
          'Integração de agentes em esteiras corporativas de engenharia',
        ],
        en: [
          'Autonomous Agent architectures with execution loops and memory',
          'Building specialized agents with custom tools and workflows',
          'MCP Servers (Tools, Resources, and Prompts) in real systems',
          'Integrating agents into enterprise engineering pipelines',
        ],
      },
      stack: ['Agentes Autônomos', 'Construção de Agentes', 'Mastra', 'MCPs', 'Skills', 'Rules'],
    },
    {
      id: 'ia-3',
      phase: 'Fase 03',
      status: 'upcoming',
      statusLabel: { pt: '○ Próximos Passos', en: '○ Upcoming Next' },
      title: {
        pt: 'RAG Avançado, Second Brain & Governança em Produção',
        en: 'Advanced RAG, Second Brain & Production Governance',
      },
      desc: {
        pt: 'Pipelines avançados de Retrieval-Augmented Generation (RAG), construção de sistemas de Second Brain para gestão inteligente de conhecimento, além de Evals e observabilidade de agentes em produção.',
        en: 'Advanced Retrieval-Augmented Generation (RAG) pipelines, Second Brain knowledge systems, plus Evals and observability for production AI agents.',
      },
      bullets: {
        pt: [
          'Pipelines de RAG com chunking estratégico e busca híbrida/vetorial',
          'Arquitetura de Second Brain assistido por IA para gestão de conhecimento',
          'Frameworks de Evals e testes contínuos de qualidade em agentes',
          'Observabilidade, tracing, custos e governança de LLMs em produção',
        ],
        en: [
          'RAG pipelines with strategic chunking and hybrid/vector search',
          'AI-powered Second Brain architecture for knowledge management',
          'Evals frameworks and continuous agent quality testing',
          'LLM observability, tracing, cost control, and governance',
        ],
      },
      stack: ['RAG', 'Second Brain', 'Vector DBs', 'Evals', 'Observability'],
    },
  ],
  eng: [
    {
      id: 'eng-1',
      phase: 'Fase 01',
      status: 'done',
      statusLabel: { pt: '✓ Consolidado na Indústria', en: '✓ Production Proven' },
      title: {
        pt: 'Micro Frontends, React, Next.js & Performance',
        en: 'Micro Frontends, React, Next.js & Performance',
      },
      desc: {
        pt: 'Desenvolvimento modular de alta escala com Micro Frontends para grandes corporações financeiras (Banco do Brasil) e varejo (Ferreira Costa), combinando SSR, acessibilidade e design systems sustentáveis.',
        en: 'Large-scale modular frontend architecture using Micro Frontends for top banking (Banco do Brasil) and retail (Ferreira Costa) platforms, uniting SSR, accessibility, and robust design systems.',
      },
      bullets: {
        pt: [
          'Arquitetura de Micro Frontends com Webpack Module Federation',
          'Aplicações escaláveis com Next.js, React e TypeScript',
          'Interfaces bancárias e de e-commerce de alto tráfego',
          'Design Systems e acessibilidade em conformidade WCAG',
        ],
        en: [
          'Micro Frontends architecture with Module Federation',
          'Scalable web applications with Next.js, React, and TypeScript',
          'High-traffic banking and e-commerce interfaces',
          'Enterprise Design Systems with WCAG accessibility standards',
        ],
      },
      stack: ['Next.js', 'React', 'Angular', 'TypeScript', 'Module Federation'],
    },
    {
      id: 'eng-2',
      phase: 'Fase 02',
      status: 'current',
      statusLabel: { pt: '● Em andamento · Foco Atual', en: '● In progress · Current Focus' },
      title: {
        pt: 'Microsserviços em NestJS, DDD & Clean Architecture',
        en: 'NestJS Microservices, DDD & Clean Architecture',
      },
      desc: {
        pt: 'Construção de microsserviços modernos e escaláveis no ecossistema Node/TypeScript com NestJS, aplicando Domain-Driven Design (DDD), Clean Architecture, cache em Redis e mensageria assíncrona.',
        en: 'Engineering scalable backend microservices with NestJS and Node.js/TypeScript, enforcing Domain-Driven Design (DDD), Clean Architecture principles, Redis caching, and asynchronous messaging.',
      },
      bullets: {
        pt: [
          'Arquitetura em camadas: Clean Architecture e DDD',
          'Microsserviços em NestJS com alta resiliência',
          'Modelagem relacional e queries otimizadas em PostgreSQL',
          'Mensageria, filas de processamento e cache distribuído',
        ],
        en: [
          'Layered architecture: Clean Architecture and DDD',
          'Resilient NestJS microservices and RESTful APIs',
          'Relational modeling and query optimization with PostgreSQL',
          'Messaging, background job queues, and distributed cache',
        ],
      },
      stack: ['NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Clean Arch'],
    },
    {
      id: 'eng-3',
      phase: 'Fase 03',
      status: 'done',
      statusLabel: { pt: '✓ Consolidado', en: '✓ Consolidated' },
      title: {
        pt: 'Contêineres, Kubernetes & Esteiras CI/CD',
        en: 'Containers, Kubernetes & CI/CD Automation',
      },
      desc: {
        pt: 'Automação de deploys e entrega contínua com Docker, Kubernetes, Jenkins e ArgoCD, assegurando ambientes reprodutíveis e esteiras de build rápidas para aplicações corporativas.',
        en: 'Continuous delivery and automated deployment workflows with Docker, Kubernetes, Jenkins, and ArgoCD, ensuring reproducible containerized deployments for enterprise systems.',
      },
      bullets: {
        pt: [
          'Containerização e multi-stage builds com Docker',
          'Orquestração de pods corporativos em Kubernetes',
          'Pipelines automatizados de CI/CD com Jenkins e Argo',
          'Versionamento seguro e práticas DevSecOps corporativas',
        ],
        en: [
          'Multi-stage Docker builds and container optimization',
          'Enterprise pod orchestration with Kubernetes',
          'Automated CI/CD pipelines with Jenkins and Argo',
          'Secure versioning and DevSecOps corporate standards',
        ],
      },
      stack: ['Docker', 'Kubernetes', 'Jenkins', 'ArgoCD', 'CI/CD'],
    },
  ],
  pesquisa: [
    {
      id: 'pesq-1',
      phase: 'Fase 01',
      status: 'done',
      statusLabel: { pt: '✓ Concluído', en: '✓ Completed' },
      title: {
        pt: 'Revisão da Literatura: OPs, Colaboração & Engajamento',
        en: 'Literature Review: Project Observatories, Collaboration & Engagement',
      },
      desc: {
        pt: 'Estudo sobre Observatórios de Projetos (Modelo MPO), mecanismos de colaboração e interatividade para transformar painéis estáticos em ambientes participativos.',
        en: 'Study on Project Observatories (MPO Model), collaboration mechanisms, and interactivity to turn static dashboards into participatory environments.',
      },
      bullets: {
        pt: [
          'Mapeamento de Observatórios de Projetos e Modelo MPO',
          'Levantamento de mecanismos de colaboração e engajamento',
          'Definição da pergunta de pesquisa e protocolo metodológico (DSR)',
        ],
        en: [
          'Mapping Project Observatories and the MPO Model',
          'Cataloging collaboration and engagement mechanisms',
          'Research question and Design Science Research (DSR) protocol',
        ],
      },
      stack: ['Observatórios de Projetos', 'Modelo MPO', 'Colaboração', 'Engajamento'],
    },
    {
      id: 'pesq-2',
      phase: 'Fase 02',
      status: 'current',
      statusLabel: { pt: '● Em andamento · 2024.2 a 2026.2', en: '● In progress · 2024.2 to 2026.2' },
      title: {
        pt: 'Dissertação de Mestrado no CIn/UFPE',
        en: "Master's Thesis at CIn/UFPE",
      },
      desc: {
        pt: 'Pesquisa orientada pelo Prof. Dr. Hermano Perrelli de Moura sobre promoção de engajamento em Observatórios de Projetos por meio de mecanismos de colaboração, com catálogo e prova de conceito.',
        en: 'Research advised by Prof. Dr. Hermano Perrelli de Moura on fostering engagement in Project Observatories through collaboration mechanisms, including a catalog and proof-of-concept prototype.',
      },
      bullets: {
        pt: [
          'Orientador: Prof. Dr. Hermano Perrelli de Moura',
          'Catálogo de mecanismos de colaboração + Prova de conceito',
          'Avaliação de engajamento e redação da dissertação',
        ],
        en: [
          'Advisor: Prof. Dr. Hermano Perrelli de Moura',
          'Collaboration mechanisms catalog + Proof of concept',
          'Engagement evaluation and thesis writing',
        ],
      },
      stack: ['CIn/UFPE', 'Mestrado', 'DSR', 'Hermano Perrelli'],
    },
  ],
};

export function HardSkills({ t, lang = 'pt', mode = 'full', embedded = false }: HardSkillsProps) {
  const isPt = lang === 'pt';
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [roadmapTrack, setRoadmapTrack] = useState<'ia' | 'eng' | 'pesquisa'>('ia');
  const showSkills = mode === 'full' || mode === 'skills-only';
  const showRoadmap = mode === 'full' || mode === 'roadmap-only';

  const groups = [
    {
      id: 'ia',
      label: t.skills_ia,
      desc: isPt
        ? 'Engenharia de prompt avançada, criação de agentes autônomos, sistemas multi-agentes, MCP (Model Context Protocol), fluxos RAG e desenvolvimento assistido por IA (Copilot, Cursor, Windsurf, Claude, ChatGPT, Gemini).'
        : 'Advanced prompt engineering, autonomous agents, multi-agent systems, MCP (Model Context Protocol), RAG workflows, and AI-assisted development (Copilot, Cursor, Windsurf, Claude, ChatGPT, Gemini).',
      items: [
        'ChatGPT',
        'Claude',
        'Gemini',
        'GitHub Copilot',
        'Cursor AI',
        'Windsurf',
        'Prompt Engineering',
        'AI-Assisted Development',
        'AI Pair Programming',
        'AI Code Review',
        'AI Software Architecture',
        'Agentes de IA',
        'Multi-Agent Systems',
        'Skills',
        'Socratic Code Mentor (lari-skills)',
        'MCP',
        'Function Calling',
        'RAG',
        'AI Workflows',
      ],
    },
    {
      id: 'frontend',
      label: t.skills_frontend,
      desc: isPt
        ? 'Desenvolvimento de interfaces modernas, reativas e de alta performance com TypeScript, React, Next.js, Angular e Vue.js, aplicando arquitetura de micro frontends e boas práticas de acessibilidade.'
        : 'Development of modern, reactive, and high-performance interfaces with TypeScript, React, Next.js, Angular, and Vue.js, applying micro frontends and accessibility best practices.',
      items: ['TypeScript', 'React', 'Next.js', 'Angular', 'Vue.js'],
    },
    {
      id: 'backend',
      label: t.skills_backend,
      desc: isPt
        ? 'Construção de APIs escaláveis, microsserviços e regras de negócio robustas com Python (Django, FastAPI, Flask) e Node.js/TypeScript (NestJS), garantindo resiliência e alta disponibilidade.'
        : 'Building scalable APIs, microservices, and robust business logic with Python (Django, FastAPI, Flask) and Node.js/TypeScript (NestJS), ensuring resilience and high availability.',
      items: ['Django', 'Python', 'TypeScript', 'NestJS', 'Node.js'],
    },
    {
      id: 'db',
      label: t.skills_databases,
      desc: isPt
        ? 'Modelagem de dados relacional, indexação, queries otimizadas e governança de dados estruturados com PostgreSQL, SQL Server, MySQL e SQLite.'
        : 'Relational data modeling, indexing, query optimization, and structured data governance with PostgreSQL, SQL Server, MySQL, and SQLite.',
      items: ['PostgreSQL', 'SQL Server', 'MySQL', 'SQLite'],
    },
    {
      id: 'arch',
      label: t.skills_arch,
      desc: isPt
        ? 'Estruturação de sistemas modulares e sustentáveis utilizando Clean Architecture, Domain-Driven Design (DDD), padrões SOLID, Microsserviços e Micro Frontends.'
        : 'Designing modular, sustainable systems using Clean Architecture, Domain-Driven Design (DDD), SOLID principles, Microservices, and Micro Frontends.',
      items: ['Clean Architecture', 'Domain-Driven Design', 'Microserviços', 'Micro Frontends', 'Model-View-Controller'],
    },
    {
      id: 'devops',
      label: t.skills_devops,
      desc: isPt
        ? 'Criação de esteiras automatizadas de integração e deploy contínuo (CI/CD), orquestração de contêineres e infraestrutura ágil com Docker, Kubernetes, Jenkins e Argo.'
        : 'Automating continuous integration and deployment (CI/CD) pipelines, container orchestration, and agile infrastructure with Docker, Kubernetes, Jenkins, and Argo.',
      items: ['Docker', 'Kubernetes', 'Jenkins', 'Argo', 'CI/CD'],
    },
    {
      id: 'aws',
      label: t.skills_aws,
      desc: isPt
        ? 'Arquitetura e computação em nuvem com foco em escalabilidade, serverless e armazenamento com AWS (EC2, S3, Lambdas) e Magalu Cloud.'
        : 'Cloud computing and serverless architectures focused on scalability and distributed storage with AWS (EC2, S3, Lambdas) and Magalu Cloud.',
      items: ['EC2', 'S3', 'Lambdas', 'Magalu Cloud', 'Cloud Computing'],
    },
    {
      id: 'apis',
      label: t.skills_apis,
      desc: isPt
        ? 'Desenvolvimento e consumo de APIs RESTful padronizadas, WebSockets para tempo real, GraphQL, comunicação segura com HTTPS e documentação com Swagger/OpenAPI.'
        : 'Designing standardized RESTful APIs, real-time WebSockets, GraphQL, secure HTTPS integrations, and Swagger/OpenAPI documentation.',
      items: ['APIs RESTful', 'WebSockets', 'GraphQL', 'HTTPS', 'Swagger/OpenAPI'],
    },
    {
      id: 'messaging',
      label: t.skills_messaging,
      desc: isPt
        ? 'Arquitetura orientada a eventos, mensageria de alta vazão e comunicação em tempo real com Apache Kafka e SignalR.'
        : 'Event-driven architecture, high-throughput message streaming, and real-time messaging with Apache Kafka and SignalR.',
      items: ['Apache Kafka', 'SignalR', 'Event-Driven Architecture'],
    },
    {
      id: 'testing',
      label: t.skills_testing,
      desc: isPt
        ? 'Garantia de qualidade e cobertura de testes automatizados unitários, de integração e boas práticas de TDD com Jest, Jasmine e PyTest.'
        : 'Automated test coverage, unit testing, integration testing, and TDD engineering practices with Jest, Jasmine, and PyTest.',
      items: ['Jest', 'Jasmine', 'PyTest', 'TDD', 'Testes Automatizados'],
    },
    {
      id: 'agile',
      label: t.skills_agile,
      desc: isPt
        ? 'Metodologias ágeis de gestão e entrega contínua com Scrum, Kanban, Jira e liderança técnica de ritos de engenharia.'
        : 'Agile delivery and project governance utilizing Scrum, Kanban, Jira, and technical engineering leadership.',
      items: ['Scrum', 'Kanban', 'Jira', 'Metodologias Ágeis', 'Liderança Técnica'],
    },
    {
      id: 'versioning',
      label: t.skills_versioning,
      desc: isPt
        ? 'Controle de versão distribuído avançado, GitFlow, code reviews rigorosos, governança de repositórios e documentação técnica corporativa.'
        : 'Advanced distributed version control, GitFlow, structured code reviews, repository governance, and engineering documentation.',
      items: ['Git', 'GitHub', 'GitLab', 'GitFlow', 'Code Review'],
    },
    {
      id: 'styling',
      label: t.skills_styling,
      desc: isPt
        ? 'Estilização moderna e responsiva com Tailwind CSS, CSS Modules, Styled Components, Sass e frameworks UI (MUI, Angular Material, Bootstrap).'
        : 'Modern responsive styling with Tailwind CSS, CSS Modules, Styled Components, Sass, and UI frameworks (MUI, Angular Material, Bootstrap).',
      items: ['Tailwind CSS', 'CSS Modules', 'Styled Components', 'Sass', 'MUI', 'Angular Material', 'Bootstrap'],
    },
    {
      id: 'others',
      label: t.skills_others,
      desc: isPt
        ? 'Ferramentas de análise de dados, prototipação ágil e didática com Power BI, Figma, Linux e experiência em docência técnica.'
        : 'Analytics, data visualization, UI prototyping, Linux environments, and technical educational lecturing with Power BI, Figma, and Linux.',
      items: ['Power BI', 'Figma', 'Linux', 'Didática & Docência Tech'],
    },
  ];

  const [active, setActive] = useState(groups[0].id);
  const current = groups.find((g) => g.id === active) || groups[0];

  const currentRoadmapPhases = ROADMAP_DATA[roadmapTrack] || ROADMAP_DATA.ia;

  return (
    <div className={embedded ? '' : 'container'}>
      {/* 1. Card clicável compacto de Hard Skills (abre popup) */}
      {showSkills && (
        <button
          type="button"
          id="card-skills"
          className="trajetoria-dual-card skills-horizontal-card reveal in"
          onClick={() => setSkillsOpen(true)}
        >
          <div className="skills-horizontal-left">
            <span className="trajetoria-dual-icon" aria-hidden="true">
              {Icon.monitor}
            </span>
            <div className="skills-horizontal-text">
              <h3 className="trajetoria-dual-title">
                {isPt ? 'Hard Skills & Stack Técnica' : 'Hard Skills & Tech Stack'}
              </h3>
              <p className="trajetoria-dual-desc">
                IA Generativa · AI Agents · RAG · MCP · React · Next.js · NestJS · TypeScript · Cloud
              </p>
            </div>
          </div>

          <div className="skills-horizontal-right">
            <span className="trajetoria-dual-cta-pill">
              <span>{isPt ? 'Ver stack completa' : 'View full stack'}</span>
              <span className="arrow-shift" aria-hidden="true">{Icon.arrow}</span>
            </span>
            <span className="trajetoria-dual-open-icon" aria-hidden="true">
              {Icon.external}
            </span>
          </div>
        </button>
      )}

      {/* 2. O que estou estudando — ABERTO diretamente na página */}
      {showRoadmap && (
        <div className={mode === 'roadmap-only' ? '' : 'roadmap-open-section'}>
          <div className="section-head is-reversed reveal in" style={{ marginBottom: 24 }}>
            <div>
              <h2 className="section-title">
                {isPt ? 'O que estou estudando' : "What I'm Studying"}
              </h2>
              <p className="section-sub">
                {isPt
                  ? 'Meu roadmap de estudos em IA aplicada, Context Engineering, Agentes Autônomos, RAG, MCP e Arquitetura Full Stack.'
                  : 'My study roadmap across applied AI, Context Engineering, Autonomous Agents, RAG, MCP, and Full Stack Architecture.'}
              </p>
            </div>
            <span className="tag mono">
              {isPt ? 'Roadmap · IA & Full Stack' : 'Roadmap · AI & Full Stack'}
            </span>
          </div>

          <div className="roadmap-container fade-in">
            {/* Switch de Trilha Space Age + Barra de Progresso da Trilha */}
            <div className="roadmap-switch-wrap reveal in">
              <nav className="roadmap-switch" aria-label="Trilhas do Roadmap">
                <button
                  type="button"
                  className={`roadmap-switch-item ${roadmapTrack === 'ia' ? 'active' : ''}`}
                  onClick={() => setRoadmapTrack('ia')}
                >
                  {isPt ? 'IA Aplicada & Agentes' : 'Applied AI & Agents'}
                </button>
                <button
                  type="button"
                  className={`roadmap-switch-item ${roadmapTrack === 'eng' ? 'active' : ''}`}
                  onClick={() => setRoadmapTrack('eng')}
                >
                  {isPt ? 'Arquitetura & Full Stack' : 'Architecture & Full Stack'}
                </button>
                <button
                  type="button"
                  className={`roadmap-switch-item ${roadmapTrack === 'pesquisa' ? 'active' : ''}`}
                  onClick={() => setRoadmapTrack('pesquisa')}
                >
                  {isPt ? 'Pesquisa (CIn/UFPE)' : 'Research (CIn/UFPE)'}
                </button>
              </nav>

              <div className="roadmap-track-meter mono" aria-hidden="true">
                <span className="meter-label">
                  {currentRoadmapPhases.filter((p) => p.status === 'done').length}/
                  {currentRoadmapPhases.length} {isPt ? 'concluídas' : 'done'}
                </span>
                <span className="meter-bar">
                  <span
                    className="meter-fill"
                    style={{
                      width: `${Math.round(
                        (currentRoadmapPhases.filter((p) => p.status === 'done').length /
                          currentRoadmapPhases.length) *
                        100
                      )}%`,
                    }}
                  />
                </span>
              </div>
            </div>

            {/* Cards das Fases do Roadmap abertos com transição coreografada */}
            <div className="roadmap-grid panel-morph" key={roadmapTrack}>
              {currentRoadmapPhases.map((phase) => (
                <div
                  key={phase.id}
                  className={`roadmap-card ${phase.status === 'current' ? 'is-current' : ''}`}
                >
                  <div className="roadmap-card-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <span className="roadmap-phase-badge">{phase.phase}</span>
                      <span className={`roadmap-status-chip status-${phase.status}`}>
                        {phase.status === 'current' && <span className="hero-yudi-dot" style={{ width: 6, height: 6 }} />}
                        {phase.statusLabel[lang === 'en' ? 'en' : 'pt']}
                      </span>
                    </div>
                  </div>

                  <h3 className="roadmap-card-title">{phase.title[lang === 'en' ? 'en' : 'pt']}</h3>
                  <p className="roadmap-card-desc">{phase.desc[lang === 'en' ? 'en' : 'pt']}</p>

                  <ul className="roadmap-card-list">
                    {phase.bullets[lang === 'en' ? 'en' : 'pt'].map((bullet) => (
                      <li key={bullet}>
                        <span className="roadmap-check-icon" aria-hidden="true">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="tags" style={{ marginTop: 12 }}>
                    {phase.stack.map((stk) => (
                      <span key={stk} className="tag tag-sm mono">
                        {stk}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* POPUP DE HARD SKILLS */}
      <Modal
        open={skillsOpen}
        onClose={() => setSkillsOpen(false)}
        wide
        label={isPt ? 'Hard Skills & Stack Técnica' : 'Hard Skills & Tech Stack'}
      >
        <div className="modal-inner modal-trajetoria-inner">
          <div className="modal-trajetoria-head">
            <h2>{isPt ? 'Hard Skills & Stack Técnica' : 'Hard Skills & Tech Stack'}</h2>
            <p className="modal-trajetoria-sub">
              {isPt
                ? 'Selecione uma área abaixo para ver as tecnologias, ferramentas e conceitos aplicados.'
                : 'Select an area below to explore applied technologies, tools, and concepts.'}
            </p>
          </div>

          <div className="skill-tabs" role="tablist" style={{ marginBottom: 14 }}>
            {groups.map((g) => (
              <button
                key={g.id}
                id={`skill-tab-${g.id}`}
                type="button"
                role="tab"
                aria-selected={active === g.id}
                className={`skill-tab ${active === g.id ? 'active' : ''}`}
                onClick={() => setActive(g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="modal-acad-card panel-morph" key={current.id} role="tabpanel">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <h3>{current.label}</h3>
              <span className="chip" style={{ fontSize: '0.78rem' }}>
                {current.items.length} {isPt ? 'competências' : 'skills'}
              </span>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
              {current.desc}
            </p>

            <div className="tags" style={{ marginTop: 6 }}>
              {current.items.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>

            {current.id === 'ia' && (
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: '1px solid var(--line-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--klein)' }}>
                    AGENT SKILL · LARI-SKILLS
                  </span>
                  <p style={{ fontSize: '0.86rem', color: 'var(--muted)', margin: '2px 0 0' }}>
                    {isPt
                      ? 'socratic-code-mentor — mentoria socrática de code review para devs sem entregar a solução pronta.'
                      : 'socratic-code-mentor — Socratic code review mentoring for developers without handing over the final solution.'}
                  </p>
                </div>
                <a
                  href="https://github.com/larialbu/lari-skills/blob/main/skills/beta/socratic-code-mentor/SKILL.md"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-yudi-secondary"
                  style={{ padding: '7px 14px', fontSize: '0.82rem', flexShrink: 0 }}
                  id="link-socratic-code-mentor"
                >
                  {Icon.github} socratic-code-mentor {Icon.external}
                </a>
              </div>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}