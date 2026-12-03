import { useState, type ReactNode } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Icon } from '../atoms/Icons';
import { Modal } from '../organisms/Modal';

interface EmbaixadoriasOpenSourceViewProps {
  t: TranslationSet;
  u: UI;
  lang: Lang;
}

interface AmbassadorDetail {
  id: string;
  icon: ReactNode;
  badge: string;
  role: string;
  brand: string;
  title: string;
  desc: string;
  impactTitle: string;
  impacts: string[];
  tags: string[];
  coupon?: string;
  links?: { label: string; href: string }[];
}

export function EmbaixadoriasOpenSourceView({ t, u, lang }: EmbaixadoriasOpenSourceViewProps) {
  const [selectedDetail, setSelectedDetail] = useState<AmbassadorDetail | null>(null);
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);
  const isPt = lang === 'pt';

  const copyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 1800);
  };

  const ambassadorItems: AmbassadorDetail[] = [
    {
      id: 'google',
      icon: Icon.sparkles,
      badge: 'Google',
      brand: 'Google',
      role: 'Google Student Ambassador (2026)',
      title: t.proj_google_title,
      desc: t.proj_google_desc,
      impactTitle: t.proj_google_impact,
      impacts: [
        t.proj_google_impact_1,
        t.proj_google_impact_2,
        t.proj_google_impact_3,
        isPt
          ? 'Capacitação prática em Gemini, Inteligência Artificial e ecossistema de APIs para estudantes.'
          : 'Hands-on training in Gemini, Artificial Intelligence, and developer APIs for students.',
      ],
      tags: ['Google', 'Gemini AI', 'CIn-UFPE', 'Workshops'],
      links: [{ label: 'Centro de Informática UFPE', href: 'https://www.cin.ufpe.br' }],
    },
    {
      id: 'alura',
      icon: Icon.star,
      badge: 'Alura Stars',
      brand: 'Alura',
      role: isPt ? 'Embaixadora & Criadora Técnica' : 'Ambassador & Tech Creator',
      title: t.proj_alura_title,
      desc: t.proj_alura_desc,
      impactTitle: t.proj_alura_impact,
      impacts: [
        t.proj_alura_impact_1,
        t.proj_alura_impact_2,
        isPt
          ? 'Divulgação de cursos, lives técnicas e mentoria de novos alunos na comunidade Alura.'
          : 'Spreading tech courses, technical livestreams, and onboarding new developers in Alura.',
        isPt
          ? 'Cupom exclusivo star_lari para democratizar o acesso à educação em programação.'
          : 'Exclusive discount coupon star_lari to make tech education accessible.',
      ],
      tags: ['Alura Stars', 'Educação Tech', 'Mentoria'],
      coupon: 'star_lari',
      links: [{ label: 'Indicação Alura Stars', href: 'https://www.alura.com.br/indique-e-ganhe/larissaamca' }],
    },
    {
      id: 'hostgator',
      icon: Icon.monitor,
      badge: 'HostGator',
      brand: 'HostGator',
      role: isPt ? 'Embaixadora Oficial HostGator' : 'Official HostGator Ambassador',
      title: t.proj_hostgator_title,
      desc: t.proj_hostgator_desc,
      impactTitle: t.proj_hostgator_impact,
      impacts: [
        t.proj_hostgator_impact_1,
        t.proj_hostgator_impact_2,
        t.proj_hostgator_impact_3,
        isPt
          ? 'Cupom oficial LARIDEV oferecendo até 60% de desconto em hospedagem e infraestrutura.'
          : 'Official LARIDEV coupon delivering up to 60% off web hosting and cloud infrastructure.',
      ],
      tags: ['HostGator AllPass', 'Cloud', 'Deploy', 'IA'],
      coupon: 'LARIDEV',
      links: [{ label: 'Portal HostGator AllPass', href: 'https://www.hostgator.com.br/allpass' }],
    },
    {
      id: 'lari-devcode',
      icon: Icon.instagram,
      badge: '@lari.devcode',
      brand: '@lari.devcode',
      role: isPt ? 'Criadora de Conteúdo & Comunidade' : 'Content Creator & Community',
      title: isPt ? 'Ecossistema @lari.devcode' : '@lari.devcode Ecosystem',
      desc: isPt
        ? 'Produção de conteúdo técnico, carreira em engenharia de software, IA aplicada e projetos open source compartilhados com mais de 500k de alcance na comunidade tech.'
        : 'Technical content creation, software engineering career guidance, applied AI, and open-source projects reaching 500k+ developers.',
      impactTitle: isPt ? 'Destaques e Iniciativas' : 'Highlights & Initiatives',
      impacts: [
        isPt ? 'Conteúdo prático sobre Engenharia de Software, IA Generativa e rotina dev no Instagram @lari.devcode' : 'Practical content on Software Engineering, Generative AI, and dev life on Instagram @lari.devcode',
        isPt ? 'Repositórios públicos no GitHub com boas práticas, TypeScript e integração com IA' : 'Public GitHub repositories with clean code, TypeScript, and AI integrations',
        isPt ? 'Comunidade engajada com mais de 500k de alcance impulsionando mulheres e novos talentos na tecnologia' : 'Engaged community with 500k+ reach empowering women and new tech talent',
      ],
      tags: ['@lari.devcode', 'Conteúdo Tech', 'GitHub', 'IA'],
      links: [
        { label: 'Instagram @lari.devcode', href: 'https://www.instagram.com/lari.devcode' },
        { label: 'GitHub', href: 'https://github.com/larissa-albuquerque' },
      ],
    },
  ];

  return (
    <div id="view-panel-embaixadorias" className="view-panel fade-in">
      <section className="section view-panel-section">
        <div className="container">
          <div className="section-head reveal in">
            <div>
              <h2 className="section-title">
                {isPt ? 'Embaixadorias Globais & Atuação Oficial' : 'Global Ambassadorships & Official Roles'}
              </h2>
              <p className="section-sub" style={{ maxWidth: 660 }}>
                {isPt
                  ? 'Representação oficial de grandes marcas de tecnologia (Google, Alura e HostGator) e produção técnica no ecossistema @lari.devcode.'
                  : 'Official representation of leading tech brands (Google, Alura, and HostGator) and technical content under @lari.devcode.'}
              </p>
            </div>
          </div>

          <div className="trajetoria-dual-grid">
            {ambassadorItems.map((item) => (
              <button
                type="button"
                key={item.id}
                id={`card-ambassador-${item.id}`}
                className="trajetoria-dual-card amb-card reveal in"
                onClick={() => setSelectedDetail(item)}
              >
                <div className="trajetoria-dual-head">
                  <div className="trajetoria-dual-title-group">
                    <span className="trajetoria-dual-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                    <div className="amb-card-head-text">
                      <span className="amb-card-brand mono">{item.badge}</span>
                      <h3 className="trajetoria-dual-title">{item.title}</h3>
                    </div>
                  </div>
                  <span className="trajetoria-dual-open-icon" aria-hidden="true">
                    {Icon.external}
                  </span>
                </div>

                <span className="amb-card-role">{item.role}</span>

                <p className="trajetoria-dual-desc clamp">{item.desc}</p>

                <div className="tags">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag tag-sm mono">{tag}</span>
                  ))}
                </div>

                <div className="trajetoria-dual-footer">
                  <span className="trajetoria-dual-cta-pill">
                    <span>{isPt ? 'Ver atuação' : 'View details'}</span>
                    <span className="arrow-shift" aria-hidden="true">{Icon.arrow}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal de Detalhes */}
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
                {selectedDetail.role} · {selectedDetail.brand}
              </span>
            </div>

            <div className="divider" />

            <p style={{ lineHeight: 1.65, color: 'var(--muted)', margin: 0 }}>{selectedDetail.desc}</p>

            <span className="modal-label" style={{ marginTop: 8 }}>{selectedDetail.impactTitle}</span>
            <ul className="modal-list">
              {selectedDetail.impacts.map((impact, i) => (
                <li key={i}>{impact}</li>
              ))}
            </ul>

            <div className="modal-actions" style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              {selectedDetail.links?.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-yudi-primary"
                >
                  {Icon.external} {link.label}
                </a>
              ))}
              {selectedDetail.coupon && (
                <button
                  type="button"
                  className="coupon"
                  onClick={() => copyCoupon(selectedDetail.coupon!)}
                  title={u.copy}
                  style={{ padding: '10px 16px', fontSize: '0.84rem' }}
                >
                  {isPt ? 'Cupom:' : 'Coupon:'}{' '}
                  {copiedCoupon === selectedDetail.coupon ? u.copied : selectedDetail.coupon} {Icon.copy}
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
