import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Sobre } from '../sections/Sobre';
import { Experiencia } from '../sections/Experiencia';
import { Academico } from '../sections/Academico';
import { HardSkills } from '../sections/HardSkills';
import { CuponsSection } from '../sections/CuponsSection';
import { LAB_PROJECTS } from '../../data/labProjects';
import { Icon } from '../atoms/Icons';

interface CoreProfissionalViewProps {
  t: TranslationSet;
  u: UI;
  lang: Lang;
}

export function CoreProfissionalView({ t, u, lang }: CoreProfissionalViewProps) {
  const isPt = lang === 'pt';

  return (
    <div id="view-panel-core" className="view-panel fade-in">
      {/* 1. Hero / Apresentação */}
      <Sobre t={t} u={u} />

      {/* 2. O que estou estudando (ordem inspirada no yudiganeko.com, afastado do carrossel) */}
      <section id="skills" className="section">
        <HardSkills t={t} u={u} lang={lang} mode="roadmap-only" />
      </section>

      {/* 3. Projetos Pessoais & Open Source */}
      <section id="projetos-home" className="section">
        <div className="container">
          <div
            className="section-head reveal in"
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 14,
            }}
          >
            <div>
              <h2 className="section-title">
                {isPt ? 'Projetos Pessoais & Open Source' : 'Personal Projects & Open Source'}
              </h2>
              <p className="section-sub">
                {isPt
                  ? 'Tudo open source no meu GitHub — sistemas com IA, Agent Skills, MCP e ferramentas web.'
                  : 'Open source on my GitHub — AI systems, Agent Skills, MCP, and web tools.'}
              </p>
            </div>
            <a
              href="https://github.com/larialbu"
              target="_blank"
              rel="noreferrer"
              className="btn btn-yudi-secondary"
              style={{ padding: '8px 16px', fontSize: '0.84rem' }}
            >
              {Icon.github} GitHub @larialbu {Icon.external}
            </a>
          </div>

          <div className="trajetoria-dual-grid">
            {LAB_PROJECTS.map((proj) => {
              const cardContent = (
                <>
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
                      <span key={stk} className="tag tag-sm mono">
                        {stk}
                      </span>
                    ))}
                  </div>

                  <div className="trajetoria-dual-footer">
                    <span className="trajetoria-dual-cta-pill">
                      {proj.comingSoon ? (
                        <span>{isPt ? 'Em breve' : 'Coming soon'}</span>
                      ) : (
                        <>
                          <span>
                            {proj.live
                              ? isPt
                                ? 'Acessar site'
                                : 'Visit site'
                              : isPt
                                ? 'Ver repositório'
                                : 'View repository'}
                          </span>
                          <span className="arrow-shift" aria-hidden="true">{Icon.arrow}</span>
                        </>
                      )}
                    </span>
                  </div>
                </>
              );

              if (proj.comingSoon) {
                return (
                  <button
                    type="button"
                    key={proj.id}
                    id={`home-project-${proj.id}`}
                    className="trajetoria-dual-card is-standby reveal in"
                    disabled
                    aria-disabled="true"
                    title={isPt ? 'Em breve' : 'Coming soon'}
                  >
                    {cardContent}
                  </button>
                );
              }

              return (
                <a
                  key={proj.id}
                  id={`home-project-${proj.id}`}
                  href={proj.live ?? proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className="trajetoria-dual-card reveal in"
                >
                  {cardContent}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Experiência, Formação & Hard Skills */}
      <section id="experiencia" className="section">
        <div className="container">
          <div className="section-head reveal in">
            <div>
              <h2 className="section-title">
                {isPt ? 'Experiência & Formação' : 'Experience & Education'}
              </h2>
            </div>
          </div>

          <div className="trajetoria-dual-grid">
            <Experiencia t={t} u={u} lang={lang} />
            <Academico t={t} u={u} lang={lang} />
          </div>

          <div style={{ marginTop: 20 }}>
            <HardSkills t={t} u={u} lang={lang} mode="skills-only" embedded />
          </div>
        </div>
      </section>

      {/* 5. Cupons Exclusivos (antes do último bloco de Contato) */}
      <section id="cupons-home" className="section">
        <div className="container">
          <div className="section-head reveal in">
            <div>
              <h2 className="section-title">
                {isPt ? 'Cupons Exclusivos' : 'Exclusive Coupons'}
              </h2>
              <p className="section-sub">
                {isPt
                  ? 'Benefícios e descontos oficiais de parceiros para a comunidade tech.'
                  : 'Official partner perks and discounts for the tech community.'}
              </p>
            </div>
          </div>

          <CuponsSection t={t} u={u} lang={lang} idPrefix="home-" />
        </div>
      </section>
    </div>
  );
}
