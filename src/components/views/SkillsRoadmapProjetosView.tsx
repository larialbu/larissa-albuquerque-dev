import { useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Icon } from '../atoms/Icons';
import { HardSkills } from '../sections/HardSkills';
import { Modal } from '../organisms/Modal';

interface SkillsRoadmapProjetosViewProps {
  t: TranslationSet;
  u: UI;
  lang: Lang;
}

type LabTab = 'all' | 'skills' | 'roadmaps' | 'pessoais' | 'opensource';

interface LabProject {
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

const LAB_PROJECTS: LabProject[] = [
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
  {
    id: 'rfec-oss',
    kind: 'opensource',
    badge: { pt: 'Comunidade & OSS', en: 'Community & OSS' },
    title: {
      pt: 'Materiais & Desafios RFEC Open Source',
      en: 'RFEC Open Source Guides & Challenges',
    },
    short: {
      pt: 'Guias de estudo, desafios práticos de front-end e exemplos de workshops compartilhados com a comunidade.',
      en: 'Study guides, hands-on front-end challenges, and workshop code shared with the community.',
    },
    desc: {
      pt: 'Códigos de workshops, palestras e trilhas abertas criadas para encontros da Recife Front-End Community (RFEC) e mentorias tech, facilitando a entrada de novas pessoas na programação.',
      en: 'Workshop repositories, talk demos, and open study tracks built for Recife Front-End Community (RFEC) meetups and tech mentorships.',
    },
    stack: ['React', 'JavaScript', 'Acessibilidade', 'Comunidade'],
    github: 'https://github.com/larialbu',
  },
];

export function SkillsRoadmapProjetosView({ t, u, lang }: SkillsRoadmapProjetosViewProps) {
  const isPt = lang === 'pt';
  const [activeTab, setActiveTab] = useState<LabTab>('all');
  const [selectedProject, setSelectedProject] = useState<LabProject | null>(null);

  const personalProjects = LAB_PROJECTS.filter((p) => p.kind === 'pessoais');
  const openSourceProjects = LAB_PROJECTS.filter((p) => p.kind === 'opensource');

  const showSkills = activeTab === 'all' || activeTab === 'skills';
  const showRoadmaps = activeTab === 'all' || activeTab === 'roadmaps';
  const showPersonal = activeTab === 'all' || activeTab === 'pessoais';
  const showOpenSource = activeTab === 'all' || activeTab === 'opensource';

  const renderProjectGrid = (items: LabProject[]) => (
    <div className="trajetoria-dual-grid">
      {items.map((proj) => (
        <button
          type="button"
          key={proj.id}
          id={`lab-project-${proj.id}`}
          className="trajetoria-dual-card reveal in"
          onClick={() => setSelectedProject(proj)}
        >
          <div className="trajetoria-dual-head">
            <div className="trajetoria-dual-title-group">
              <span className="trajetoria-dual-icon" aria-hidden="true">
                {proj.kind === 'opensource' ? Icon.github : Icon.sparkles}
              </span>
              <div className="amb-card-head-text">
                <span className="amb-card-brand mono">{proj.badge[lang]}</span>
                <h3 className="trajetoria-dual-title">{proj.title[lang]}</h3>
              </div>
            </div>
            <span className="trajetoria-dual-open-icon" aria-hidden="true">
              {Icon.external}
            </span>
          </div>

          <p className="trajetoria-dual-desc">{proj.short[lang]}</p>

          <div className="tags">
            {proj.stack.slice(0, 4).map((stk) => (
              <span key={stk} className="tag tag-sm mono">{stk}</span>
            ))}
          </div>

          <div className="trajetoria-dual-footer">
            <span className="trajetoria-dual-cta-pill">
              <span>{u.details}</span>
              <span className="arrow-shift" aria-hidden="true">{Icon.arrow}</span>
            </span>
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <div id="view-panel-projetos" className="view-panel fade-in">
      <section className="section view-panel-section">
        <div className="container">
          <div className="section-head reveal in" style={{ marginBottom: 20 }}>
            <div>
              <h2 className="section-title">
                {isPt ? 'Skills, Roadmaps & Projetos' : 'Skills, Roadmaps & Projects'}
              </h2>
              <p className="section-sub" style={{ maxWidth: 600 }}>
                {isPt
                  ? 'Stack técnica, trilha de estudos, projetos pessoais e iniciativas open source.'
                  : 'Technical stack, study roadmaps, personal builds, and open-source work.'}
              </p>
            </div>
          </div>

          {/* Abas de filtro (padrão corrido em "Todos" ou focado por área) */}
          <div className="acad-tabs-container reveal in" style={{ marginBottom: 34 }}>
            <div className="acad-tabs-pill-wrap" role="tablist" aria-label="Skills, Roadmaps, Projetos Pessoais ou Open Source">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                className={`acad-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                {isPt ? 'Todos' : 'All'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'skills'}
                className={`acad-tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
                onClick={() => setActiveTab('skills')}
              >
                Skills
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'roadmaps'}
                className={`acad-tab-btn ${activeTab === 'roadmaps' ? 'active' : ''}`}
                onClick={() => setActiveTab('roadmaps')}
              >
                Roadmaps
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'pessoais'}
                className={`acad-tab-btn ${activeTab === 'pessoais' ? 'active' : ''}`}
                onClick={() => setActiveTab('pessoais')}
              >
                {isPt ? 'Projetos Pessoais' : 'Personal Projects'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'opensource'}
                className={`acad-tab-btn ${activeTab === 'opensource' ? 'active' : ''}`}
                onClick={() => setActiveTab('opensource')}
              >
                Open Source
              </button>
            </div>
          </div>

          {/* 1. SKILLS */}
          {showSkills && (
            <div className="fade-in" style={{ marginBottom: activeTab === 'all' ? 44 : 0 }}>
              {activeTab === 'all' && (
                <div className="unified-sub-head">
                  <h3>{isPt ? 'Skills & Stack Técnica' : 'Skills & Tech Stack'}</h3>
                </div>
              )}
              <HardSkills t={t} u={u} lang={lang} mode="skills-only" embedded />
            </div>
          )}

          {/* 2. ROADMAPS */}
          {showRoadmaps && (
            <div className="fade-in" style={{ marginBottom: activeTab === 'all' ? 48 : 0 }}>
              <HardSkills t={t} u={u} lang={lang} mode="roadmap-only" embedded />
            </div>
          )}

          {/* 3. PROJETOS PESSOAIS */}
          {showPersonal && (
            <div className="fade-in" style={{ marginBottom: activeTab === 'all' ? 48 : 0 }}>
              {activeTab === 'all' && (
                <div className="unified-sub-head">
                  <h3>{isPt ? 'Projetos Pessoais' : 'Personal Projects'}</h3>
                </div>
              )}
              {renderProjectGrid(personalProjects)}
            </div>
          )}

          {/* 4. OPEN SOURCE */}
          {showOpenSource && (
            <div className="fade-in">
              <div className="unified-sub-head" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                {activeTab === 'all' && <h3>Open Source</h3>}
                <a
                  href="https://github.com/larialbu"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-yudi-secondary"
                  style={{ padding: '7px 16px', fontSize: '0.84rem', marginLeft: 'auto' }}
                >
                  {Icon.github} GitHub @larialbu {Icon.external}
                </a>
              </div>
              {renderProjectGrid(openSourceProjects)}
            </div>
          )}
        </div>
      </section>

      {/* Modal de Detalhes do Projeto */}
      <Modal
        open={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        wide
        label={selectedProject?.title[lang]}
      >
        {selectedProject && (
          <div className="modal-inner modal-trajetoria-inner">
            <div className="modal-trajetoria-head">
              <span className="amb-card-brand mono">{selectedProject.badge[lang]}</span>
              <h2>{selectedProject.title[lang]}</h2>
            </div>

            <div className="divider" />

            <p style={{ lineHeight: 1.65, color: 'var(--muted)', margin: 0 }}>
              {selectedProject.desc[lang]}
            </p>

            <div className="tags" style={{ marginTop: 6 }}>
              {selectedProject.stack.map((stk) => (
                <span key={stk} className="tag">{stk}</span>
              ))}
            </div>

            <div className="modal-actions" style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-yudi-primary"
                >
                  {Icon.github} {isPt ? 'Ver no GitHub' : 'View on GitHub'}
                </a>
              )}
              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-yudi-secondary"
                >
                  {Icon.external} {isPt ? 'Acessar online' : 'Visit live'}
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
