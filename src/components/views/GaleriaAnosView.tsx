import { useState } from 'react';
import type { Lang } from '../../ui';
import { Modal } from '../organisms/Modal';

interface GaleriaAnosViewProps {
  lang: Lang;
}

interface YearPhoto {
  src: string;
  alt: string;
  caption: { pt: string; en: string };
}

interface YearEntry {
  year: string;
  title: { pt: string; en: string };
  summary: { pt: string; en: string };
  highlights: { pt: string[]; en: string[] };
  photos: YearPhoto[];
}

const YEAR_GALLERY: YearEntry[] = [
  {
    year: '2026',
    title: {
      pt: 'Sênior, IA Generativa, Docência & Embaixadorias',
      en: 'Senior Engineer, Generative AI, Teaching & Ambassadorships',
    },
    summary: {
      pt: 'Um ano de consolidação técnica e impacto em múltiplas frentes: atuação como Desenvolvedora Sênior na BBTS construindo soluções com IA Generativa, AI Agents, RAG e MCP; passagem pelo Banco do Brasil (NTT DATA); experiência como docente no SENAC Pernambuco; conquista do Google Student Ambassador e certificação Google AI, além da expansão da RFEC e do Mestrado no CIn/UFPE.',
      en: 'A milestone year of technical consolidation and community impact: Senior Software Engineer at BBTS building Generative AI, AI Agents, RAG, and MCP solutions; Banco do Brasil (NTT DATA); teaching tech at SENAC Pernambuco; Google Student Ambassador & Google AI Professional Certificate; expanding RFEC and advancing the MSc at CIn/UFPE.',
    },
    highlights: {
      pt: ['Dev Sênior @ BBTS', 'Docência SENAC PE', 'Google Student Ambassador', 'RFEC & Tech Woman'],
      en: ['Senior Dev @ BBTS', 'Teaching at SENAC PE', 'Google Student Ambassador', 'RFEC & Tech Woman'],
    },
    photos: [
      {
        src: '/communities/rfec-palestra.jpg',
        alt: 'Larissa palestrando na RFEC sobre o impacto da IA',
        caption: {
          pt: 'Palestra na RFEC — Impacto da IA nos dias atuais',
          en: 'Talk at RFEC — The impact of AI today',
        },
      },
      {
        src: '/communities/rfec-comunidade.jpg',
        alt: 'Encontro presencial da Recife Front-End Community',
        caption: {
          pt: 'Casa cheia no meetup presencial da RFEC em Recife',
          en: 'Full house at the RFEC in-person meetup in Recife',
        },
      },
      {
        src: '/communities/tech-woman-mentoria.jpg',
        alt: 'Mentoria individual no programa Tech Woman do Porto Digital',
        caption: {
          pt: 'Mentoria individual no Tech Woman · Porto Digital',
          en: 'One-on-one mentoring at Tech Woman · Porto Digital',
        },
      },
      {
        src: '/ambassadors/google-gemini-ativacao.jpg',
        alt: 'Larissa em ativação presencial do Google Gemini',
        caption: {
          pt: 'Ativação presencial Google Gemini · Google Student Ambassador',
          en: 'In-person Google Gemini activation · Google Student Ambassador',
        },
      },
    ],
  },
  {
    year: '2025',
    title: {
      pt: 'Banco do Brasil, FCx Labs, Liderança no GP2 & Comunidades',
      en: 'Banco do Brasil, FCx Labs, GP2 Leadership & Communities',
    },
    summary: {
      pt: 'Ano de grande salto em escala corporativa: atuação como Desenvolvedora Full Stack Pleno na FCx Labs (Ferreira Costa) com React, Next.js, NestJS e Micro Frontends, seguida pela chegada ao Banco do Brasil (Qintess). Em paralelo, coordenação de iniciativas no grupo de pesquisa GP2 e fortalecimento de mentorias e eventos em Recife.',
      en: 'Major leap in enterprise engineering scale: Mid-Level Full Stack Developer at FCx Labs (Ferreira Costa) working with React, Next.js, NestJS, and Micro Frontends, followed by joining Banco do Brasil (Qintess). Alongside industry work, leading research operations at GP2 and scaling mentorships in Recife.',
    },
    highlights: {
      pt: ['Banco do Brasil', 'FCx Labs (Ferreira Costa)', 'Gestão GP2', 'Micro Frontends'],
      en: ['Banco do Brasil', 'FCx Labs', 'GP2 Management', 'Micro Frontends'],
    },
    photos: [],
  },
  {
    year: '2024',
    title: {
      pt: 'Graduação Concluída, Mestrado no CIn/UFPE & Usina Petribú',
      en: 'Graduation, MSc at CIn/UFPE & Industrial Software',
    },
    summary: {
      pt: 'Conclusão da graduação em Sistemas para Internet na UNICAP (Embarque Digital / Porto Digital) e aprovação no Mestrado em Ciência da Computação no Centro de Informática da UFPE. Também foi o ano de evoluir projetos de alta complexidade na BSA Tech e iniciar o desenvolvimento do sistema modular industrial da Usina Petribú.',
      en: 'Graduated in Internet Systems at UNICAP (Embarque Digital / Porto Digital) and entered the Master’s program in Computer Science at CIn/UFPE. Also delivered complex web products at BSA Tech and started engineering the modular industrial platform for Usina Petribú.',
    },
    highlights: {
      pt: ['Formada pela UNICAP', 'Mestrado CIn/UFPE', 'Usina Petribú', 'BSA Tech'],
      en: ['UNICAP Graduate', 'MSc at CIn/UFPE', 'Usina Petribú', 'BSA Tech'],
    },
    photos: [],
  },
  {
    year: '2023',
    title: {
      pt: 'Estreia na Indústria de Software (CMTech & BSA Tech)',
      en: 'First Industry Roles (CMTech & BSA Tech)',
    },
    summary: {
      pt: 'O ano em que o código saiu da sala de aula direto para sistemas reais em produção. Iniciei na CMTech desenvolvendo aplicações com ReactJS, .NET Core, SignalR e PostgreSQL e avancei para Desenvolvedora Full Stack Júnior na BSA Tech (Opa Games), construindo dashboards em tempo real com Next.js, Django e WebSockets.',
      en: 'The year code moved from the classroom straight into live production systems. Started at CMTech building applications with ReactJS, .NET Core, SignalR, and PostgreSQL, then stepped up to Junior Full Stack Developer at BSA Tech (Opa Games) with Next.js, Django, and WebSockets.',
    },
    highlights: {
      pt: ['CMTech', 'BSA Tech (Opa Games)', 'React & .NET Core', 'Next.js & Python'],
      en: ['CMTech', 'BSA Tech (Opa Games)', 'React & .NET Core', 'Next.js & Python'],
    },
    photos: [],
  },
  {
    year: '2022',
    title: {
      pt: 'UNICAP, Embarque Digital, Porto Digital & SiDI',
      en: 'UNICAP, Embarque Digital, Porto Digital & SiDI',
    },
    summary: {
      pt: 'Ingresso na graduação em Sistemas para Internet na UNICAP como bolsista do programa Embarque Digital, vivendo o ecossistema do Porto Digital na Residência Tecnológica Onboard (projetos com Accenture, NTT Data e CMTech) e desenvolvendo meu primeiro chatbot com IA (Rasa, Python, Docker e AWS) como bolsista no SiDI.',
      en: 'Started the Internet Systems degree at UNICAP through the Embarque Digital scholarship, joining Porto Digital’s Onboard Tech Residency (projects with Accenture, NTT Data, and CMTech) and building my first AI chatbot (Rasa, Python, Docker, AWS) as a Front-end fellow at SiDI.',
    },
    highlights: {
      pt: ['Embarque Digital', 'Residência Porto Digital', 'Bolsista SiDI', 'Primeiro Chatbot IA'],
      en: ['Embarque Digital', 'Porto Digital Residency', 'SiDI Fellowship', 'First AI Chatbot'],
    },
    photos: [],
  },
  {
    year: '2021',
    title: {
      pt: 'O Início na Área de Tecnologia',
      en: 'The Beginning in Tech',
    },
    summary: {
      pt: 'Onde tudo começou: primeiros passos em lógica de programação, algoritmos e desenvolvimento web com HTML, CSS e JavaScript. O ano de descoberta que despertou a paixão por transformar ideias em software e abriu as portas para toda a minha trajetória na engenharia.',
      en: 'Where it all began: first steps into programming logic, algorithms, and web development with HTML, CSS, and JavaScript. The year of discovery that sparked a passion for turning ideas into software and launched my engineering journey.',
    },
    highlights: {
      pt: ['Primeiros códigos', 'Lógica & Web', 'HTML · CSS · JS', 'Decisão pela Tech'],
      en: ['First lines of code', 'Logic & Web', 'HTML · CSS · JS', 'Choosing Tech'],
    },
    photos: [],
  },
];

