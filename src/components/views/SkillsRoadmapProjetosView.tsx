import { useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Icon } from '../atoms/Icons';
import { HardSkills } from '../sections/HardSkills';
import { CuponsSection } from '../sections/CuponsSection';
import { Modal } from '../organisms/Modal';
import {
  AGENT_SKILLS,
  LARI_SKILLS_INSTALL_PROMPT,
  LARI_SKILLS_REPO,
} from '../../data/agentSkills';
import { LAB_PROJECTS, type LabProject } from '../../data/labProjects';

interface SkillsRoadmapProjetosViewProps {
  t: TranslationSet;
  u: UI;
  lang: Lang;
}

type LabTab = 'all' | 'skills' | 'cupons' | 'roadmaps' | 'pessoais' | 'opensource';

export function SkillsRoadmapProjetosView({ t, u, lang }: SkillsRoadmapProjetosViewProps) {
  const isPt = lang === 'pt';
  const [activeTab, setActiveTab] = useState<LabTab>('all');
  const [selectedProject, setSelectedProject] = useState<LabProject | null>(null);
  const [copiedInstall, setCopiedInstall] = useState(false);

  const handleCopyInstall = () => {
    navigator.clipboard.writeText(LARI_SKILLS_INSTALL_PROMPT[lang]);
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  const personalProjects = LAB_PROJECTS.filter((p) => p.kind === 'pessoais');
  const openSourceProjects = LAB_PROJECTS.filter((p) => p.kind === 'opensource');

  const showSkills = activeTab === 'all' || activeTab === 'skills';
  const showCoupons = activeTab === 'all' || activeTab === 'cupons';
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
                {isPt ? 'Recursos: Skills, Cupons & Projetos' : 'Resources: Skills, Coupons & Projects'}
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
                aria-selected={activeTab === 'cupons'}
                className={`acad-tab-btn ${activeTab === 'cupons' ? 'active' : ''}`}
                onClick={() => setActiveTab('cupons')}
              >
                {isPt ? 'Cupons (5)' : 'Coupons (5)'}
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

          {/* 1. SKILLS (Todas as 13 skills do lari-skills no padrão limpo) */}
          {showSkills && (
            <div className="fade-in" style={{ marginBottom: activeTab === 'all' ? 52 : 0 }}>
              <div className="agent-skills-showcase">
                <div className="agent-skills-head">
                  <h3 className="agent-skills-title">Skills</h3>
                  <div className="agent-skills-actions">
                    <button
                      type="button"
                      className="agent-skill-action-btn"
                      onClick={handleCopyInstall}
                      id="btn-copy-skills-install"
                    >
                      {Icon.copy}
                      <span>
                        {copiedInstall
                          ? isPt
                            ? 'Pedido copiado!'
                            : 'Prompt copied!'
                          : isPt
                            ? 'Copiar pedido de instalação pro seu agente'
                            : 'Copy install prompt for your agent'}
                      </span>
                    </button>

                    <a
                      href={LARI_SKILLS_REPO}
                      target="_blank"
                      rel="noreferrer"
                      className="agent-skill-action-btn is-github"
                      id="btn-open-lari-skills"
                    >
                      {Icon.github}
                      <span>{isPt ? 'Abrir no GitHub' : 'Open on GitHub'}</span>
                      <span className="agent-skill-count mono">{AGENT_SKILLS.length}</span>
                    </a>
                  </div>
                </div>

                <div className="agent-skills-list">
                  {AGENT_SKILLS.map((skill) => (
                    <a
                      key={skill.id}
                      href={skill.url}
                      target="_blank"
                      rel="noreferrer"
                      className="agent-skill-row"
                      id={`skill-row-${skill.id}`}
                    >
                      <span className="agent-skill-cmd mono">{skill.command}</span>
                      <span className="agent-skill-desc">{skill.desc[lang]}</span>
                      <span className="agent-skill-arrow" aria-hidden="true">
                        {Icon.arrow}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 28 }}>
                <HardSkills t={t} u={u} lang={lang} mode="skills-only" embedded />
              </div>
            </div>
          )}

          {/* 1b. CUPONS EXCLUSIVOS (na mesma página das Skills) */}
          {showCoupons && (
            <div className="fade-in" style={{ marginBottom: activeTab === 'all' ? 52 : 0 }}>
              {activeTab === 'all' && (
                <div className="unified-sub-head">
                  <h3>{isPt ? 'Cupons Exclusivos' : 'Exclusive Coupons'}</h3>
                </div>
              )}
              <CuponsSection t={t} u={u} lang={lang} idPrefix="resources-" />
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
