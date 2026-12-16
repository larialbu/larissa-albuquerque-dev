export interface AgentSkillItem {
  id: string;
  command: string;
  desc: { pt: string; en: string };
  url: string;
}

export const LARI_SKILLS_REPO = 'https://github.com/larialbu/lari-skills';

export const LARI_SKILLS_INSTALL_PROMPT = {
  pt: 'Instale as skills de https://github.com/larialbu/lari-skills seguindo o AGENTS.md.',
  en: 'Install the skills from https://github.com/larialbu/lari-skills following AGENTS.md.',
};

export const AGENT_SKILLS: AgentSkillItem[] = [
  {
    id: 'sdd-architect',
    command: '/sdd-architect',
    desc: {
      pt: 'Transforma uma ideia vaga em spec.md, requirements.md e context-architecture.md antes de codar.',
      en: 'Turns a vague idea into spec.md, requirements.md, and context-architecture.md before coding.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/sdd-architect/SKILL.md`,
  },
  {
    id: 'context-harness',
    command: '/context-harness',
    desc: {
      pt: 'Audita prompts, limites de MCPs/ferramentas e memória para reduzir alucinações e inchaço.',
      en: 'Audits prompts, MCP/tool boundaries, and memory to reduce hallucinations and bloat.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/context-harness/SKILL.md`,
  },
  {
    id: 'rag-reviewer',
    command: '/rag-reviewer',
    desc: {
      pt: 'Diagnostica falhas em pipelines RAG e sugere ajustes de chunking, metadados e avaliação.',
      en: 'Diagnoses RAG retrieval failures and proposes chunking, metadata, and eval fixes.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/rag-reviewer/SKILL.md`,
  },
  {
    id: 'research-structurer',
    command: '/research-structurer',
    desc: {
      pt: 'Transforma notas soltas em projeto de pesquisa/TCC com problema, objetivos, metodologia e lacunas.',
      en: 'Turns loose notes into a structured research or thesis proposal with problem, goals, and methodology.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/research-structurer/SKILL.md`,
  },
  {
    id: 'collab-visibility',
    command: '/collab-visibility',
    desc: {
      pt: 'Guia documentação viva, InnerSource, rituais leves e métricas claras de progresso em equipe.',
      en: 'Designs living documentation, InnerSource workflows, lightweight rituals, and clear progress metrics.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/collab-visibility/SKILL.md`,
  },
  {
    id: 'literature-synthesizer',
    command: '/literature-synthesizer',
    desc: {
      pt: 'Extrai metodologias, resultados, convergências e divergências entre múltiplos artigos.',
      en: 'Synthesizes methodologies, results, and points of convergence/divergence across multiple papers.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/literature-synthesizer/SKILL.md`,
  },
  {
    id: 'hackathon-architect',
    command: '/hackathon-architect',
    desc: {
      pt: 'Gera cronograma, desafios técnicos, critérios de avaliação e roteiros para hackathons.',
      en: 'Designs hackathon schedules, scoped challenges, judging rubrics, and opening/closing scripts.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/hackathon-architect/SKILL.md`,
  },
  {
    id: 'cfp-curator',
    command: '/cfp-curator',
    desc: {
      pt: 'Avalia propostas de CFP, equilibra trilhas e senioridade na grade e orienta palestrantes.',
      en: 'Evaluates CFP talk proposals, balances track themes and seniority, and coaches speakers.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/cfp-curator/SKILL.md`,
  },
  {
    id: 'tech-content-scripter',
    command: '/tech-content-scripter',
    desc: {
      pt: 'Transforma temas complexos de engenharia e IA em roteiros de Reels ou carrosséis sem clichês.',
      en: 'Turns complex engineering and AI topics into zero-cliche Reels or technical carousel scripts.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/tech-content-scripter/SKILL.md`,
  },
  {
    id: 'socratic-code-mentor',
    command: '/socratic-code-mentor',
    desc: {
      pt: 'Faz code review com perguntas guiadas para ensinar fundamentos sem entregar a resposta pronta.',
      en: 'Guides code reviews with Socratic questions to teach fundamentals without handing over the solution.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/socratic-code-mentor/SKILL.md`,
  },
  {
    id: 'video-edit-style',
    command: '/video-edit-style',
    desc: {
      pt: 'Mantém um guia vivo edit-style.md, calibra por vídeos de referência e registra correções.',
      en: 'Maintains a living edit-style.md guide, calibrates from reference videos, and logs corrections.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/video-edit-style/SKILL.md`,
  },
  {
    id: 'lesson',
    command: '/lesson',
    desc: {
      pt: 'Aula única em HTML: mapa do mundo, cenário, falha, causa raiz e conceito com fontes primárias.',
      en: 'Self-contained HTML lesson from first principles, climbing from real scenario and failure to the concept.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/lesson/SKILL.md`,
  },
  {
    id: 'token-saver',
    command: '/token-saver',
    desc: {
      pt: 'Modo enxuto sem enrolação que economiza tokens mantendo 100% dos fatos técnicos e códigos.',
      en: 'Terse, zero-fluff mode that cuts output tokens while preserving every technical fact and code block.',
    },
    url: `${LARI_SKILLS_REPO}/blob/main/skills/beta/token-saver/SKILL.md`,
  },
];
