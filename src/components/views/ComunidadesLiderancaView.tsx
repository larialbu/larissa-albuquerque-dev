import { useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Icon } from '../atoms/Icons';
import { Modal } from '../organisms/Modal';

interface ComunidadesLiderancaViewProps {
  t: TranslationSet;
  u: UI;
  lang: Lang;
  embedded?: boolean;
}

interface CommunityPhoto {
  src: string;
  alt: string;
  caption: string;
}

interface CommunityDetail {
  id: string;
  category: string;
  title: string;
  role: string;
  org: string;
  desc: string;
  impactTitle: string;
  impacts: string[];
  tags: string[];
  photos?: CommunityPhoto[];
  links?: { label: string; href: string }[];
}

export function ComunidadesLiderancaView({ t, u, lang, embedded = false }: ComunidadesLiderancaViewProps) {
  const [selectedDetail, setSelectedDetail] = useState<CommunityDetail | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const isPt = lang === 'pt';

  const openDetail = (item: CommunityDetail) => {
    setActivePhotoIndex(0);
    setSelectedDetail(item);
  };

  const initiatives: CommunityDetail[] = [
    {
      id: 'rfec',
      category: isPt ? 'Fundação & Liderança' : 'Founding & Leadership',
      role: isPt ? 'Fundadora & Líder de Comunidade' : 'Founder & Community Leader',
      org: 'RFEC – Recife Front-End Community',
      title: t.proj_rfec_title,
      desc: t.proj_rfec_desc,
      impactTitle: t.proj_rfec_impact,
      impacts: [
        t.proj_rfec_impact_1,
        t.proj_rfec_impact_2,
        isPt
          ? 'Criação de pontes com empresas tech, hubs de inovação e palestrantes renomados.'
          : 'Building bridges between tech companies, innovation hubs, and top-tier speakers.',
        isPt
          ? 'Espaço inclusivo com foco em aumentar a presença feminina e impulsionar novos talentos.'
          : 'Inclusive space dedicated to boosting women presence and empowering new tech talent.',
      ],
      tags: ['Liderança', 'Meetups', 'Front-End', 'Comunidade Tech', 'Recife'],
      photos: [
        {
          src: '/communities/rfec-palestra.jpg',
          alt: isPt ? 'Larissa palestrando na RFEC sobre o impacto da IA' : 'Larissa speaking at RFEC on the impact of AI',
          caption: isPt ? 'Palestra na RFEC — Impacto da IA nos dias atuais' : 'Talk at RFEC — Impact of AI today',
        },
        {
          src: '/communities/rfec-comunidade.jpg',
          alt: isPt ? 'Foto oficial da comunidade Recife Front-End Community reunida' : 'Official Recife Front-End Community group photo',
          caption: isPt ? 'Casa cheia no meetup presencial da RFEC em Recife' : 'Full house at the RFEC in-person meetup in Recife',
        },
      ],
      links: [
        { label: 'LinkedIn RFEC', href: 'https://www.linkedin.com/in/larissa-azevedo-albuquerque/' },
        { label: 'Instagram @lari.devcode', href: 'https://www.instagram.com/lari.devcode' },
      ],
    },
    {
      id: 'porto-digital',
      category: isPt ? 'Tutoria & Residência Tecnológica' : 'Tutoring & Tech Residency',
      role: isPt ? 'Tutora & Residente de Tecnologia' : 'Tutor & Technology Resident',
      org: 'Porto Digital · Embarque Digital & Tech Woman',
      title: isPt ? 'Tutoria no Porto Digital & Tech Woman' : 'Tutoring at Porto Digital & Tech Woman',
      desc: isPt
        ? 'Atuação de destaque no ecossistema do Porto Digital (um dos maiores parques tecnológicos do Brasil). Mentora individual de mulheres no Tech Woman apoiando transição de carreira e capacitação em desenvolvimento de software, além de participação na Residência Onboard com projetos para gigantes como Accenture, NTT Data e CMTech.'
        : 'Prominent leadership within the Porto Digital ecosystem (one of the largest tech parks in Latin America). Individual mentor for women in the Tech Woman program supporting career transition, combined with residency projects for enterprise leaders like Accenture, NTT Data, and CMTech.',
      impactTitle: isPt ? 'Impacto na Tutoria e Formação' : 'Impact on Tutoring & Mentorship',
      impacts: [
        isPt ? 'Mentoria individual para mulheres em transição de carreira no Tech Woman' : 'One-on-one mentorship for women in career transition at Tech Woman',
        isPt ? 'Desenvolvimento de projetos reais na Residência Onboard do Porto Digital' : 'Hands-on software delivery within Porto Digital Onboard Residency',
        isPt ? 'Apoio a novos alunos do programa de bolsas Embarque Digital' : 'Guidance and support for Embarque Digital scholarship students',
      ],
      tags: ['Porto Digital', 'Embarque Digital', 'Tech Woman', 'Mentoria', 'Inclusão'],
      photos: [
        {
          src: '/communities/tech-woman-mentoria.jpg',
          alt: isPt ? 'Larissa realizando mentoria individual no programa Tech Woman do Porto Digital' : 'Larissa mentoring at Porto Digital Tech Woman program',
          caption: isPt ? 'Mentoria individual no programa Tech Woman · Porto Digital' : 'One-on-one mentorship at Tech Woman · Porto Digital',
        },
      ],
    },
    {
      id: 'campus-party',
      category: isPt ? 'Curadoria & Palestras' : 'Curatorship & Speaking',
      role: isPt ? 'Curadora, Palestrante & Mentora' : 'Curator, Speaker & Mentor',
      org: 'Campus Party & Rec’n’Play',
      title: isPt ? 'Curadoria na Campus Party & Rec’n’Play' : 'Curatorship at Campus Party & Rec’n’Play',
      desc: isPt
        ? 'Participação ativa nos maiores eventos de tecnologia do país. Curadoria de conteúdos técnicos, condução de palestras sobre Engenharia de Software, Front-End Moderno e Inteligência Artificial, e atuação como mentora e jurada em Hackathons de inovação.'
        : 'Active participation in the premier tech festivals in the country. Technical curatorship, delivering talks on Modern Front-End, Software Engineering, and Artificial Intelligence, alongside mentoring and judging innovation hackathons.',
      impactTitle: isPt ? 'Destaques em Eventos & Hackathons' : 'Event & Hackathon Highlights',
      impacts: [
        t.proj_mentoria_impact_2,
        t.proj_hackathons_impact_1,
        t.proj_hackathons_impact_2,
        isPt ? 'Workshops práticos sobre IA Generativa e desenvolvimento web moderno' : 'Hands-on workshops on Generative AI and modern web dev',
      ],
      tags: ['Campus Party', 'Rec’n’Play', 'Palestrante', 'Hackathons', 'IA Generativa'],
    },
  ];

  return (
    <div id="view-panel-comunidades" className={embedded ? 'fade-in' : 'view-panel fade-in'}>
      <section
        className={embedded ? 'section' : 'section view-panel-section'}
        style={embedded ? { paddingTop: 0 } : undefined}
      >
        <div className="container">
          {embedded ? (
            <div className="unified-sub-head" style={{ marginBottom: 18 }}>
              <h3>
                {isPt ? 'Comunidades & Liderança' : 'Communities & Leadership'}
              </h3>
            </div>
          ) : (
            <div className="section-head reveal in">
              <div>
                <h2 className="section-title">
                  {isPt ? 'Liderança, Comunidades & Impacto Social' : 'Leadership, Communities & Social Impact'}
                </h2>
                <p className="section-sub" style={{ maxWidth: 660 }}>
                  {isPt
                    ? 'Fortalecimento do ecossistema de tecnologia, capacitação de mulheres e multiplicação de conhecimento através de comunidades e eventos.'
                    : 'Fostering tech ecosystems, empowering women in engineering, and scaling knowledge across developer communities and conferences.'}
                </p>
              </div>
            </div>
          )}

          <div className="comm-grid">
            {initiatives.map((item) => {
              const hasPhotos = Boolean(item.photos && item.photos.length > 0);
              const isWide = item.id === 'rfec';
              return (
                <button
                  type="button"
                  key={item.id}
                  id={`card-comm-${item.id}`}
                  className={`comm-card reveal in ${isWide ? 'is-featured' : ''}`}
                  onClick={() => openDetail(item)}
                >
                  {hasPhotos && item.photos && (
                    <div className={`comm-card-gallery count-${Math.min(item.photos.length, 2)}`}>
                      {item.photos.slice(0, 2).map((photo) => (
                        <div key={photo.src} className="comm-card-photo-wrap">
                          <img src={photo.src} alt={photo.alt} loading="lazy" />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="comm-card-body">
                    <div className="comm-card-meta">
                      <span className="comm-card-org mono">{item.org}</span>
                      <span className="comm-card-cat">{item.category}</span>
                    </div>

                    <h3 className="comm-card-title">{item.title}</h3>

                    <p className="comm-card-desc clamp">{item.desc}</p>

                    <div className="tags" style={{ marginTop: 4 }}>
                      {item.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="tag tag-sm mono">{tag}</span>
                      ))}
                    </div>

                    <div className="comm-card-footer">
                      <span className="trajetoria-dual-cta-pill">
                        <span>{u.details}</span>
                        <span className="arrow-shift" aria-hidden="true">{Icon.arrow}</span>
                      </span>
                      <span className="trajetoria-dual-open-icon" aria-hidden="true">
                        {Icon.external}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal de Detalhes com Galeria Interativa */}
      <Modal
        open={!!selectedDetail}
        onClose={() => setSelectedDetail(null)}
        wide
        label={selectedDetail?.title}
      >
        {selectedDetail && (
          <div className="modal-inner modal-trajetoria-inner">
            <div className="modal-trajetoria-head">
              <h2>{selectedDetail.title}</h2>
              <span className="mono" style={{ color: 'var(--truffle-trouble)', fontSize: '0.86rem', fontWeight: 600 }}>
                {selectedDetail.role} · {selectedDetail.org}
              </span>
            </div>

            {selectedDetail.photos && selectedDetail.photos.length > 0 && (
              <div className="comm-modal-gallery">
                <div className="comm-modal-main-photo">
                  <img
                    src={selectedDetail.photos[activePhotoIndex]?.src || selectedDetail.photos[0].src}
                    alt={selectedDetail.photos[activePhotoIndex]?.alt || selectedDetail.title}
                  />
                </div>
                <p className="comm-modal-caption">
                  {selectedDetail.photos[activePhotoIndex]?.caption}
                </p>

                {selectedDetail.photos.length > 1 && (
                  <div className="comm-modal-thumbs">
                    {selectedDetail.photos.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        className={`comm-modal-thumb ${activePhotoIndex === idx ? 'active' : ''}`}
                        onClick={() => setActivePhotoIndex(idx)}
                        aria-label={photo.caption}
                      >
                        <img src={photo.src} alt={photo.alt} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <p style={{ lineHeight: 1.65, color: 'var(--muted)', margin: 0 }}>{selectedDetail.desc}</p>

            <span className="modal-label" style={{ marginTop: 8 }}>{selectedDetail.impactTitle}</span>
            <ul className="modal-list">
              {selectedDetail.impacts.map((impact, i) => (
                <li key={i}>{impact}</li>
              ))}
            </ul>

            {selectedDetail.links && selectedDetail.links.length > 0 && (
              <div className="modal-actions" style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {selectedDetail.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-yudi-secondary"
                  >
                    {Icon.external} {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
