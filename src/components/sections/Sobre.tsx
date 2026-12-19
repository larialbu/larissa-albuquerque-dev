import { useEffect, useRef, useState } from 'react';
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

const HERO_ROLES = [
  'ENG. FULL STACK & IA',
  'AI AGENTS · RAG · MCP',
  'MESTRANDA @ CIN/UFPE',
  'GOOGLE AMBASSADOR',
];

export function Sobre({ t, u }: SobreProps) {
  const [open, setOpen] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedText, setTypedText] = useState(HERO_ROLES[0]);
  const sculptureRef = useRef<HTMLDivElement>(null);
  const age = calculateAge().toString();
  const devYears = calculateDevYears();
  const summary = t.summary_content.replace('{age}', age);

  // Typewriter cycling readout for Space Age role pill (inspired by live kinetic hero indicators)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const full = HERO_ROLES[roleIdx];
    let charIdx = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (!deleting) {
        charIdx++;
        setTypedText(full.slice(0, charIdx));
        if (charIdx < full.length) {
          timer = setTimeout(step, 46);
        } else {
          timer = setTimeout(() => {
            deleting = true;
            step();
          }, 2100);
        }
      } else {
        charIdx--;
        setTypedText(full.slice(0, charIdx));
        if (charIdx > 0) {
          timer = setTimeout(step, 26);
        } else {
          setRoleIdx((prev) => (prev + 1) % HERO_ROLES.length);
        }
      }
    };

    timer = setTimeout(step, 180);
    return () => clearTimeout(timer);
  }, [roleIdx]);

  // Spring-damped 60fps pointer parallax for the Space Age orbital sculpture
  useEffect(() => {
    const el = sculptureRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let active = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      el.style.setProperty('--mx', currentX.toFixed(4));
      el.style.setProperty('--my', currentY.toFixed(4));

      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        active = false;
      }
    };

    const startLoop = () => {
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.35)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.35)));
      targetX = nx;
      targetY = ny;
      startLoop();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      startLoop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const marqueeItems = [
    'IA Generativa',
    'AI Agents',
    'RAG',
    'MCP',
    'Context Engineering',
    'NestJS',
    'React',
    'TypeScript',
    'CIn/UFPE',
    'BBTS',
  ];

  return (
    <header id="sobre" className="hero-orbital-section">
      <div className="container">
        <div className="hero-orbital-grid">
          {/* Coluna Esquerda Solta: Tipografia Editorial + Botões + Redes em Pílulas */}
          <div className="hero-orbital-copy">
            <div className="hero-status-capsule hero-stagger-1">
              <span className="hero-status-dot" aria-hidden="true" />
              <span className="hero-index mono">RECIFE · BR</span>
              <span className="hero-meta-sep" aria-hidden="true" />
              <span className="hero-index mono">DEV {devYears} ANOS</span>
            </div>

            <h1 className="hero-display-title hero-stagger-2">
              Larissa
              <br />
              Albuquerque<span className="hero-coral-dot" aria-hidden="true">.</span>
            </h1>

            <p className="hero-statement hero-stagger-3">
              Líder <span className="hero-inline-badge badge-sun">GEG Recife</span>,
              Desenvolvedora de Software Sênior{' '}
              <span className="hero-inline-badge badge-klein">@ BBTS</span> e mestranda em Ciência
              da Computação no{' '}
              <span className="hero-inline-badge badge-coral">CIn/UFPE</span>, construindo sistemas
              escaláveis com <strong>IA Generativa, AI Agents, RAG &amp; MCP</strong>.
            </p>

            <div className="hero-cta-row hero-stagger-4">
              <button
                type="button"
                className="btn-studio-primary"
                onClick={() => setOpen(true)}
                id="btn-open-summary"
              >
                <span>{u.read_more}</span>
                <span className="arrow-shift" aria-hidden="true">
                  {Icon.arrow}
                </span>
              </button>

              <a
                className="btn-studio-outline"
                href={CV_PT}
                target="_blank"
                rel="noreferrer"
                id="btn-cv-pt"
              >
                {Icon.download} <span>{t.cv_button_pt}</span>
              </a>
            </div>

            <div className="hero-orbital-socials hero-stagger-5">
              <a
                href="https://www.instagram.com/lari.devcode"
                target="_blank"
                rel="noreferrer"
                className="orbital-social-pill pill-coral"
              >
                {Icon.instagram}
                <span>Instagram</span>
              </a>
              <a
                href="https://www.linkedin.com/in/larissa-azevedo-albuquerque/"
                target="_blank"
                rel="noreferrer"
                className="orbital-social-pill pill-klein"
              >
                {Icon.linkedin}
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/larialbu"
                target="_blank"
                rel="noreferrer"
                className="orbital-social-pill pill-sun"
              >
                {Icon.github}
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Coluna Direita Solta: Escultura Space Age Dome + Elementos Bauhaus Interativos */}
          <div className="hero-orbital-visual hero-stagger-3">
            <div className="orbital-sculpture" ref={sculptureRef}>
              {/* Disco Solar Bauhaus atrás da foto (camada profunda) */}
              <div className="orbital-sun-disc" aria-hidden="true" />

              {/* Triângulo Bauhaus Flutuante à esquerda superior */}
              <div className="orbital-spark-badge" aria-hidden="true">
                <span className="triad-circle" />
              </div>

              {/* Anel Orbital Space Age tracejado + fluxo contínuo e satélites geométricos */}
              <svg
                className="orbital-ring-svg"
                viewBox="0 0 320 380"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  className="orbital-track-dash"
                  x="10"
                  y="10"
                  width="300"
                  height="360"
                  rx="150"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="7 7"
                />
                <circle
                  className="orbital-node-blue"
                  cx="52"
                  cy="54"
                  r="8"
                  fill="#1A4BFF"
                  stroke="#111318"
                  strokeWidth="1.5"
                />
                <rect
                  className="orbital-node-coral"
                  x="272"
                  y="302"
                  width="14"
                  height="14"
                  rx="2.5"
                  transform="rotate(18 272 302)"
                  fill="#FF4D2A"
                  stroke="#111318"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Bloco Geométrico Coral no canto inferior direito */}
              <div className="orbital-coral-block" aria-hidden="true" />

              {/* Foto em Domo Space Age Solto com reflexo especular 3D */}
              <div className="orbital-photo-dome">
                <img
                  src={profileImg}
                  alt="Larissa Albuquerque"
                  className="hero-yudi-photo"
                />
                <span className="orbital-dome-sheen" aria-hidden="true" />
              </div>

              {/* Cápsula Vertical Flutuante com a Tríade Bauhaus (● ■ ▲) */}
              <div className="orbital-triad-float" aria-hidden="true">
                <span className="triad-circle" />
                <span className="triad-square" />
                <span className="triad-triangle" />
              </div>

              {/* Pílula Flutuante Space Age com Typewriter Dinâmico */}
              <div className="orbital-exp-pill mono" aria-live="polite">
                <span className="orbital-exp-dot" aria-hidden="true" />
                <span>{typedText}</span>
                <span className="orbital-cursor" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa Cinética Bauhaus (Círculo Azul · Quadrado Vermelho · Triângulo Amarelo) */}
      <div className="bauhaus-marquee-wrap" aria-hidden="true">
        <div className="bauhaus-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="bauhaus-marquee-item">
              <span
                className={`marquee-geo ${
                  idx % 3 === 0 ? 'geo-circle' : idx % 3 === 1 ? 'geo-square' : 'geo-triangle'
                }`}
              />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} wide label={t.summary_label}>
        <div className="modal-inner">
          <div className="summary-dossier-head">
            <div className="summary-dossier-avatar">
              <img src={profileImg} alt="Larissa Albuquerque" />
            </div>
            <div className="summary-dossier-meta">
              <span className="mono summary-dossier-loc">RECIFE · BR · DEV {devYears} ANOS</span>
              <h2>Larissa Albuquerque</h2>
              <div className="summary-dossier-pills">
                <span className="chip mint">Dev Sênior @ BBTS</span>
                <span className="chip peach">Mestrado CIn/UFPE</span>
                <span className="chip">Google Student Ambassador</span>
              </div>
            </div>
          </div>

          <div className="divider" />

          <div className="summary-dossier-body" dangerouslySetInnerHTML={{ __html: summary }} />

          <div className="summary-dossier-actions">
            <a
              className="btn btn-yudi-primary"
              href={CV_PT}
              target="_blank"
              rel="noreferrer"
            >
              {Icon.download} <span>{t.cv_button_pt}</span>
            </a>
            <a
              className="btn btn-yudi-secondary"
              href="https://www.linkedin.com/in/larissa-azevedo-albuquerque/"
              target="_blank"
              rel="noreferrer"
            >
              {Icon.linkedin} <span>LinkedIn</span>
            </a>
            <a
              className="btn btn-yudi-secondary"
              href="https://github.com/larialbu"
              target="_blank"
              rel="noreferrer"
            >
              {Icon.github} <span>GitHub</span>
            </a>
          </div>
        </div>
      </Modal>
    </header>
  );
}
