import { Link } from "react-router-dom";
import catalog from "../data/recordCatalog.json";
import ecdLayout from "../data/ecdLayout.json";
import ecfLayout from "../data/ecfLayout.json";
import type { EcdProgress, EcfProgress } from "../data/learningLevels";
import { Icon, type IconName } from "./icons";
import { buildTracks, summarizeTracks, type Track } from "./progressTracks";
import { ReviewStatusBadge } from "./ReviewStatusBadge";
import type { SavedPage } from "./savedPages";

const quickSearches = [
  { label: "M300", to: "/ecf/registros/M300" },
  { label: "I050", to: "/ecd/registros/I050" },
  { label: "J100", to: "/ecd/registros/J100" },
  { label: "saldo negativo", to: "/guias/saldo-negativo-irpj" },
  { label: "erros do PVA", to: "/central-de-erros" },
];

const intentCards: {
  to: string;
  icon: IconName;
  label: string;
  title: string;
  description: string;
  tone: string;
}[] = [
  {
    to: "/jornadas",
    icon: "book",
    label: "Aprender",
    title: "Explorar temas de aprendizagem",
    description: "Percursos por estrutura, registros, validação e aplicação",
    tone: "learning",
  },
  {
    to: "/ecf/blocos",
    icon: "search",
    label: "Consultar",
    title: "Localizar registro ou bloco",
    description: "Busca técnica por código, estrutura e período",
    tone: "consult",
  },
  {
    to: "/central-de-erros",
    icon: "alert",
    label: "Resolver",
    title: "Investigar um erro do PVA",
    description: "Orientação por código, campo ou mensagem",
    tone: "solve",
  },
];

function ContinueLearning({
  tracks,
  completedStages,
  allStages,
}: {
  tracks: Track[];
  completedStages: number;
  allStages: number;
}) {
  if (completedStages === 0) return null;
  const nextTrack =
    tracks.find(
      (track) => track.complete > 0 && track.complete < track.total,
    ) ?? tracks.find((track) => track.complete < track.total);

  return (
    <section
      className="study-dashboard"
      aria-labelledby="study-dashboard-title"
    >
      <div className="study-dashboard-copy">
        <p className="eyebrow">Seu progresso</p>
        <h2 id="study-dashboard-title">
          {nextTrack ? "Continue de onde parou" : "Parabéns, você concluiu as trilhas"}
        </h2>
        <p>
          {nextTrack
            ? `${nextTrack.module} · ${nextTrack.name} · ${nextTrack.complete} de ${nextTrack.total} etapas concluídas`
            : "Você completou todas as etapas disponíveis. Continue explorando os conteúdos da plataforma."}
        </p>
        <Link
          className="study-dashboard-action"
          to={nextTrack?.href ?? "/jornadas"}
        >
          {nextTrack ? "Continuar trilha" : "Explorar trilhas"}
          <Icon name="arrowRight" size={16} />
        </Link>
      </div>
      <div className="study-dashboard-progress">
        <strong>
          {completedStages}
          <span>/{allStages}</span>
        </strong>
        <span>etapas concluídas</span>
        <progress
          value={completedStages}
          max={allStages}
          aria-label="Progresso total das trilhas"
        />
      </div>
    </section>
  );
}