export function GaleriaAnosView({ lang }: GaleriaAnosViewProps) {
  const isPt = lang === 'pt';
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    src: string;
    alt: string;
    caption: string;
    year: string;
  } | null>(null);

  const visibleYears =
    selectedYear === 'all'
      ? YEAR_GALLERY
      : YEAR_GALLERY.filter((entry) => entry.year === selectedYear);

  return (
    <div id="view-panel-galeria" className="view-panel fade-in">
      <section className="section view-panel-section">
        <div className="container">
          <div className="section-head reveal in" style={{ marginBottom: 24 }}>
            <div>
              <h2 className="section-title">
                {isPt ? 'Galeria dos Anos (2021 — 2026)' : 'Yearly Gallery (2021 — 2026)'}
              </h2>
              <p className="section-sub" style={{ maxWidth: 620 }}>
                {isPt
                  ? 'Um registro cronológico da minha caminhada na tecnologia desde 2021 — cada ano com suas conquistas, aprendizados e memórias.'
                  : 'A chronological archive of my journey in tech since 2021 — each year with its milestones, learnings, and memories.'}
              </p>
            </div>
          </div>

          {/* Seletor de Anos em Pílula */}
          <div className="roadmap-switch-wrap reveal in" style={{ marginBottom: 32 }}>
            <nav className="roadmap-switch" aria-label={isPt ? 'Filtrar por ano' : 'Filter by year'}>
              <button
                type="button"
                className={`roadmap-switch-item ${selectedYear === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedYear('all')}
              >
                {isPt ? 'Todos os anos' : 'All years'}
              </button>
              {YEAR_GALLERY.map((entry) => (
                <button
                  key={entry.year}
                  type="button"
                  className={`roadmap-switch-item ${selectedYear === entry.year ? 'active' : ''}`}
                  onClick={() => setSelectedYear(entry.year)}
                >
                  {entry.year}
                </button>
              ))}
            </nav>
          </div>

          {/* Linha do Tempo / Galeria por Ano */}
          <div className="years-gallery-list panel-morph" key={selectedYear}>
            {visibleYears.map((entry, idx) => (
              <article key={entry.year} id={`year-${entry.year}`} className="year-card reveal in">
                <div className="year-card-header">
                  <span
                    className={`year-pill mono year-pill-${
                      idx % 3 === 0 ? 'klein' : idx % 3 === 1 ? 'sun' : 'coral'
                    }`}
                  >
                    <span
                      className={`marquee-geo ${
                        idx % 3 === 0 ? 'geo-circle' : idx % 3 === 1 ? 'geo-triangle' : 'geo-square'
                      }`}
                      aria-hidden="true"
                    />
                    {entry.year}
                  </span>
                  <h3 className="year-card-title">{entry.title[lang]}</h3>
                </div>

                <p className="year-card-summary">{entry.summary[lang]}</p>

                <div className="tags" style={{ marginTop: 2 }}>
                  {entry.highlights[lang].map((hl) => (
                    <span key={hl} className="tag tag-sm mono">
                      {hl}
                    </span>
                  ))}
                </div>

                {entry.photos.length > 0 && (
                  <div className="year-photos-masonry">
                    {entry.photos.map((photo) => (
                      <button
                        key={photo.src}
                        type="button"
                        className="year-photo-loose"
                        aria-label={photo.alt}
                        onClick={() =>
                          setLightboxPhoto({
                            src: photo.src,
                            alt: photo.alt,
                            caption: photo.caption[lang],
                            year: entry.year,
                          })
                        }
                      >
                        <img src={photo.src} alt={photo.alt} loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox limpo para ampliar a foto */}
      <Modal
        open={!!lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
        wide
        label={lightboxPhoto ? `${lightboxPhoto.year} · ${lightboxPhoto.caption}` : ''}
      >
        {lightboxPhoto && (
          <div className="modal-inner modal-trajetoria-inner" style={{ alignItems: 'center', padding: 20 }}>
            <div className="year-lightbox-frame">
              <img src={lightboxPhoto.src} alt={lightboxPhoto.alt} />
            </div>
            <div className="year-lightbox-caption">
              <span className="year-pill mono">{lightboxPhoto.year}</span>
              <span>{lightboxPhoto.caption}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
