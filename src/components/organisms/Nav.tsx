import type { UI } from '../../ui';
import type { PortfolioTab } from '../molecules/ViewSelector';

interface NavProps {
  u: UI;
  activeTab: PortfolioTab;
  lang: 'pt' | 'en';
  scrolled?: boolean;
  onToggleLang: () => void;
  onSelectTab: (tab: PortfolioTab) => void;
  onContactClick?: () => void;
}

export function Nav({
  u,
  activeTab,
  lang,
  scrolled = false,
  onToggleLang,
  onSelectTab,
  onContactClick,
}: NavProps) {
  return (
    <nav className={`nav-floating-capsule ${scrolled ? 'is-scrolled' : ''}`} aria-label="Principal">
      <a
        href="#top"
        className="nav-capsule-logo"
        aria-label={u.nav_about_me}
        onClick={(e) => {
          e.preventDefault();
          onSelectTab('core');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <span>LA</span>
      </a>

      <span className="nav-bauhaus-triad" aria-hidden="true">
        <span className="triad-circle" />
        <span className="triad-square" />
        <span className="triad-triangle" />
      </span>

      <div className="nav-capsule-links" role="navigation" aria-label="Seções">
        <button
          type="button"
          id="nav-inicio"
          className={`nav-capsule-link ${activeTab === 'core' ? 'is-active' : ''}`}
          onClick={() => {
            onSelectTab('core');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {u.nav_about_me}
        </button>

        <button
          type="button"
          id="nav-bagagem"
          className={`nav-capsule-link ${activeTab === 'hub' ? 'is-active' : ''}`}
          onClick={() => {
            onSelectTab('hub');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {u.tab_hub}
        </button>

        <a
          id="nav-recursos"
          href="https://larialbu.github.io/lari-recursos/"
          target="_blank"
          rel="noreferrer"
          className="nav-capsule-link"
        >
          {lang === 'pt' ? 'Meus recursos' : 'My resources'}{' '}
          <span aria-hidden="true">↗</span>
        </a>

        <a
          id="nav-apps"
          href="https://larialbu.github.io/lari-apps/"
          target="_blank"
          rel="noreferrer"
          className="nav-capsule-link"
        >
          {lang === 'pt' ? 'Meus apps' : 'My apps'}{' '}
          <span aria-hidden="true">↗</span>
        </a>

        <a
          id="nav-contato"
          href="#contato"
          className="nav-capsule-link"
          onClick={(e) => {
            if (onContactClick) {
              e.preventDefault();
              onContactClick();
            }
          }}
        >
          {u.nav_contact}
        </a>
      </div>

      <button
        className="nav-capsule-lang"
        onClick={onToggleLang}
        id="lang-toggle"
        aria-label="Mudar idioma"
      >
        {lang === 'pt' ? 'EN' : 'PT'}
      </button>
    </nav>
  );
}
