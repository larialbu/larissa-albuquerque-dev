import { useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Produtos } from '../sections/Produtos';
import { ComunidadesLiderancaView } from './ComunidadesLiderancaView';
import { ParceriasMediaKitView } from './ParceriasMediaKitView';

interface AtuacaoUnificadaViewProps {
  t: TranslationSet;
  u: UI;
  lang: Lang;
}

type BagagemFilter = 'all' | 'produtos' | 'comunidades' | 'embaixadorias' | 'mediakit';

export function AtuacaoUnificadaView({ t, u, lang }: AtuacaoUnificadaViewProps) {
  const [filter, setFilter] = useState<BagagemFilter>('all');
  const isPt = lang === 'pt';

  const showMediaKitGroup =
    filter === 'all' || filter === 'embaixadorias' || filter === 'mediakit';

  const mediaKitSubTab =
    filter === 'embaixadorias' || filter === 'mediakit' ? filter : 'all';

  return (
    <div id="view-panel-hub" className="view-panel fade-in">
      <div className="container view-panel-section" style={{ paddingBottom: 0 }}>
        <div className="section-head reveal in" style={{ marginBottom: 20 }}>
          <div>
            <h2 className="section-title">{u.tab_hub}</h2>
            <p className="section-sub" style={{ maxWidth: 620 }}>
              {isPt
                ? 'Soluções digitais sob demanda, atuação em comunidades tech, embaixadorias oficiais e media kit.'
                : 'On-demand digital solutions, tech community leadership, official ambassadorships, and media kit.'}
            </p>
          </div>
        </div>

        {/* Barra única de filtros (sem Cupons — Cupons ficam junto com Skills) */}
        <div className="acad-tabs-container reveal in" style={{ marginBottom: 34 }}>
          <div
            className="acad-tabs-pill-wrap"
            role="tablist"
            aria-label={isPt ? 'Filtrar Minha bagagem' : 'Filter My work'}
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`acad-tab-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              {isPt ? 'Tudo' : 'All'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'produtos'}
              className={`acad-tab-btn ${filter === 'produtos' ? 'active' : ''}`}
              onClick={() => setFilter('produtos')}
            >
              {u.nav_products}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'comunidades'}
              className={`acad-tab-btn ${filter === 'comunidades' ? 'active' : ''}`}
              onClick={() => setFilter('comunidades')}
            >
              {isPt ? 'Comunidades' : 'Communities'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'embaixadorias'}
              className={`acad-tab-btn ${filter === 'embaixadorias' ? 'active' : ''}`}
              onClick={() => setFilter('embaixadorias')}
            >
              {isPt ? 'Embaixadorias' : 'Ambassadors'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'mediakit'}
              className={`acad-tab-btn ${filter === 'mediakit' ? 'active' : ''}`}
              onClick={() => setFilter('mediakit')}
            >
              {isPt ? 'Media Kit & Publis' : 'Media Kit & Reels'}
            </button>
          </div>
        </div>
      </div>

      {(filter === 'all' || filter === 'produtos') && (
        <div className="panel-morph" key="bagagem-produtos" style={{ marginBottom: filter === 'all' ? 52 : 0 }}>
          <Produtos u={u} lang={lang} embedded />
        </div>
      )}

      {(filter === 'all' || filter === 'comunidades') && (
        <div className="panel-morph" key="bagagem-comunidades" style={{ marginBottom: filter === 'all' ? 52 : 0 }}>
          <ComunidadesLiderancaView t={t} u={u} lang={lang} embedded />
        </div>
      )}

      {showMediaKitGroup && (
        <div className="panel-morph" key={`bagagem-mk-${mediaKitSubTab}`}>
          <ParceriasMediaKitView
            t={t}
            u={u}
            lang={lang}
            embedded
            forcedTab={mediaKitSubTab}
            hideCoupons
          />
        </div>
      )}
    </div>
  );
}
