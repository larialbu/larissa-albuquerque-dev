import { useState, useEffect } from 'react';
import { translations } from './translations';
import { ui, type Lang } from './ui';
import { Nav } from './components/organisms/Nav';
import type { PortfolioTab } from './components/molecules/ViewSelector';
import { CoreProfissionalView } from './components/views/CoreProfissionalView';
import { AtuacaoUnificadaView } from './components/views/AtuacaoUnificadaView';
import { ComunidadesLiderancaView } from './components/views/ComunidadesLiderancaView';
import { ParceriasMediaKitView } from './components/views/ParceriasMediaKitView';
import { SkillsRoadmapProjetosView } from './components/views/SkillsRoadmapProjetosView';
import { Produtos } from './components/sections/Produtos';
import { Contato } from './components/sections/Contato';
import profileImg from './assets/larissa.jpeg';

import './index.css';
import './styles/redesign.css';

function getInitialTab(): PortfolioTab {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (
    hash === 'hub' ||
    hash === 'produtos' ||
    hash === 'servicos' ||
    hash === 'saas' ||
    hash === 'comunidades' ||
    hash === 'lideranca' ||
    hash === 'participacao' ||
    hash === 'embaixadorias' ||
    hash === 'opensource' ||
    hash === 'open-source' ||
    hash === 'mediakit' ||
    hash === 'publi' ||
    hash === 'parcerias'
  ) {
    return 'hub';
  }
  if (hash === 'projetos' || hash === 'skills' || hash === 'roadmap') {
    return 'projetos';
  }
  return 'core';
}

function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang');
    return saved === 'pt' || saved === 'en' ? saved : 'pt';
  });

  const [activeTab, setActiveTab] = useState<PortfolioTab>(getInitialTab);
  const [scrolled, setScrolled] = useState(false);

  const t = translations[lang];
  const u = ui[lang];

  // Detecta scroll para dinamismo da cápsula flutuante e barra de progresso Bauhaus
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 28);
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeTab]);

  // Sincroniza idioma e remove resquícios de tema escuro
  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    localStorage.removeItem('theme');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.classList.remove('dark');
  }, [lang]);

  // Transição cinematográfica entre abas usando View Transitions API (com fallback suave)
  const handleTabChange = (tab: PortfolioTab) => {
    const apply = () => {
      setActiveTab(tab);
      window.location.hash = tab === 'core' ? 'profissional' : tab;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (
      docWithVT.startViewTransition &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      docWithVT.startViewTransition(apply);
    } else {
      apply();
    }
  };

  const handleToggleLang = () => {
    const next: Lang = lang === 'pt' ? 'en' : 'pt';
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (
      docWithVT.startViewTransition &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      docWithVT.startViewTransition(() => setLang(next));
    } else {
      setLang(next);
    }
  };

  const handleContactClick = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Re-observa elementos revelados sempre que a aba ou o idioma mudar
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    // Permite render do novo componente antes de observar
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
    }, 50);

    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [activeTab, lang]);

  return (
    <>
      <div className="bauhaus-scroll-bar" aria-hidden="true" />
      <div id="top" />

      {/* Barra de Navegação Cápsula Flutuante */}
      <Nav
        u={u}
        activeTab={activeTab}
        lang={lang}
        scrolled={scrolled}
        onToggleLang={handleToggleLang}
        onSelectTab={handleTabChange}
        onContactClick={handleContactClick}
      />

      {/* Link global no topo direito em todas as telas: Skills & Cupons */}
      <div className="hero-resources-wrap">
        <button
          type="button"
          className={`hero-resources-pill ${activeTab === 'projetos' ? 'is-active' : ''}`}
          id="btn-resources-skills"
          onClick={() => handleTabChange('projetos')}
        >
          <img src={profileImg} alt="" className="hero-resources-avatar" aria-hidden="true" />
          <span className="hero-resources-text mono">
            {lang === 'pt' ? 'Todos os meus recursos:' : 'All my resources:'}
          </span>
          <span className="hero-resources-link mono">
            {lang === 'pt' ? 'Skills & Cupons →' : 'Skills & Coupons →'}
          </span>
        </button>
      </div>

      <main>
        {/* Visão 1: Core Profissional / Início (Default) */}
        {activeTab === 'core' && (
          <CoreProfissionalView t={t} u={u} lang={lang} />
        )}

        {/* Visão 2: Sessão Unificada (Produtos, Comunidades & Embaixadorias/Media Kit) */}
        {activeTab === 'hub' && (
          <AtuacaoUnificadaView t={t} u={u} lang={lang} />
        )}

        {/* Visão 2b: Produtos & Serviços (SaaS sob demanda) */}
        {activeTab === 'produtos' && (
          <div id="view-panel-produtos" className="view-panel fade-in">
            <Produtos u={u} lang={lang} />
          </div>
        )}

        {/* Visão 3: Comunidades & Liderança */}
        {activeTab === 'comunidades' && (
          <ComunidadesLiderancaView t={t} u={u} lang={lang} />
        )}

        {/* Visão 4: Embaixadorias, Parcerias & Media Kit (Unificada) */}
        {activeTab === 'mediakit' && (
          <ParceriasMediaKitView t={t} u={u} lang={lang} />
        )}

        {/* Visão 6: Skills, Roadmaps, Projetos Pessoais & Open Source */}
        {activeTab === 'projetos' && (
          <SkillsRoadmapProjetosView t={t} u={u} lang={lang} />
        )}

        {/* Seção de Contato Universal */}
        <Contato t={t} u={u} />
      </main>
    </>
  );
}

export default App;
