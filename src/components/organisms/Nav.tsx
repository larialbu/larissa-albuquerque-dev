import type { UI } from '../../ui';
import type { PortfolioTab } from '../molecules/ViewSelector';
import { Icon } from '../atoms/Icons';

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
  const options: { id: PortfolioTab; label: string; disabled?: boolean }[] = [
    { id: 'core', label: u.nav_about_me },
    { id: 'produtos', label: u.nav_products },
    { id: 'comunidades', label: u.tab_community },
    { id: 'mediakit', label: u.tab_mediakit },
    { id: 'galeria', label: u.tab_gallery },
    { id: 'projetos', label: u.tab_projects, disabled: true },
  ];

  const currentOption = options.find((opt) => opt.id === activeTab) || options[0];
  const currentLabel = currentOption.label;

  return (
    <nav className={`nav-floating-capsule ${scrolled ? 'is-scrolled' : ''}`} aria-label="Principal">
      <a
        href="#top"
        className="nav-capsule-logo"
        aria-label="Início"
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

      <div className="nav-select-wrapper is-active">
        <span className="nav-select-display">
          <span className="nav-select-led" aria-hidden="true" />
          <span className="nav-select-text">{currentLabel}</span>
          <span className="nav-select-chevron" aria-hidden="true">
            {Icon.chevronDown}
          </span>
        </span>
        <select
          id="nav-view-select"
          className="nav-view-select-invisible"
          value={activeTab}
          aria-label={u.view_label}
          onChange={(e) => {
            if (e.target.value) {
              onSelectTab(e.target.value as PortfolioTab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          {options.map((opt) => (
            <option key={opt.id} value={opt.id} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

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
