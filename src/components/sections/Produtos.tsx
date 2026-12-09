import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import type { UI, Lang } from '../../ui';
import { products, type Product, type ProductFilterKey } from '../../data/products';
import { Icon } from '../atoms/Icons';
import { Modal } from '../organisms/Modal';

interface ProdutosProps {
  u: UI;
  lang: Lang;
}

type CategoryFilter = 'all' | 'favorites' | ProductFilterKey;

const ADDONS = [
  { id: 'figma', pt: 'Design UI/UX no Figma', en: 'UI/UX Design in Figma' },
  { id: 'ai', pt: 'Integração com IA & Agentes', en: 'AI & Agents Integration' },
  { id: 'seo', pt: 'SEO & Analytics avançado', en: 'Advanced SEO & Analytics' },
  { id: 'support', pt: 'Acompanhamento pós-entrega', en: 'Post-launch support' },
];

function Cover({ p, lang }: { p: Product; lang: Lang }) {
  if (p.cover) return <img src={p.cover} alt={p.title[lang]} loading="lazy" />;
  const isAi = p.filterKey === 'ai';
  return (
    <div className={`cover-fallback store-cover-fallback ${isAi ? 'fallback-klein' : 'fallback-sun'}`}>
      <div className="fallback-bauhaus-art" aria-hidden="true">
        <span className="fb-orb" />
        <span className="fb-arch" />
      </div>
      <span className="store-fallback-cat mono">{p.category[lang]}</span>
      <span className="store-fallback-title">{p.title[lang]}</span>
    </div>
  );
}

