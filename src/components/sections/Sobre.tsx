import { useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI } from '../../ui';
import profileImg from '../../assets/larissa.jpeg';
import { Icon } from '../atoms/Icons';
import { Modal } from '../organisms/Modal';

interface SobreProps {
  t: TranslationSet;
  u: UI;
}

const CV_PT =
  'https://www.canva.com/design/DAGtzKKKOHA/DyqCD413aeZ1-S3ExEe-7w/view?utm_content=DAGtzKKKOHA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hfc2496ac09';

// Idade dinâmica (nascida em 11/01/2005)
function calculateAge() {
  const birth = new Date(2005, 0, 11);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

// Anos como dev (atualiza automaticamente todo mês de fevereiro; fev/2027 = 5 anos)
function calculateDevYears() {
  const today = new Date();
  let years = today.getFullYear() - 2022;
  if (today.getMonth() < 1) years--; // 0 = janeiro, 1 = fevereiro
  return Math.max(1, years);
}

export function Sobre({ t, u }: SobreProps) {
  const [open, setOpen] = useState(false);
  const age = calculateAge().toString();
  const devYears = calculateDevYears();
  const summary = t.summary_content.replace('{age}', age);

  return (
    <header id="sobre" className="hero-yudi-section">
      <div className="container">
        {/* Banner Pill superior estilo Yudi Ganeko */}
        <div className="hero-yudi-top-banner-wrap">
          <button
            type="button"
            className="hero-yudi-top-pill"
            onClick={() => setOpen(true)}
            id="hero-banner-pill"
          >
            <span className="hero-yudi-dot" />
            <span>
              Disponível para projetos & parcerias em{' '}
              <strong className="text-truffle">IA & Engenharia Full Stack</strong>
            </span>
            <span className="arrow-shift" aria-hidden="true">→</span>
          </button>
        </div>

        {/* Hero Split Layout idêntico ao de Yudi Ganeko */}
        <div className="hero-yudi-grid">
          {/* Coluna 1 (Esquerda): Foto aspect-[4/5] + Oi! Eu sou a + Nome + dev sênior há 4+ anos */}
          <div className="hero-yudi-profile reveal in">
            <div className="hero-yudi-photo-box">
              <img
                src={profileImg}
                alt="Larissa Albuquerque"
                className="hero-yudi-photo"
              />
            </div>

            <div className="hero-yudi-headings">
              <span className="hero-yudi-greet">Oi! Eu sou a</span>
              <h1 className="hero-yudi-name">
                Larissa Albuquerque :)
              </h1>
              <span className="hero-yudi-badge">
                dev há {devYears}+ anos 👩‍💻
              </span>
            </div>
          </div>

          {/* Coluna 2 (Direita): Proposta Atual + Tags + Ações + Redes */}
          <div className="hero-yudi-content reveal in">
            {/* Chamada Principal de Foco Atual */}
            <div className="hero-yudi-focus-box">
              <p className="hero-yudi-focus-text">
                Hoje, atuo como{' '}
                <strong className="text-truffle">
                  Desenvolvedora de Software Sênior @ BBTS
                </strong>{' '}
                e{' '}
                <strong className="text-truffle">
                  mestranda em Ciência da Computação no CIn/UFPE
                </strong>,
              </p>
              <p className="hero-yudi-focus-sub">
                construindo soluções escaláveis com{' '}
                <strong className="text-blue">
                  IA Generativa, AI Agents, RAG & MCP
                </strong>.
              </p>
            </div>

            {/* Badges de Stack Técnica */}
            <div className="hero-yudi-tags">
              {['IA Generativa', 'AI Agents', 'RAG', 'MCP', 'NestJS', 'React', 'TypeScript'].map((tag) => (
                <span key={tag} className="tag tag-sm mono">
                  {tag}
                </span>
              ))}
            </div>

            {/* Botões de Ação estilo Yudi */}
            <div className="hero-yudi-actions">
              <button
                className="btn btn-yudi-primary"
                onClick={() => setOpen(true)}
                id="btn-open-summary"
              >
                {u.read_more} <span className="arrow">→</span>
              </button>
              <a
                className="btn btn-yudi-secondary"
                href={CV_PT}
                target="_blank"
                rel="noreferrer"
                id="btn-cv-pt"
              >
                {Icon.download} {t.cv_button_pt}
              </a>
            </div>

            {/* Redes Sociais no formato inline com link terracotta idêntico ao Yudi */}
            <p className="hero-yudi-socials-inline">
              E também no{' '}
              <a
                href="https://www.instagram.com/lari.devcode"
                target="_blank"
                rel="noreferrer"
                className="yudi-social-link"
              >
                {Icon.instagram} Instagram
              </a>
              ,{' '}
              <a
                href="https://www.linkedin.com/in/larissa-azevedo-albuquerque/"
                target="_blank"
                rel="noreferrer"
                className="yudi-social-link"
              >
                {Icon.linkedin} LinkedIn
              </a>{' '}
              e{' '}
              <a
                href="https://github.com/larissa-albuquerque"
                target="_blank"
                rel="noreferrer"
                className="yudi-social-link"
              >
                {Icon.github} GitHub
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label={t.summary_label}>
        <div className="modal-inner">
          <span className="chip">{t.summary_label}</span>
          <h2>Larissa Albuquerque</h2>
          <p dangerouslySetInnerHTML={{ __html: summary }} />
        </div>
      </Modal>
    </header>
  );
}
