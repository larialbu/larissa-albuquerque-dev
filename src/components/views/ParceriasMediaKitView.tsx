import { useState, useRef, type ReactNode } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { contentVideos, type ContentVideo } from '../../data/mediaKit';
import { Icon } from '../atoms/Icons';
import { Modal } from '../organisms/Modal';

interface ParceriasMediaKitViewProps {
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
  short: string;
  desc: string;
  impactTitle: string;
  impacts: string[];
  coupon?: string;
  links?: { label: string; href: string }[];
}

type ActiveSectionTab = 'all' | 'embaixadorias' | 'mediakit' | 'cupons';

export function ParceriasMediaKitView({ t, u, lang }: ParceriasMediaKitViewProps) {
  const [activeTab, setActiveTab] = useState<ActiveSectionTab>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [activeVideoModal, setActiveVideoModal] = useState<ContentVideo | null>(null);
  const [selectedAmbassador, setSelectedAmbassador] = useState<AmbassadorDetail | null>(null);
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const isPt = lang === 'pt';

  const brands = ['all', 'HostGator', 'Red Bull', 'CESAR School', 'Use_T.I', 'Alura'];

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
      short: isPt
        ? 'Representação estudantil do Google Gemini no CIn/UFPE com workshops e ações de IA.'
        : 'Google Gemini Student Ambassador at CIn/UFPE leading AI workshops and initiatives.',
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
      links: [{ label: 'Centro de Informática UFPE', href: 'https://www.cin.ufpe.br' }],
    },
    {
      id: 'alura',
      icon: Icon.star,
      badge: 'Alura Stars',
      brand: 'Alura',
      role: isPt ? 'Embaixadora & Criadora Técnica' : 'Ambassador & Tech Creator',
      title: t.proj_alura_title,
      short: isPt
        ? 'Criadora técnica no programa Alura Stars incentivando a formação de novos devs.'
        : 'Tech creator in the Alura Stars program empowering new developers.',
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
      coupon: 'star_lari',
      links: [{ label: 'Indicação Alura Stars', href: 'https://www.alura.com.br/indique-e-ganhe/larissaamca' }],
    },
    {
      id: 'hostgator',
      icon: Icon.monitor,
      badge: 'HostGator',
      brand: 'HostGator',
      role: isPt ? 'Embaixadora Oficial' : 'Official Ambassador',
      title: t.proj_hostgator_title,
      short: isPt
        ? 'Embaixadora oficial em nuvem, hospedagem e HostGator AllPass com benefícios exclusivos.'
        : 'Official ambassador for cloud hosting and HostGator AllPass with exclusive perks.',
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
      coupon: 'LARIDEV',
      links: [{ label: 'Portal HostGator AllPass', href: 'https://www.hostgator.com.br/allpass' }],
    },
    {
      id: 'lari-devcode',
      icon: Icon.instagram,
      badge: '@lari.devcode',
      brand: '@lari.devcode',
      role: isPt ? 'Criadora de Conteúdo Tech' : 'Tech Content Creator',
      title: isPt ? 'Ecossistema @lari.devcode' : '@lari.devcode Ecosystem',
      short: isPt
        ? 'Conteúdo sobre Engenharia de Software, IA aplicada e carreira com +500k de alcance.'
        : 'Software Engineering, applied AI, and career content reaching 500k+ people.',
      desc: isPt
        ? 'Produção de conteúdo técnico, carreira em engenharia de software, IA aplicada e projetos open source compartilhados com mais de 500k de alcance na comunidade tech.'
        : 'Technical content creation, software engineering career guidance, applied AI, and open-source projects reaching 500k+ developers.',
      impactTitle: isPt ? 'Destaques e Iniciativas' : 'Highlights & Initiatives',
      impacts: [
        isPt ? 'Conteúdo prático sobre Engenharia de Software, IA Generativa e rotina dev no Instagram @lari.devcode' : 'Practical content on Software Engineering, Generative AI, and dev life on Instagram @lari.devcode',
        isPt ? 'Repositórios públicos no GitHub com boas práticas, TypeScript e integração com IA' : 'Public GitHub repositories with clean code, TypeScript, and AI integrations',
        isPt ? 'Comunidade engajada com mais de 500k de alcance impulsionando mulheres e novos talentos na tecnologia' : 'Engaged community with 500k+ reach empowering women and new tech talent',
      ],
      links: [
        { label: 'Instagram @lari.devcode', href: 'https://www.instagram.com/lari.devcode' },
        { label: 'GitHub', href: 'https://github.com/larissa-albuquerque' },
      ],
    },
  ];

  const coupons = [
    {
      id: 'hostgator',
      name: 'HostGator',
      title: t.proj_partners_hostgator_title,
      desc: t.proj_partners_hostgator_desc,
      coupon: 'LARIDEV',
      btn: t.proj_partners_hostgator_btn,
      link: 'https://www.hostgator.com.br/allpass',
    },
    {
      id: 'alura',
      name: 'Alura',
      title: isPt ? 'Assinatura Alura com Desconto' : 'Alura Subscription Discount',
      desc: isPt ? 'Desconto exclusivo para a maior plataforma tech do Brasil.' : 'Exclusive discount for the top tech platform in Brazil.',
      coupon: 'star_lari',
      btn: t.proj_partners_alura_btn,
      link: 'https://www.alura.com.br/indique-e-ganhe/larissaamca',
    },
    {
      id: 'useti',
      name: 'Use_T.I',
      title: t.proj_partners_usetii_title,
      desc: t.proj_partners_usetii_desc,
      coupon: 'laridev',
      btn: t.proj_partners_usetii_btn,
      link: 'https://www.useti.shop/useti',
    },
    {
      id: 'cdc',
      name: 'Casa do Código',
      title: t.proj_partners_cdc_title,
      desc: t.proj_partners_cdc_desc,
      coupon: 'AF-b5d2572e',
      btn: t.proj_partners_cdc_btn,
      link: 'https://www.casadocodigo.com.br/?cupom=AF-b5d2572e',
    },
    {
      id: 'fiap',
      name: 'FIAP',
      title: t.proj_partners_fiap_title,
      desc: t.proj_partners_fiap_desc,
      btn: t.proj_partners_fiap_btn,
      link: 'https://www.instagram.com/lari.devcode',
    },
  ];

  const filteredVideos =
    selectedBrand === 'all'
      ? contentVideos
      : contentVideos.filter((v) => v.brand.toLowerCase() === selectedBrand.toLowerCase());

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const card = container.querySelector('.carousel-card') as HTMLElement | null;
    const scrollAmount = card ? card.offsetWidth + 16 : 320;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <div id="view-panel-mediakit" className="view-panel fade-in">
      <section className="section view-panel-section">
        <div className="container">
          {/* Header limpo e objetivo */}
          <div className="section-head reveal in" style={{ marginBottom: 20 }}>
            <div>
              <h2 className="section-title">
                {isPt ? 'Embaixadorias & Media Kit' : 'Ambassadorships & Media Kit'}
              </h2>
              <p className="section-sub" style={{ maxWidth: 560 }}>
                {isPt
                  ? 'Google, Alura, HostGator, publis no @lari.devcode e cupons exclusivos.'
                  : 'Google, Alura, HostGator, campaigns on @lari.devcode, and exclusive coupons.'}
              </p>
            </div>
          </div>

          {/* Abas: Todos (corrido) + Embaixadorias · Media Kit & Publis · Cupons */}
          <div className="acad-tabs-container reveal in" style={{ marginBottom: 32 }}>
            <div className="acad-tabs-pill-wrap" role="tablist" aria-label="Todos, Embaixadorias, Media Kit ou Cupons">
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
                aria-selected={activeTab === 'embaixadorias'}
                className={`acad-tab-btn ${activeTab === 'embaixadorias' ? 'active' : ''}`}
                onClick={() => setActiveTab('embaixadorias')}
              >
                {isPt ? 'Embaixadorias' : 'Ambassadors'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'mediakit'}
                className={`acad-tab-btn ${activeTab === 'mediakit' ? 'active' : ''}`}
                onClick={() => setActiveTab('mediakit')}
              >
                {isPt ? 'Media Kit & Publis' : 'Media Kit & Reels'}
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
            </div>
          </div>

          {/* 1: EMBAIXADORIAS */}
          {(activeTab === 'all' || activeTab === 'embaixadorias') && (
            <div
              className="fade-in"
              key="tab-embaixadorias"
              style={{ marginBottom: activeTab === 'all' ? 52 : 0 }}
            >
              {activeTab === 'all' && (
                <div className="unified-sub-head">
                  <h3>{isPt ? 'Embaixadorias' : 'Ambassadorships'}</h3>
                </div>
              )}
              <div className="trajetoria-dual-grid">
                {ambassadorItems.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    id={`card-ambassador-${item.id}`}
                    className="trajetoria-dual-card reveal in"
                    onClick={() => setSelectedAmbassador(item)}
                  >
                    <div className="trajetoria-dual-head">
                      <div className="trajetoria-dual-title-group">
                        <span className="trajetoria-dual-icon" aria-hidden="true">
                          {item.icon}
                        </span>
                        <h3 className="trajetoria-dual-title">{item.title}</h3>
                      </div>
                      <span className="trajetoria-dual-open-icon" aria-hidden="true">
                        {Icon.external}
                      </span>
                    </div>

                    <p className="trajetoria-dual-desc">{item.short}</p>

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
          )}

          {/* 2: MEDIA KIT & PUBLIS */}
          {(activeTab === 'all' || activeTab === 'mediakit') && (
            <div
              className="fade-in"
              key="tab-mediakit"
              style={{ marginBottom: activeTab === 'all' ? 52 : 0 }}
            >
              {activeTab === 'all' && (
                <div className="unified-sub-head">
                  <h3>{isPt ? 'Media Kit & Publis' : 'Media Kit & Reels'}</h3>
                </div>
              )}
              {/* Faixa única compacta de números */}
              <div className="mediakit-clean-stats reveal in">
                <div className="mediakit-stat-item">
                  <strong>+500k</strong>
                  <span>{isPt ? 'Alcance & views' : 'Reach & views'}</span>
                </div>
                <span className="mediakit-stat-sep" aria-hidden="true" />
                <div className="mediakit-stat-item">
                  <strong>75%+</strong>
                  <span>{isPt ? 'Público feminino & tech' : 'Women & tech'}</span>
                </div>
                <span className="mediakit-stat-sep" aria-hidden="true" />
                <a
                  href="https://www.instagram.com/lari.devcode"
                  target="_blank"
                  rel="noreferrer"
                  className="mediakit-stat-link"
                >
                  {Icon.instagram} @lari.devcode {Icon.external}
                </a>
              </div>

              {/* Filtros de Marcas */}
              <div className="mediakit-filters-wrap reveal in" style={{ marginBottom: 16 }}>
                <div className="mediakit-filters">
                  {brands.map((b) => (
                    <button
                      key={b}
                      type="button"
                      className={`filter-pill ${selectedBrand === b ? 'active' : ''}`}
                      onClick={() => setSelectedBrand(b)}
                    >
                      {b === 'all' ? (isPt ? 'Todas as marcas' : 'All brands') : b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Carrossel limpo de Reels */}
              <div className="reels-carousel-outer reveal in">
                <button
                  type="button"
                  className="carousel-side-btn prev"
                  onClick={() => scrollCarousel('left')}
                  aria-label={isPt ? 'Reel anterior' : 'Previous reel'}
                  id="btn-carousel-prev"
                >
                  {Icon.chevronLeft}
                </button>

                <div className="reels-carousel-container" ref={carouselRef}>
                  {filteredVideos.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      className="video-clean-card carousel-card"
                      onClick={() => setActiveVideoModal(item)}
                      id={`btn-watch-${item.id}`}
                    >
                      <div className="video-reel-cover">
                        <img
                          src={item.thumbnail}
                          alt={item.title[lang]}
                          className="video-reel-thumb-img"
                          loading="lazy"
                        />
                        <div className="video-reel-overlay">
                          <div className="video-reel-brand-tag">
                            <span>{item.brand}</span>
                          </div>
                          <div className="video-reel-play-circle">{Icon.play}</div>
                        </div>
                      </div>

                      <div className="video-clean-body">
                        <h4 className="video-title">{item.title[lang]}</h4>
                        <p className="video-desc clamp">{item.desc[lang]}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="carousel-side-btn next"
                  onClick={() => scrollCarousel('right')}
                  aria-label={isPt ? 'Próximo reel' : 'Next reel'}
                  id="btn-carousel-next"
                >
                  {Icon.chevronRight}
                </button>
              </div>
            </div>
          )}

          {/* 3: CUPONS (direto no fundo limpo, sem caixa duplicada) */}
          {(activeTab === 'all' || activeTab === 'cupons') && (
            <div className="fade-in" key="tab-cupons">
              {activeTab === 'all' && (
                <div className="unified-sub-head">
                  <h3>{isPt ? 'Cupons Exclusivos' : 'Exclusive Coupons'}</h3>
                </div>
              )}
              <div className="coupons-clean-grid">
                {coupons.map((p) => (
                  <article key={p.id} className="coupon-clean-card reveal in">
                    <div className="partner-mini-head">
                      <span className="partner-name">{p.name}</span>
                      {p.coupon && (
                        <button
                          type="button"
                          className="coupon"
                          onClick={() => copyCoupon(p.coupon!)}
                          id={`coupon-${p.id}`}
                          title={u.copy}
                        >
                          {copiedCoupon === p.coupon ? u.copied : p.coupon} {Icon.copy}
                        </button>
                      )}
                    </div>
                    <h3 className="coupon-clean-title">{p.title}</h3>
                    <p className="coupon-clean-desc">{p.desc}</p>
                    <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                      <a
                        className="btn btn-yudi-secondary"
                        style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        id={`partner-${p.id}`}
                      >
                        {p.btn} {Icon.arrow}
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* MODAL: Detalhes de Embaixadoria */}
      <Modal
        open={!!selectedAmbassador}
        onClose={() => setSelectedAmbassador(null)}
        wide
        label={selectedAmbassador?.title}
      >
        {selectedAmbassador && (
          <div className="modal-inner modal-trajetoria-inner">
            <div className="modal-trajetoria-head">
              <h2>{selectedAmbassador.title}</h2>
              <span className="mono" style={{ color: 'var(--truffle-trouble)', fontSize: '0.86rem', fontWeight: 600 }}>
                {selectedAmbassador.role} · {selectedAmbassador.brand}
              </span>
            </div>

            <div className="divider" />

            <p style={{ lineHeight: 1.65, color: 'var(--muted)', margin: 0 }}>{selectedAmbassador.desc}</p>

            <span className="modal-label" style={{ marginTop: 8 }}>{selectedAmbassador.impactTitle}</span>
            <ul className="modal-list">
              {selectedAmbassador.impacts.map((impact, i) => (
                <li key={i}>{impact}</li>
              ))}
            </ul>

            <div className="modal-actions" style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              {selectedAmbassador.links?.map((link) => (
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
              {selectedAmbassador.coupon && (
                <button
                  type="button"
                  className="coupon"
                  onClick={() => copyCoupon(selectedAmbassador.coupon!)}
                  title={u.copy}
                  style={{ padding: '10px 16px', fontSize: '0.84rem' }}
                >
                  {isPt ? 'Cupom:' : 'Coupon:'}{' '}
                  {copiedCoupon === selectedAmbassador.coupon ? u.copied : selectedAmbassador.coupon} {Icon.copy}
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* MODAL: Assistir Reel do Instagram */}
      <Modal
        open={Boolean(activeVideoModal)}
        onClose={() => setActiveVideoModal(null)}
        label={activeVideoModal ? activeVideoModal.title[lang] : ''}
      >
        {activeVideoModal && (
          <div className="modal-inner video-modal-inner">
            <div style={{ marginBottom: 12 }}>
              <span className="chip mint">{activeVideoModal.brand}</span>
              <h3 style={{ marginTop: 8, marginBottom: 4 }}>{activeVideoModal.title[lang]}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '.9rem' }}>{activeVideoModal.desc[lang]}</p>
            </div>

            <div className="instagram-embed-wrap">
              <iframe
                src={`https://www.instagram.com/p/${activeVideoModal.postId}/embed/captioned/`}
                className="instagram-embed-frame"
                title={activeVideoModal.title[lang]}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div style={{ marginTop: 16, display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <a
                href={activeVideoModal.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-yudi-primary"
              >
                {Icon.instagram} {u.mediakit_open_instagram}
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