const BagIcon = (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const SearchIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const ClockIcon = (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15.5 14" />
  </svg>
);

const CheckIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CloseIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export function Produtos({ u, lang }: ProdutosProps) {
  const isPt = lang === 'pt';
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'form' | 'done'>('bag');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [orderCode, setOrderCode] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    return () => {
      document.documentElement.classList.remove('modal-open');
      document.body.classList.remove('modal-open');
    };
  }, [drawerOpen]);

  const selected = products.find((p) => p.id === openId);
  const cartItems = products.filter((p) => cartIds.includes(p.id));

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: isPt ? 'Todos' : 'All' },
    { id: 'saas', label: 'SaaS' },
    { id: 'ai', label: isPt ? 'IA & Agentes' : 'AI & Agents' },
    { id: 'landing', label: 'Landing Page' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'fintech', label: 'Fintech' },
    { id: 'consultoria', label: isPt ? 'Consultoria' : 'Consulting' },
  ];

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (filter === 'favorites' && !favorites.includes(p.id)) return false;
      if (filter !== 'all' && filter !== 'favorites' && p.filterKey !== filter) return false;
      if (!q) return true;
      return (
        p.title[lang].toLowerCase().includes(q) ||
        p.short[lang].toLowerCase().includes(q) ||
        p.category[lang].toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [search, filter, favorites, lang]);

  const toggleCart = (id: string) => {
    setCartIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const openBag = () => {
    setCheckoutStep('bag');
    setDrawerOpen(true);
  };

  const buildOrderSummary = () => {
    const itemsText = cartItems.map((item) => `- ${item.title[lang]} (${item.category[lang]})`).join('\n');
    const addonsText = selectedAddons.length
      ? ADDONS.filter((a) => selectedAddons.includes(a.id))
          .map((a) => `- ${isPt ? a.pt : a.en}`)
          .join('\n')
      : isPt
        ? 'Nenhum adicional selecionado'
        : 'No add-ons selected';

    return isPt
      ? `Pedido ${orderCode || '#ORC'}\nCliente: ${clientName} (${clientEmail})\n\nItens na sacola:\n${itemsText}\n\nAdicionais:\n${addonsText}${clientNotes ? `\n\nObservações:\n${clientNotes}` : ''}`
      : `Quote ${orderCode || '#ORC'}\nClient: ${clientName} (${clientEmail})\n\nSelected items:\n${itemsText}\n\nAdd-ons:\n${addonsText}${clientNotes ? `\n\nNotes:\n${clientNotes}` : ''}`;
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;
    const code = `#PED-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderCode(code);
    setCheckoutStep('done');
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(buildOrderSummary());
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const mailtoUrl = `mailto:contato.lari.devcode@gmail.com?subject=${encodeURIComponent(
    `${isPt ? 'Orçamento de Projeto' : 'Project Quote'} ${orderCode}`
  )}&body=${encodeURIComponent(buildOrderSummary())}`;

  return (
    <section id="produtos" className="section view-panel-section">
      <div className="container">
        {/* Cabeçalho estilo Lojinha */}
        <div className="section-head reveal in" style={{ marginBottom: 24 }}>
          <div>
            <h2 className="section-title">{u.products_title}</h2>
            <p className="section-sub" style={{ maxWidth: 560 }}>
              {isPt
                ? 'Explore cases reais e soluções sob demanda. Monte sua sacola de orçamento e personalize o que precisa.'
                : 'Explore real cases and custom solutions. Build your quote bag and customize what you need.'}
            </p>
          </div>
        </div>

        {/* Barra da Loja: Busca + Filtros + Sacola */}
        <div className="store-toolbar reveal in">
          <div className="store-search-wrap">
            <span className="store-search-icon" aria-hidden="true">{SearchIcon}</span>
            <input
              type="search"
              className="store-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isPt ? 'Buscar SaaS, IA, Landing Page, E-commerce...' : 'Search SaaS, AI, Landing Page, E-commerce...'}
              aria-label={isPt ? 'Buscar produtos e serviços' : 'Search products and services'}
              id="store-search-input"
            />
          </div>

          <button
            type="button"
            className={`store-bag-btn ${cartIds.length > 0 ? 'has-items' : ''}`}
            onClick={openBag}
            id="btn-open-store-bag"
          >
            {BagIcon}
            <span>{isPt ? 'Sacola' : 'Bag'}</span>
            <span className="store-bag-count">{cartIds.length}</span>
          </button>
        </div>

        {/* Filtros de Categoria + Favoritos */}
        <div className="store-filters-row reveal in">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`store-filter-pill ${filter === cat.id ? 'active' : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
          {favorites.length > 0 && (
            <button
              type="button"
              className={`store-filter-pill fav-pill ${filter === 'favorites' ? 'active' : ''}`}
              onClick={() => setFilter('favorites')}
            >
              <HeartIcon filled />{' '}
              <span>{isPt ? `Favoritos (${favorites.length})` : `Saved (${favorites.length})`}</span>
            </button>
          )}
        </div>

        {/* Grade E-commerce de Produtos & Serviços */}
        {filteredProducts.length === 0 ? (
          <div className="store-empty-state">
            <p>{isPt ? 'Nenhum serviço encontrado para essa busca.' : 'No services matched your search.'}</p>
            <button
              type="button"
              className="btn btn-yudi-secondary"
              onClick={() => {
                setSearch('');
                setFilter('all');
              }}
            >
              {isPt ? 'Limpar filtros' : 'Clear filters'}
            </button>
          </div>
        ) : (
          <div className="store-grid">
            {filteredProducts.map((p) => {
              const inCart = cartIds.includes(p.id);
              const isFav = favorites.includes(p.id);

              return (
                <article key={p.id} id={`product-${p.id}`} className="store-card reveal in">
                  {/* Capa clicável + Badge + Favoritar */}
                  <div
                    className="store-card-media"
                    onClick={() => setOpenId(p.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setOpenId(p.id);
                      }
                    }}
                    aria-label={`${u.details}: ${p.title[lang]}`}
                  >
                    <Cover p={p} lang={lang} />

                    <div className="store-media-badges">
                      {p.link ? (
                        <span className="store-pill-badge is-live">● Online</span>
                      ) : (
                        <span className="store-pill-badge">{isPt ? 'Sob demanda' : 'On demand'}</span>
                      )}
                      {p.badge && (
                        <span className="store-pill-badge is-accent">{p.badge[lang]}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      className={`store-fav-btn ${isFav ? 'is-fav' : ''}`}
                      onClick={(e) => toggleFavorite(p.id, e)}
                      aria-label={isFav ? (isPt ? 'Remover dos favoritos' : 'Remove from saved') : (isPt ? 'Salvar nos favoritos' : 'Save item')}
                      title={isFav ? (isPt ? 'Salvo' : 'Saved') : (isPt ? 'Favoritar' : 'Save')}
                    >
                      <HeartIcon filled={isFav} />
                    </button>

                    <span className="store-quickview-hint">
                      {isPt ? 'Ver detalhes' : 'Quick view'}
                    </span>
                  </div>

                  {/* Informações do produto */}
                  <div className="store-card-body">
                    <div className="store-card-meta">
                      <span className="store-card-cat mono">{p.category[lang]}</span>
                      {p.delivery && (
                        <span className="store-card-delivery mono">
                          {ClockIcon} <span>{p.delivery[lang]}</span>
                        </span>
                      )}
                    </div>

                    <h3
                      className="store-card-title"
                      onClick={() => setOpenId(p.id)}
                    >
                      {p.title[lang]}
                    </h3>

                    <p className="store-card-desc">{p.short[lang]}</p>

                    <div className="store-card-tags">
                      {p.stack.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag tag-sm mono">{tag}</span>
                      ))}
                    </div>

                    <div className="store-card-price-row">
                      <span className="store-card-price">
                        {p.price ? p.price[lang] : isPt ? 'Sob orçamento' : 'Custom quote'}
                      </span>
                      <button
                        type="button"
                        className="store-details-link"
                        onClick={() => setOpenId(p.id)}
                      >
                        {u.details} →
                      </button>
                    </div>

                    <button
                      type="button"
                      className={`store-add-btn ${inCart ? 'in-cart' : ''}`}
                      onClick={() => toggleCart(p.id)}
                      id={`btn-add-cart-${p.id}`}
                    >
                      {inCart ? (
                        <>
                          {CheckIcon}
                          <span>{isPt ? 'Na sacola' : 'In bag'}</span>
                        </>
                      ) : (
                        <>
                          {BagIcon}
                          <span>{isPt ? 'Adicionar à sacola' : 'Add to bag'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Barra Flutuante da Sacola (Portal no body para ficar 100% fixa na tela ao rolar) */}
      {cartIds.length > 0 &&
        !drawerOpen &&
        createPortal(
          <div className="store-floating-bar">
            <div className="store-floating-info">
              {BagIcon}
              <span>
                <strong>{cartIds.length}</strong>{' '}
                {cartIds.length === 1
                  ? isPt
                    ? 'item na sacola'
                    : 'item in bag'
                  : isPt
                    ? 'itens na sacola'
                    : 'items in bag'}
              </span>
            </div>
            <button
              type="button"
              className="btn btn-yudi-primary"
              onClick={openBag}
              style={{ padding: '8px 18px', fontSize: '0.84rem' }}
            >
              {isPt ? 'Ver sacola' : 'View bag'} →
            </button>
          </div>,
          document.body
        )}

      {/* MODAL: Detalhes do Produto / Quick View */}
      <Modal open={!!selected} onClose={() => setOpenId(null)} wide label={selected?.title[lang]}>
        {selected && (
          <>
            <div className="modal-cover">
              <Cover p={selected} lang={lang} />
            </div>
            <div className="modal-inner">
              <div className="card-meta">
                <span className="chip">{selected.category[lang]}</span>
                {selected.link && <span className="chip mint">● Online</span>}
                {selected.delivery && (
                  <span className="store-modal-delivery mono">
                    {ClockIcon} <span>{selected.delivery[lang]}</span>
                  </span>
                )}
              </div>
              <h2>{selected.title[lang]}</h2>
              <p>{selected.description[lang]}</p>

              <span className="modal-label">{u.product_features}</span>
              <ul className="modal-list">
                {selected.features[lang].map((f) => <li key={f}>{f}</li>)}
              </ul>

              <span className="modal-label">{u.product_stack}</span>
              <div className="tags">
                {selected.stack.map((s) => <span key={s} className="tag">{s}</span>)}
              </div>

              <div className="card-foot" style={{ marginTop: 18, flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-yudi-primary"
                  onClick={() => {
                    if (!cartIds.includes(selected.id)) toggleCart(selected.id);
                    setOpenId(null);
                    openBag();
                  }}
                >
                  {BagIcon}{' '}
                  {cartIds.includes(selected.id)
                    ? isPt
                      ? 'Ver na sacola'
                      : 'View in bag'
                    : isPt
                      ? 'Adicionar à sacola'
                      : 'Add to bag'}
                </button>
                {selected.link && (
                  <a
                    className="btn btn-yudi-secondary"
                    href={selected.link}
                    target="_blank"
                    rel="noreferrer"
                    id={`live-${selected.id}`}
                  >
                    {Icon.external} {isPt ? 'Ver projeto online' : 'Visit live site'}
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </Modal>

      {/* DRAWER LATERAL: Sacola Interativa & Checkout de Orçamento */}
      {drawerOpen &&
        createPortal(
          <div className="store-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
            <aside
              className="store-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={isPt ? 'Sacola de orçamento' : 'Quote bag'}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="store-drawer-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {BagIcon}
                  <h3>
                    {checkoutStep === 'done'
                      ? isPt
                        ? 'Pedido enviado!'
                        : 'Quote submitted!'
                      : isPt
                        ? `Sua sacola (${cartItems.length})`
                        : `Your bag (${cartItems.length})`}
                  </h3>
                </div>
                <button
                  type="button"
                  className="store-drawer-close"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={u.close}
                >
                  {CloseIcon}
                </button>
              </div>

              <div className="store-drawer-body">
                {cartItems.length === 0 ? (
                  <div className="store-drawer-empty">
                    <span className="store-drawer-empty-icon">{BagIcon}</span>
                    <h4>{isPt ? 'Sua sacola está vazia' : 'Your bag is empty'}</h4>
                    <p>
                      {isPt
                        ? 'Adicione projetos ou serviços da vitrine para montar seu orçamento personalizado.'
                        : 'Add services from the storefront to build your custom quote.'}
                    </p>
                    <button
                      type="button"
                      className="btn btn-yudi-primary"
                      onClick={() => setDrawerOpen(false)}
                    >
                      {isPt ? 'Explorar serviços' : 'Explore services'}
                    </button>
                  </div>
                ) : checkoutStep === 'bag' ? (
                  <>
                    <div className="store-bag-list">
                      {cartItems.map((item) => (
                        <div key={item.id} className="store-bag-item">
                          <div className="store-bag-thumb">
                            <Cover p={item} lang={lang} />
                          </div>
                          <div className="store-bag-item-info">
                            <span className="store-bag-item-cat mono">{item.category[lang]}</span>
                            <h4>{item.title[lang]}</h4>
                            {item.delivery && (
                              <span className="store-bag-item-time">
                                {ClockIcon} <span>{item.delivery[lang]}</span>
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            className="store-bag-remove"
                            onClick={() => toggleCart(item.id)}
                            aria-label={isPt ? 'Remover item' : 'Remove item'}
                            title={isPt ? 'Remover' : 'Remove'}
                          >
                            {CloseIcon}
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Adicionais personalizáveis estilo e-commerce */}
                    <div className="store-addons-box">
                      <span className="store-addons-title">
                        {isPt ? 'Personalize com adicionais (opcional):' : 'Customize with add-ons (optional):'}
                      </span>
                      <div className="store-addons-list">
                        {ADDONS.map((addon) => {
                          const checked = selectedAddons.includes(addon.id);
                          return (
                            <label
                              key={addon.id}
                              className={`store-addon-option ${checked ? 'is-checked' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleAddon(addon.id)}
                              />
                              <span>{isPt ? addon.pt : addon.en}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : checkoutStep === 'form' ? (
                  <form id="store-checkout-form" className="form" onSubmit={handleCheckoutSubmit}>
                    <div className="store-checkout-summary-pill">
                      {cartItems.length}{' '}
                      {cartItems.length === 1
                        ? isPt
                          ? 'serviço selecionado'
                          : 'service selected'
                        : isPt
                          ? 'serviços selecionados'
                          : 'services selected'}
                      {selectedAddons.length > 0
                        ? ` + ${selectedAddons.length} ${isPt ? 'adicionais' : 'add-ons'}`
                        : ''}
                    </div>

                    <div className="field">
                      <label htmlFor="store-client-name">
                        {isPt ? 'Nome ou empresa *' : 'Name or company *'}
                      </label>
                      <input
                        id="store-client-name"
                        className="input"
                        type="text"
                        required
                        placeholder={isPt ? 'Seu nome' : 'Your name'}
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="store-client-email">
                        {isPt ? 'E-mail para retorno *' : 'Contact email *'}
                      </label>
                      <input
                        id="store-client-email"
                        className="input"
                        type="email"
                        required
                        placeholder="voce@email.com"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="store-client-notes">
                        {isPt ? 'Detalhes da ideia (opcional)' : 'Project details (optional)'}
                      </label>
                      <textarea
                        id="store-client-notes"
                        className="input"
                        rows={3}
                        placeholder={isPt ? 'Prazo desejado, referências ou objetivo...' : 'Target timeline, references, or goals...'}
                        value={clientNotes}
                        onChange={(e) => setClientNotes(e.target.value)}
                      />
                    </div>
                  </form>
                ) : (
                  <div className="store-checkout-done">
                    <span className="chip mint">✓ {orderCode}</span>
                    <h4>{isPt ? `Obrigada, ${clientName}!` : `Thank you, ${clientName}!`}</h4>
                    <p>
                      {isPt
                        ? 'Seu resumo de orçamento foi montado. Envie direto por e-mail ou copie o resumo abaixo:'
                        : 'Your quote summary is ready. Send it directly via email or copy the summary below:'}
                    </p>
                    <pre className="store-order-preview">{buildOrderSummary()}</pre>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
                      <a href={mailtoUrl} className="btn btn-yudi-primary" style={{ justifyContent: 'center' }}>
                        {Icon.mail} {isPt ? 'Abrir no e-mail para enviar' : 'Send via email'}
                      </a>
                      <button
                        type="button"
                        className="btn btn-yudi-secondary"
                        onClick={handleCopySummary}
                        style={{ justifyContent: 'center' }}
                      >
                        {Icon.copy}{' '}
                        {copiedSummary
                          ? isPt
                            ? 'Resumo copiado!'
                            : 'Summary copied!'
                          : isPt
                            ? 'Copiar resumo do pedido'
                            : 'Copy order summary'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {cartItems.length > 0 && checkoutStep !== 'done' && (
                <div className="store-drawer-foot">
                  {checkoutStep === 'bag' ? (
                    <button
                      type="button"
                      className="btn btn-yudi-primary"
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => setCheckoutStep('form')}
                    >
                      {isPt ? 'Finalizar orçamento' : 'Proceed to quote'} →
                    </button>
                  ) : (
                    <div style={{ display: 'flex', gap: 10 }}>
                      <button
                        type="button"
                        className="btn btn-yudi-secondary"
                        onClick={() => setCheckoutStep('bag')}
                      >
                        ← {isPt ? 'Voltar' : 'Back'}
                      </button>
                      <button
                        type="submit"
                        form="store-checkout-form"
                        className="btn btn-yudi-primary"
                        style={{ flex: 1, justifyContent: 'center' }}
                      >
                        {isPt ? 'Gerar pedido' : 'Submit quote'} ✓
                      </button>
                    </div>
                  )}
                </div>
              )}
            </aside>
          </div>,
          document.body
        )}
    </section>
  );
}
