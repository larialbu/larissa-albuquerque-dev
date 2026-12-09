import { useEffect, useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI } from '../../ui';
import { Icon } from '../atoms/Icons';
import { Modal } from '../organisms/Modal';

interface AcademicoProps {
  t: TranslationSet;
  u: UI;
  lang: 'pt' | 'en';
}

const BADGES = [
  'a4c82c09-567a-48fb-883e-91bc6d496a2e',
  '51d15900-a868-4397-ad3a-78de026e0f1f',
  '6ed212c3-515a-4bf8-9bd9-509b6b177e51',
  'b61c0920-a6b7-4afd-806b-dfde84bbd5c9',
  'aa479d0c-7463-46b0-885e-92cc11ec20f6',
  '6c881d4d-5a67-4f9c-987c-68578532381b',
  '8aba53f4-8196-4e6d-ac43-14f18008ed2d',
  'd5e787f1-92bb-4333-bf41-bb07f5012314',
];

const COURSES = [
  'AI Fundamentals',
  'AI for Brainstorming and Planning',
  'AI for Research and Insights',
  'AI for Writing and Communicating',
  'AI for Content Creation',
  'AI for Data Analysis',
  'AI for App Building',
];

export function Academico({ t, lang }: AcademicoProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'historico' | 'projetos' | 'certificados'>('historico');
  const isPt = lang === 'pt';

  // Injeção do script oficial do Credly ao abrir a aba de Certificados no popup
  useEffect(() => {
    if (isOpen && activeTab === 'certificados') {
      const timer = setTimeout(() => {
        const existing = document.getElementById('credly-embed-script');
        if (existing) existing.remove();
        const s = document.createElement('script');
        s.id = 'credly-embed-script';
        s.src = '//cdn.credly.com/assets/utilities/embed.js';
        s.async = true;
        document.body.appendChild(s);
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [isOpen, activeTab]);

  const projects = [
    { id: 'petribu', date: 'ago 2024 – fev 2026', role: t.acad_proj_label_dev, title: t.acad_proj_petribu_title, desc: t.acad_proj_petribu_desc },
    { id: 'gp2', date: 'jan – dez 2025', role: t.acad_proj_label_manager, title: t.acad_proj_gp2_title, desc: t.acad_proj_gp2_desc },
    {
      id: 'porto',
      date: 'fev 2022 – jun 2024',
      role: 'Embarque Digital',
      title: 'Residência Tecnológica com Porto Digital',
      desc: 'Participação na Residência Onboard do Porto Digital, desenvolvendo projetos em parceria com empresas como Accenture, NTT Data e CMTech. Atuação em projetos práticos orientados por especialistas, aplicando conhecimentos adquiridos no programa Embarque Digital.',
    },
    {
      id: 'sidi',
      date: 'nov 2022 – fev 2023',
      role: 'Bolsista Desenvolvedora Front-end',
      title: 'SiDI (PET-Projeto de extensão tecnológica)',
      desc: 'Criação de um chatbot inteligente para o departamento de RH, utilizando Rasa como motor conversacional, Docker para containerização e AWS para hospedagem. Integração com Python (Lambdas e APIs) e Power BI para análise de candidatos.',
    },
  ];

  return (
    <>
      <button
        type="button"
        id="card-academico"
        className="trajetoria-dual-card reveal in"
        onClick={() => setIsOpen(true)}
      >
        <div className="trajetoria-dual-head">
          <div className="trajetoria-dual-title-group">
            <span className="trajetoria-dual-icon" aria-hidden="true">
              {Icon.cap}
            </span>
            <h3 className="trajetoria-dual-title">{t.acad_h1}</h3>
          </div>
          <span className="trajetoria-dual-open-icon" aria-hidden="true">
            {Icon.external}
          </span>
        </div>

        <p className="trajetoria-dual-desc">
          {isPt
            ? 'Mestrado em Ciência da Computação no CIn/UFPE, graduação na UNICAP, projetos de pesquisa e certificados.'
            : "Master's in Computer Science at CIn/UFPE, undergraduate degree at UNICAP, research projects, and certificates."}
        </p>

        <div className="bento-company-strip" aria-hidden="true">
          <span className="bento-mini-pill pill-light">CIn/UFPE</span>
          <span className="bento-mini-pill pill-light">UNICAP</span>
          <span className="bento-mini-pill pill-light">Google AI</span>
          <span className="bento-mini-pill pill-light">8 Badges</span>
        </div>

        <div className="trajetoria-dual-footer">
          <span className="trajetoria-dual-cta-pill">
            <span>{isPt ? 'Ver formação & certificados' : 'View education & certificates'}</span>
            <span className="arrow-shift" aria-hidden="true">{Icon.arrow}</span>
          </span>
        </div>

        <svg className="bento-kinetic-geo geo-acad" viewBox="0 0 140 140" fill="none" aria-hidden="true">
          <rect x="44" y="44" width="76" height="76" rx="14" stroke="currentColor" strokeWidth="1.5" />
          <rect x="64" y="64" width="56" height="56" rx="10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="48" cy="48" r="6" fill="#FF4D2A" stroke="#111318" strokeWidth="1.5" />
        </svg>
      </button>

      <Modal open={isOpen} onClose={() => setIsOpen(false)} wide label={t.acad_h1}>
        <div className="modal-inner modal-trajetoria-inner">
          <div className="modal-trajetoria-head">
            <div className="modal-acad-head-row">
              <h2>
                {activeTab === 'historico'
                  ? t.acad_h1
                  : activeTab === 'projetos'
                    ? t.acad_proj_h1
                    : isPt
                      ? 'Certificados'
                      : 'Certificates'}
              </h2>
              <a
                className="btn btn-ghost btn-sm"
                href="http://lattes.cnpq.br/7448823611009423"
                target="_blank"
                rel="noreferrer"
                id="btn-lattes"
              >
                {Icon.external} {t.acad_lattes_btn}
              </a>
            </div>
            <p className="modal-trajetoria-sub">
              {isPt
                ? 'Mestrado no CIn/UFPE, graduação, projetos de extensão, pesquisa aplicada e certificações oficiais.'
                : "Master's degree at CIn/UFPE, undergraduate degree, extension projects, applied research, and official certifications."}
            </p>
          </div>

          {/* Três tabs dentro do popup: Histórico, Projetos e Certificados */}
          <div className="acad-tabs-container modal-acad-tabs">
            <div className="acad-tabs-pill-wrap" role="tablist" aria-label="Histórico, Projetos ou Certificados">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'historico'}
                className={`acad-tab-btn ${activeTab === 'historico' ? 'active' : ''}`}
                onClick={() => setActiveTab('historico')}
                id="tab-acad-historico"
              >
                {t.acad_h1}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'projetos'}
                className={`acad-tab-btn ${activeTab === 'projetos' ? 'active' : ''}`}
                onClick={() => setActiveTab('projetos')}
                id="tab-acad-projetos"
              >
                {t.acad_proj_h1}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'certificados'}
                className={`acad-tab-btn ${activeTab === 'certificados' ? 'active' : ''}`}
                onClick={() => setActiveTab('certificados')}
                id="tab-acad-certificados"
              >
                {isPt ? 'Certificados' : 'Certificates'}
              </button>
            </div>
          </div>

          {/* Aba 1: Histórico Acadêmico */}
          {activeTab === 'historico' && (
            <div className="modal-acad-grid fade-in" key="tab-content-historico">
              <article className="modal-acad-card">
                <div className="card-meta">
                  <span className="icon-badge">{Icon.cap}</span>
                  <span className="chip mint">● {isPt ? 'Em andamento' : 'In progress'}</span>
                </div>
                <h3>{t.acad_mestrado_title}</h3>
                <span className="mono" style={{ color: 'var(--faint)', fontSize: '0.82rem' }}>
                  Centro de Informática (CIn) UFPE · 2024.2 a 2026.2
                </span>
                <p style={{ fontSize: '.9rem', color: 'var(--muted)', lineHeight: 1.65 }}>
                  {t.acad_mestrado_research}
                </p>
                <div className="tags">
                  {['Engenharia de Software', 'Inteligência Artificial', 'Maturidade de Projetos', 'CIn-UFPE'].map((tag) => (
                    <span key={tag} className="tag tag-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="card-foot">
                  <span className="btn btn-ghost btn-sm is-disabled">{t.acad_mestrado_btn}</span>
                </div>
              </article>

              <article className="modal-acad-card">
                <div className="card-meta">
                  <span className="icon-badge">{Icon.monitor}</span>
                  <span className="chip">{isPt ? 'Concluído' : 'Completed'}</span>
                </div>
                <h3>{t.acad_tecnologo_title}</h3>
                <span className="mono" style={{ color: 'var(--faint)', fontSize: '0.82rem' }}>
                  Universidade Católica de Pernambuco UNICAP · 2022.1 a 2024.1
                </span>
                <p style={{ fontSize: '.9rem', color: 'var(--muted)', lineHeight: 1.65 }}>
                  {t.acad_tecnologo_embarque}
                </p>
                <div className="tags">
                  {['Embarque Digital', 'Porto Digital', 'Sistemas para Internet', 'Full Stack'].map((tag) => (
                    <span key={tag} className="tag tag-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="card-foot">
                  <a
                    className="btn btn-ghost btn-sm"
                    href="https://github.com/orgs/SIN-disciplina-PI5/teams/2024-1-unicapevents"
                    target="_blank"
                    rel="noreferrer"
                    id="btn-tcc"
                  >
                    {Icon.external} {t.acad_tcc_btn}
                  </a>
                </div>
              </article>
            </div>
          )}

          {/* Aba 2: Projetos Acadêmicos */}
          {activeTab === 'projetos' && (
            <div className="modal-acad-proj-list fade-in" key="tab-content-projetos">
              {projects.map((p) => (
                <article key={p.id} id={`acad-${p.id}`} className="modal-acad-card">
                  <div className="card-meta">
                    <span className="chip peach">{p.role}</span>
                    <span className="mono" style={{ color: 'var(--faint)', fontSize: '0.8rem' }}>
                      {p.date}
                    </span>
                  </div>
                  <h3>{p.title}</h3>
                  <p style={{ fontSize: '.9rem', color: 'var(--muted)', lineHeight: 1.65 }}>
                    {p.desc}
                  </p>
                </article>
              ))}
            </div>
          )}

          {/* Aba 3: Certificados (Google AI Professional Certificate + Credly Badges) */}
          {activeTab === 'certificados' && (
            <div className="modal-acad-card fade-in" key="tab-content-certificados">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <span className="chip mint" style={{ marginBottom: 6 }}>Google · Coursera</span>
                  <h3 style={{ marginTop: 4 }}>
                    {isPt ? 'Certificado Profissional Google AI' : 'Google AI Professional Certificate'}
                  </h3>
                  <span className="mono" style={{ fontSize: '.82rem', color: 'var(--faint)' }}>
                    {isPt ? 'Conclusão: 27/07/2026 · 7 Cursos · 8 Badges Credly' : 'Completed: 27/07/2026 · 7 Courses · 8 Credly Badges'}
                  </span>
                </div>

                <a
                  className="btn btn-primary btn-sm"
                  href="https://coursera.org/verify/professional-cert/FLXB2QI17CGK"
                  target="_blank"
                  rel="noreferrer"
                  id="btn-verify-cert"
                >
                  {Icon.external} {isPt ? 'Verificar no Coursera' : 'Verify on Coursera'}
                </a>
              </div>

              <p style={{ color: 'var(--muted)', fontSize: '.9rem', lineHeight: 1.6, margin: '4px 0 8px' }}>
                {isPt
                  ? 'Programa oficial composto por 7 cursos com foco em aplicação prática de IA em pesquisa, comunicação, análise de dados e desenvolvimento de aplicações.'
                  : 'Official 7-course program focused on practical AI application in research, communication, data analysis, and AI app development.'}
              </p>

              <div className="tags cert-tags" style={{ marginBottom: 14 }}>
                {COURSES.map((c) => (
                  <span key={c} className="tag tag-course">
                    {c}
                  </span>
                ))}
              </div>

              <div className="cert-badges-wrapper">
                <span className="cert-badges-label">
                  {isPt ? '8 Badges oficiais emitidas via Credly:' : '8 Official badges issued via Credly:'}
                </span>
                <div className="badges cert-badges-inner">
                  {BADGES.map((id) => (
                    <div
                      key={id}
                      data-iframe-width="150"
                      data-iframe-height="270"
                      data-share-badge-id={id}
                      data-share-badge-host="https://www.credly.com"
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