function PrimaryPaths() {
  return (
    <section
      className="dashboard-primary-paths"
      aria-labelledby="primary-paths-title"
    >
      <h2 id="primary-paths-title">O que você quer fazer hoje?</h2>
      <div className="dashboard-primary-grid">
        {intentCards.map((card) => (
          <Link
            key={card.to}
            className={`dashboard-path-${card.tone}`}
            to={card.to}
          >
            <div className="dashboard-path-heading">
              <span className="dashboard-path-icon" aria-hidden="true">
                <Icon name={card.icon} size={20} />
              </span>
              <span className="dashboard-path-label">{card.label}</span>
            </div>
            <strong>{card.title}</strong>
            <small>{card.description}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ModuleCards() {
  const modules = [
    {
      id: "ecf" as const,
      title: "ECF",
      name: "Escrituração Contábil Fiscal",
      layout: `Leiaute ${ecfLayout.version} · AC ${ecfLayout.calendarYear}`,
      records: catalog.ecf.records.length,
    },
    {
      id: "ecd" as const,
      title: "ECD",
      name: "Escrituração Contábil Digital",
      layout: `Leiaute ${ecdLayout.version} · AC ${ecdLayout.calendarYear}`,
      records: catalog.ecd.records.length,
    },
  ];
  return (
    <section className="module-cards" aria-labelledby="module-cards-title">
      <h2 id="module-cards-title">Escolha um módulo</h2>
      <div className="module-card-grid">
        {modules.map((module) => (
          <article className="module-card" key={module.id}>
            <p className="module-card-meta">{module.layout}</p>
            <h3>
              <Link to={`/${module.id}`}>
                {module.title}
                <span className="visually-hidden"> — {module.name}</span>
              </Link>
            </h3>
            <p>{module.name}</p>
            <p className="module-card-count">
              <strong>{module.records}</strong> registros documentados
            </p>
            <div className="module-card-actions">
              <Link to={`/${module.id}/trilha/iniciante`}>
                Começar a trilha {module.title}
              </Link>
              <Link to={`/${module.id}/blocos`}>Mapa de blocos</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PersonalPages({
  recentPages,
  favoritePages,
}: {
  recentPages: SavedPage[];
  favoritePages: SavedPage[];
}) {
  if (recentPages.length === 0 && favoritePages.length === 0) return null;

  return (
    <div className="dashboard-personal-grid">
      {recentPages.length > 0 && (
        <section
          className="dashboard-personal-panel"
          aria-labelledby="recent-pages-title"
        >
          <div className="dashboard-personal-heading">
            <h2 id="recent-pages-title">Acessados recentemente</h2>
            <span>Salvos neste navegador</span>
          </div>
          <ul>
            {recentPages.slice(0, 4).map((page) => (
              <li key={page.href}>
                <Link to={page.href}>
                  {page.title}
                  <Icon name="arrowRight" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {favoritePages.length > 0 && (
        <section
          className="dashboard-personal-panel"
          aria-labelledby="favorite-pages-title"
        >
          <div className="dashboard-personal-heading">
            <h2 id="favorite-pages-title">Seus favoritos</h2>
            <Link to="/favoritos">Ver todos</Link>
          </div>
          <ul>
            {favoritePages.slice(0, 4).map((page) => (
              <li key={page.href}>
                <Link to={page.href}>
                  {page.title}
                  <Icon name="arrowRight" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function TrustFooter() {
  return (
    <section className="trust-footer" aria-label="Estado e origem do conteúdo">
      <ReviewStatusBadge status={ecfLayout.review.status} />
      <span>
        ECF Leiaute {ecfLayout.version} (AC {ecfLayout.calendarYear}) · ECD
        Leiaute {ecdLayout.version} · Conteúdo v{ecfLayout.contentVersion}
      </span>
      <Link to="/fontes">Fontes e verificações</Link>
    </section>
  );
}

function MaterialMethodology() {
  const steps = [
    ["01", "Fonte oficial", "Leitura de manuais e documentos públicos do SPED/Receita Federal."],
    ["02", "Curadoria", "Organização de registros, campos, vínculos e regras por leiaute e período."],
    ["03", "Explicação didática", "Transformação em linguagem progressiva, exemplos fictícios e exercícios."],
    ["04", "Validação humana", "Conteúdo permanece em revisão até conferência técnica por especialista."],
  ];
  return (
    <section className="material-methodology" aria-labelledby="material-methodology-title">
      <p className="eyebrow">Metodologia do material</p>
      <h2 id="material-methodology-title">Como o conteúdo é preparado</h2>
      <ol>
        {steps.map(([number, title, description]) => (
          <li key={number}>
            <span aria-hidden="true">{number}</span>
            <div>
              <strong>{title}</strong>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Dashboard({
  ecfProgress,
  ecdProgress,
  recentPages,
  favoritePages,
}: {
  ecfProgress: EcfProgress;
  ecdProgress: EcdProgress;
  recentPages: SavedPage[];
  favoritePages: SavedPage[];
}) {
  const tracks = buildTracks(ecfProgress, ecdProgress);
  const { completedStages, allStages } = summarizeTracks(tracks);

  return (
    <div className="dashboard-page">
      <header className="page-header dashboard-hero">
        <div className="dashboard-hero-copy">
          <p className="eyebrow">
            Central de conhecimento, consulta técnica e capacitação
          </p>
          <h1>ECF/ECD Academy</h1>
          <p className="dashboard-intro">
            Aprenda, consulte e pratique ECF, ECD, SPED e temas fiscais
            relacionados.
          </p>
          <nav className="quick-searches" aria-label="Buscas frequentes">
            <span>Experimente:</span>
            {quickSearches.map((item) => (
              <Link key={item.label} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <aside className="dashboard-hero-aside" aria-label="Leitura rápida da plataforma">
          <p className="eyebrow">Conteúdo estruturado</p>
          <div className="dashboard-hero-metric">
            <strong>{catalog.ecf.records.length}</strong>
            <span>registros ECF indexados</span>
            <Link to="/ecf/blocos">Consultar ECF</Link>
          </div>
          <div className="dashboard-hero-metric">
            <strong>{catalog.ecd.records.length}</strong>
            <span>registros ECD indexados</span>
            <Link to="/ecd/blocos">Consultar ECD</Link>
          </div>
          <p className="dashboard-hero-source">
            Leiautes de referência do período AC 2025
          </p>
        </aside>
      </header>
      <ModuleCards />
      <PrimaryPaths />
      <ContinueLearning
        tracks={tracks}
        completedStages={completedStages}
        allStages={allStages}
      />
      <MaterialMethodology />
      <PersonalPages recentPages={recentPages} favoritePages={favoritePages} />
      <TrustFooter />
    </div>
  );
}
