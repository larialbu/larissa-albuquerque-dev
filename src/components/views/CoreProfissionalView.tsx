import { useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Sobre } from '../sections/Sobre';
import { Experiencia } from '../sections/Experiencia';
import { Academico } from '../sections/Academico';
import { HardSkills } from '../sections/HardSkills';
import { CuponsSection } from '../sections/CuponsSection';
import { Icon } from '../atoms/Icons';
import { Modal } from '../organisms/Modal';

interface CoreProfissionalViewProps {
  t: TranslationSet;
  u: UI;
  lang: Lang;
}

export function CoreProfissionalView({ t, u, lang }: CoreProfissionalViewProps) {
  const isPt = lang === 'pt';
  const [gegCertsOpen, setGegCertsOpen] = useState(false);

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
          <div className="section-head reveal in">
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

          <a
            id="home-project-lari-recursos"
            href="https://larialbu.github.io/lari-recursos/"
            target="_blank"
            rel="noreferrer"
            className="trajetoria-dual-card reveal in"
          >
            <div className="trajetoria-dual-head">
              <div className="trajetoria-dual-title-group">
                <span className="trajetoria-dual-icon" aria-hidden="true">
                  {Icon.sparkles}
                </span>
                <div className="amb-card-head-text">
                  <span className="amb-card-brand mono">
                    {isPt ? 'Portal · Meus Recursos' : 'Portal · My Resources'}
                  </span>
                  <h3 className="trajetoria-dual-title">
                    {isPt
                      ? 'Lari Recursos — Skills, Cupons & Roadmaps'
                      : 'Lari Resources — Skills, Coupons & Roadmaps'}
                  </h3>
                </div>
              </div>
              <span className="trajetoria-dual-open-icon" aria-hidden="true">
                {Icon.external}
              </span>
            </div>

            <p className="trajetoria-dual-desc">
              {isPt
                ? 'Portal dedicado reunindo minhas Agent Skills open source para IA, framework SDD, cupons exclusivos de parceiros (Alura, HostGator), roadmaps de estudo e ferramentas para devs.'
                : 'Dedicated hub bringing together my open-source AI Agent Skills, SDD framework, exclusive partner coupons (Alura, HostGator), study roadmaps, and developer tools.'}
            </p>

            <div className="tags">
              {['Agent Skills', 'SDD', 'Cupons', 'Roadmaps', 'Open Source'].map((stk) => (
                <span key={stk} className="tag tag-sm mono">
                  {stk}
                </span>
              ))}
            </div>

            <div className="trajetoria-dual-footer">
              <span className="trajetoria-dual-cta-pill">
                <span>{isPt ? 'Acessar meus recursos' : 'Visit my resources'}</span>
                <span className="arrow-shift" aria-hidden="true">{Icon.arrow}</span>
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* 4. Experiência, Formação & Hard Skills */}
      <section id="experiencia" className="section">
        <div className="container">
          <div className="section-head is-reversed reveal in">
            <div>
              <h2 className="section-title">
                {isPt ? 'Experiência & Formação' : 'Experience & Education'}
              </h2>
              <p className="section-sub">
                {isPt
                  ? 'Trajetória na indústria, pesquisa no CIn/UFPE e stack técnica.'
                  : 'Industry experience, research at CIn/UFPE, and technical stack.'}
              </p>
            </div>
            <span className="tag mono">
              {isPt ? 'Mercado · Pesquisa · Stack' : 'Industry · Research · Stack'}
            </span>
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

      {/* 4b. Líder GEG Certificado (Google for Education Champions) */}
      <section id="geg-lider" className="section">
        <div className="container">
          <div className="section-head reveal in" style={{ marginBottom: 18 }}>
            <div>
              <h2 className="section-title">
                {isPt ? 'Líder GEG Certificado' : 'Certified GEG Leader'}
              </h2>
              <p className="section-sub">
                {isPt
                  ? 'Comunidade oficial Google for Education Champions — conectando educadores em Recife.'
                  : 'Official Google for Education Champions community — connecting educators in Recife.'}
              </p>
            </div>
            <span className="tag mono">Google for Education</span>
          </div>

          <div className="geg-showcase-grid">
            <div
              id="home-geg-recife"
              className="trajetoria-dual-card reveal in"
            >
              <div className="trajetoria-dual-head">
                <div className="trajetoria-dual-title-group">
                  <span className="trajetoria-dual-icon" aria-hidden="true">
                    {Icon.users}
                  </span>
                  <div className="amb-card-head-text">
                    <span className="amb-card-brand mono">
                      Google for Education · Champions
                    </span>
                    <h3 className="trajetoria-dual-title">
                      {isPt
                        ? 'Grupo de Educadores Google (GEG) — Recife'
                        : 'Google Educator Group (GEG) — Recife'}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="trajetoria-dual-desc">
                {isPt
                  ? 'Atuação certificada na rede global de Líderes GEG (Champions Hub & GEG Global) e certificações de Educador Google Nível 1 e Nível 2, apoiando educadores com tecnologia e IA na educação.'
                  : 'Certified leadership in the global GEG Leaders network (Champions Hub & GEG Global) alongside Google Certified Educator Level 1 & Level 2 credentials, supporting educators with tech and AI.'}
              </p>

              <div className="tags">
                {['GEG Recife', 'Educador Nível 1', 'Educador Nível 2', 'Champions Hub'].map((tag) => (
                  <span key={tag} className="tag tag-sm mono">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="trajetoria-dual-footer" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  id="btn-geg-educator-certs"
                  className="trajetoria-dual-cta-pill"
                  onClick={() => setGegCertsOpen(true)}
                >
                  <span>
                    {isPt ? 'Certificados Educador (Nível 1 & 2)' : 'Educator Certificates (Level 1 & 2)'}
                  </span>
                  <span className="arrow-shift" aria-hidden="true">{Icon.arrow}</span>
                </button>
                <a
                  href="https://www.googleforeducommunity.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-yudi-secondary"
                  style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                >
                  Community Hub {Icon.external}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setGegCertsOpen(true)}
              className="geg-cert-card reveal in"
              aria-label={
                isPt
                  ? 'Ver certificados Google for Education'
                  : 'View Google for Education certificates'
              }
            >
              <img
                src="/certificates/geg-leader-certificate.png"
                alt="Google for Education Certified GEG Leader — Larissa Albuquerque"
                className="geg-cert-img"
                loading="lazy"
              />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Cupons Exclusivos (antes do último bloco de Contato) */}
      <section id="cupons-home" className="section">
        <div className="container">
          <div className="section-head is-reversed reveal in">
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
            <span className="tag mono">
              {isPt ? '5 cupons ativos' : '5 active coupons'}
            </span>
          </div>

          <CuponsSection t={t} u={u} lang={lang} idPrefix="home-" />
        </div>
      </section>

      {/* Modal de Certificados Google for Education (Educador Nível 1 & 2 + GEG Leader) */}
      <Modal
        open={gegCertsOpen}
        onClose={() => setGegCertsOpen(false)}
        wide
        label={isPt ? 'Certificados Google for Education' : 'Google for Education Certificates'}
      >
        <div className="modal-inner modal-trajetoria-inner">
          <div className="modal-head">
            <div>
              <span className="modal-kicker mono">GOOGLE FOR EDUCATION</span>
              <h2 className="modal-title">
                {isPt
                  ? 'Certificações de Educadora & Líder GEG'
                  : 'Educator & GEG Leader Certifications'}
              </h2>
            </div>
          </div>

          <div className="geg-modal-grid">
            <div className="geg-modal-cert">
              <div className="geg-modal-cert-head">
                <span className="mono geg-modal-badge">
                  {isPt ? 'Educador Nível 1' : 'Educator Level 1'}
                </span>
                <a
                  href="/certificates/educadores1.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="geg-modal-pdf-link mono"
                >
                  PDF {Icon.external}
                </a>
              </div>
              <a href="/certificates/educadores1.pdf" target="_blank" rel="noreferrer">
                <img
                  src="/certificates/educadores1.png"
                  alt="Google Certified Educator Level 1"
                  className="geg-cert-img"
                />
              </a>
            </div>

            <div className="geg-modal-cert">
              <div className="geg-modal-cert-head">
                <span className="mono geg-modal-badge">
                  {isPt ? 'Educador Nível 2' : 'Educator Level 2'}
                </span>
                <a
                  href="/certificates/educadores2.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="geg-modal-pdf-link mono"
                >
                  PDF {Icon.external}
                </a>
              </div>
              <a href="/certificates/educadores2.pdf" target="_blank" rel="noreferrer">
                <img
                  src="/certificates/educadores2.png"
                  alt="Google Certified Educator Level 2"
                  className="geg-cert-img"
                />
              </a>
            </div>
          </div>

          <div className="geg-modal-cert" style={{ marginTop: 16 }}>
            <div className="geg-modal-cert-head">
              <span className="mono geg-modal-badge">
                {isPt ? 'Líder GEG Certificado' : 'Certified GEG Leader'}
              </span>
              <a
                href="/certificates/geg-leader-certificate.png"
                target="_blank"
                rel="noreferrer"
                className="geg-modal-pdf-link mono"
              >
                {isPt ? 'Abrir imagem' : 'Open image'} {Icon.external}
              </a>
            </div>
            <img
              src="/certificates/geg-leader-certificate.png"
              alt="Google for Education Certified GEG Leader"
              className="geg-cert-img"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
