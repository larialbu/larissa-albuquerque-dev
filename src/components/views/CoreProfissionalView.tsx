import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Sobre } from '../sections/Sobre';
import { Experiencia } from '../sections/Experiencia';
import { Academico } from '../sections/Academico';
import { HardSkills } from '../sections/HardSkills';

interface CoreProfissionalViewProps {
  t: TranslationSet;
  u: UI;
  lang: Lang;
}

export function CoreProfissionalView({ t, u, lang }: CoreProfissionalViewProps) {
  const isPt = lang === 'pt';

  return (
    <div id="view-panel-core" className="view-panel fade-in">
      {/* 1. Hero / Apresentação */}
      <Sobre t={t} u={u} />

      {/* 2. Experiência Profissional & Histórico Acadêmico lado a lado (abrem popup) */}
      <section id="experiencia" className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="section-head reveal in">
            <div>
              <h2 className="section-title">
                {isPt ? 'Experiência & Formação' : 'Experience & Education'}
              </h2>
            </div>
          </div>

          <div className="trajetoria-dual-grid">
            <Experiencia t={t} u={u} lang={lang} />
            <Academico t={t} u={u} lang={lang} />
          </div>
        </div>
      </section>

      {/* 3. Hard Skills (mesmo gap dos cards acima) & O que estou estudando */}
      <section id="skills" className="section section-skills-tight">
        <HardSkills t={t} u={u} lang={lang} />
      </section>
    </div>
  );
}
