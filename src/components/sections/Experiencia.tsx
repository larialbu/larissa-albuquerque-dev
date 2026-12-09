import { useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Icon } from '../atoms/Icons';
import { Modal } from '../organisms/Modal';

interface ExperienciaProps {
  t: TranslationSet;
  u: UI;
  lang?: Lang;
}

function calculateDevYears() {
  const today = new Date();
  let years = today.getFullYear() - 2022;
  if (today.getMonth() < 1) years--;
  return Math.max(1, years);
}

export function Experiencia({ t, lang = 'pt' }: ExperienciaProps) {
  const isPt = lang === 'pt';
  const [isOpen, setIsOpen] = useState(false);
  const devYears = calculateDevYears();

  const items = [
    {
      id: 'bbts',
      date: isPt ? 'junho 2026 até o momento' : 'June 2026 to Present',
      current: true,
      company: 'Banco do Brasil Tecnologia e Serviços BBTS (Via Digisystem)',
      role: t.exp_bbts_role,
      desc: t.exp_bbts_desc,
      tags: ['AI Agents', 'RAG', 'MCP', 'Skills', 'NestJS', 'React', 'TypeScript'],
    },
    {
      id: 'senac',
      date: isPt ? 'janeiro 2026 a junho 2026' : 'January 2026 to June 2026',
      current: false,
      company: 'SENAC PERNAMBUCO (MédioTec Senac)',
      role: t.exp_senac_role,
      desc: t.exp_senac_desc,
      tags: ['Docência Tech', 'Node.js', 'React', 'SQL', 'Git', 'Didática'],
    },
    {
      id: 'bb-ntt',
      date: isPt ? 'janeiro 2026 a junho 2026' : 'January 2026 to June 2026',
      current: false,
      company: 'Banco do Brasil (Via NTT DATA)',
      role: t.exp_bb_role,
      desc: t.exp_bb_desc,
      tags: ['Angular', 'Micro Frontends', 'NestJS', 'Jenkins', 'Argo', 'CI/CD', 'DevRel'],
    },
    {
      id: 'bb-qintess',
      date: isPt ? 'julho 2025 a dezembro 2025' : 'July 2025 to December 2025',
      current: false,
      company: 'Banco do Brasil (Via Qintess)',
      role: isPt ? 'Desenvolvedora FULL STACK (Pleno)' : 'Full Stack Developer (Mid Level)',
      desc: t.exp_bb_qintess_desc,
      tags: ['Angular', 'TypeScript', 'APIs REST', 'SQL', 'Fintech'],
    },
    {
      id: 'fcx',
      date: isPt ? 'dezembro 2024 a julho 2025' : 'December 2024 to July 2025',
      current: false,
      company: 'FCx Labs (Ferreira Costa)',
      role: isPt ? 'Desenvolvedora FULL STACK (Pleno)' : 'Full Stack Developer (Mid Level)',
      desc: t.exp_fcx_desc,
      tags: ['React', 'Next.js', 'NestJS', 'Micro Frontends', 'E-commerce'],
    },
    {
      id: 'bsa',
      date: isPt ? 'agosto 2023 a dezembro 2024' : 'August 2023 to December 2024',
      current: false,
      company: 'BSA Tech (Opa Games)',
      role: isPt ? 'Desenvolvedora FULL STACK (Junior)' : 'Full Stack Developer (Junior)',
      desc: t.exp_bsa_desc,
      tags: ['Next.js', 'Django', 'Python', 'WebSockets', 'Dashboards'],
    },
    {
      id: 'cmtech',
      date: isPt ? 'janeiro 2023 a julho 2023' : 'January 2023 to July 2023',
      current: false,
      company: 'CMTech',
      role: t.exp_cmtech_role,
      desc: t.exp_cmtech_desc,
      tags: ['ReactJS', 'SignalR', '.NET Core', 'PostgreSQL', 'MUI'],
    },
  ];

  return (
    <>
      <button
        type="button"
        id="card-experiencia"
        className="trajetoria-dual-card reveal in"
        onClick={() => setIsOpen(true)}
      >
        <div className="trajetoria-dual-head">
          <div className="trajetoria-dual-title-group">
            <span className="trajetoria-dual-icon" aria-hidden="true">
              {Icon.briefcase}
            </span>
            <h3 className="trajetoria-dual-title">{t.exp_h1}</h3>
          </div>
          <span className="trajetoria-dual-open-icon" aria-hidden="true">
            {Icon.external}
          </span>
        </div>

        <p className="trajetoria-dual-desc">
          {isPt
            ? `${devYears}+ anos atuando em Engenharia Full Stack, IA Generativa e liderança técnica em grandes empresas.`
            : `${devYears}+ years in Full Stack Engineering, Generative AI, and technical leadership across 7 companies.`}
        </p>

        <div className="bento-company-strip" aria-hidden="true">
          <span className="bento-mini-pill">BBTS</span>
          <span className="bento-mini-pill">Banco do Brasil</span>
          <span className="bento-mini-pill">SENAC PE</span>
          <span className="bento-mini-pill">FCx Labs</span>
        </div>

        <div className="trajetoria-dual-footer">
          <span className="trajetoria-dual-cta-pill">
            <span>{isPt ? 'Ver linha do tempo' : 'View timeline'}</span>
            <span className="arrow-shift" aria-hidden="true">{Icon.arrow}</span>
          </span>
        </div>

        <svg className="bento-kinetic-geo geo-exp" viewBox="0 0 140 140" fill="none" aria-hidden="true">
          <circle cx="95" cy="95" r="56" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="95" cy="95" r="32" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="56" cy="55" r="6" fill="#FFD23F" stroke="#111318" strokeWidth="1.5" />
        </svg>
      </button>

      <Modal open={isOpen} onClose={() => setIsOpen(false)} wide label={t.exp_h1}>
        <div className="modal-inner modal-trajetoria-inner">
          <div className="modal-trajetoria-head">
            <h2>{t.exp_h1}</h2>
            <p className="modal-trajetoria-sub">
              {isPt
                ? 'Trajetória completa em Engenharia Full Stack, Inteligência Artificial e liderança técnica.'
                : 'Complete career timeline in Full Stack Engineering, Artificial Intelligence, and technical leadership.'}
            </p>
          </div>

          <div className="divider" />

          <div className="career-timeline in-modal">
            {items.map((it) => (
              <div
                key={it.id}
                className={`career-timeline-item ${it.current ? 'current' : ''}`}
              >
                <div className="career-timeline-dot" />
                <div className="career-timeline-content">
                  <div className="career-timeline-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <span className={`chip ${it.current ? 'mint' : ''}`}>
                        {it.current ? '● ' : ''}
                        {it.date}
                      </span>
                      {it.current && (
                        <span className="timeline-badge-current">
                          {isPt ? 'Posição Atual' : 'Current Role'}
                        </span>
                      )}
                    </div>
                    <h3 className="career-item-title">{it.company}</h3>
                    <span className="career-item-role">{it.role}</span>
                  </div>
                  <div
                    className="career-item-desc"
                    dangerouslySetInnerHTML={{ __html: it.desc }}
                  />
                  {it.tags && it.tags.length > 0 && (
                    <div className="tags career-tags" style={{ marginTop: 14 }}>
                      {it.tags.map((tg) => (
                        <span key={tg} className="tag tag-sm">
                          {tg}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
}
