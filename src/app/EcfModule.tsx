import { lazy, Suspense } from "react";
import { Link, useParams } from "react-router-dom";
import layout from "../data/ecfLayout.json";
import { ecfLevels } from "../data/learningLevels";
import type { EcfLevelId, EcfProgress } from "../data/learningLevels";
import { ExternalLink } from "./ExternalLink";
import { ReviewStatusBadge } from "./ReviewStatusBadge";

const OfficialExamplesCatalog = lazy(async () => ({
  default: (await import("./OfficialExamplesCatalog")).OfficialExamplesCatalog,
}));
const ValidationCenter = lazy(async () => ({
  default: (await import("./ValidationCenter")).ValidationCenter,
}));

const ecfManualUrl =
  "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecf/manuais-e-documentos-tecnicos";
const ecfRulesUrl =
  "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/114966";

const ecfStages = [
  {
    id: "intro",
    title: "O que é a ECF",
    summary: "Finalidade, origem e posição da ECF no SPED.",
    level: "iniciante" as const,
  },
  {
    id: "obligation",
    title: "Obrigatoriedade e prazos",
    summary:
      "Identifique o cenário da empresa e consulte as regras aplicáveis.",
    level: "iniciante" as const,
  },
  {
    id: "integration",
    title: "Relação entre ECF e ECD",
    summary:
      "Entenda quais informações contábeis podem ser recuperadas para a ECF.",
    level: "intermediario" as const,
  },
  {
    id: "structure",
    title: "Blocos e registros",
    summary:
      "Percorra a estrutura do arquivo e localize os registros por tema.",
    level: "intermediario" as const,
  },
  {
    id: "mapping",
    title: "Plano referencial e mapeamentos",
    summary: "Conheça os vínculos entre contas contábeis e referenciais.",
    level: "intermediario" as const,
  },
  {
    id: "calculation",
    title: "Apuração de IRPJ e CSLL",
    summary: "Estude ajustes fiscais e as formas de apuração aplicáveis.",
    level: "avancado" as const,
  },
  {
    id: "validation",
    title: "Validação e entrega",
    summary: "Consulte o fluxo de validação, assinatura e transmissão.",
    level: "avancado" as const,
  },
  {
    id: "errors",
    title: "Erros e diagnósticos",
    summary: "Investigue críticas com apoio das fontes e regras aplicáveis.",
    level: "avancado" as const,
  },
  {
    id: "cases",
    title: "Casos práticos",
    summary:
      "Aplique os conceitos a situações simuladas de diferentes regimes.",
    level: "especialista" as const,
  },
];

function EcfPageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header className="ecd-page-header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="ecd-statuses" aria-label="Estado do conteúdo">
        <span className="ecd-status">
          Leiaute {layout.version} · AC {layout.calendarYear}
        </span>
        <ReviewStatusBadge status={layout.review.status} />
        <span className="ecd-status">Conteúdo v{layout.contentVersion}</span>
        <ExternalLink
          className="ecd-status ecd-status-source"
          href={ecfManualUrl}
        >
          Fonte oficial
        </ExternalLink>
        <span className="ecd-status">Consulte o escopo do Manual</span>
      </div>
    </header>
  );
}

export function EcfLanding() {
  return (
    <div className="ecd-page">
      <EcfPageHeader
        title="Escrituração Contábil Fiscal"
        subtitle="Explore os temas da ECF e consulte os materiais disponíveis conforme seu objetivo."
      />
      <section className="content-methodology-note" aria-label="Metodologia do conteúdo ECF">
        <strong>Metodologia aplicada</strong>
        <p>
          Fonte oficial → estrutura do leiaute → explicação didática → exemplo
          fictício → revisão técnica pendente. Confirme sempre o período,
          leiaute e tabelas aplicáveis.
        </p>
      </section>
      <section className="ecd-section" aria-labelledby="ecf-levels-title">
        <h2 id="ecf-levels-title">Explore os temas de aprendizagem</h2>
        <div className="ecd-level-grid">
          {ecfLevels.map((level) => (
            <Link
              className={`ecd-level-card ecd-level-${level.id}`}
              key={level.id}
              to={`/ecf/trilha/${level.id}`}
            >
              <span className="ecd-level-label">{level.name}</span>
              <p>{level.focus}</p>
              <span className="ecd-card-action">
                Ver trilha <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
        <p className="ecf-atlas-link">
          <Link className="ecd-text-link" to="/ecf/blocos">
            Consultar o mapa de blocos e registros
          </Link>
        </p>
      </section>
    </div>
  );
}

function EcfStageItem({
  stage,
  index,
  levelId,
  completed,
  currentStageId,
  onComplete,
}: {
  stage: (typeof ecfStages)[number];
  index: number;
  levelId: EcfLevelId;
  completed: string[];
  currentStageId: string | undefined;
  onComplete: () => void;
}) {
  const stageLevel = ecfLevels.find((item) => item.id === stage.level);
  const isInLevel = stage.level === levelId;
  const isComplete = isInLevel && completed.includes(stage.id);
  const isCurrent = stage.id === currentStageId;
  const status = isComplete
    ? "Concluída"
    : isCurrent
      ? "Etapa atual"
      : isInLevel
        ? "Próxima etapa"
        : "Outro tema";

  return (
    <li
      className={`ecd-learning-step${isCurrent ? " is-current" : ""}${isComplete ? " is-complete" : ""}${!isInLevel ? " is-other-level" : ""}`}
      aria-current={isCurrent ? "step" : undefined}
    >
      <span className="ecd-step-marker" aria-hidden="true">
        {isComplete ? "✓" : index + 1}
      </span>
      <div className="ecd-step-content">
        <div className="ecd-step-meta">
          <span>{stageLevel?.name}</span>
          <span className="ecd-step-status">{status}</span>
        </div>
        <h3>{stage.title}</h3>
        <p>{stage.summary}</p>
        <details className="ecf-lesson-details">
          <summary>Como estudar esta etapa</summary>
          <div>
            <p>
              <strong>Contexto:</strong> identifique o tema, o período e a
              situação da empresa antes de aplicar uma regra.
            </p>
            <p>
              <strong>Teoria:</strong> confira a finalidade do assunto e a
              documentação oficial correspondente ao Leiaute 12.
            </p>
            <p>
              <strong>Exemplo:</strong> use dados totalmente fictícios e
              mantenha consistência entre contas, registros e cálculos.
            </p>
            <p>
              <strong>Prática e feedback:</strong> explique por que a resposta
              está correta ou qual vínculo deve ser revisado.
            </p>
          </div>
        </details>
        {stage.id === "intro" && (
          <details className="ecf-lesson-details">
            <summary>Ver material introdutório</summary>
            <div>
              <p>
                A ECF é a escrituração digital que informa operações com efeito
                na composição da base de cálculo e no valor devido do IRPJ e da
                CSLL.
              </p>
              <p>
                Ela integra o SPED e substituiu a entrega da DIPJ. Para quem
                apura pelo lucro real, também exerce a função do Livro de
                Apuração do Lucro Real em meio digital.
              </p>
              <ExternalLink href={ecfRulesUrl}>
                Conferir IN RFB nº 2.004/2021, arts. 2º e 5º
              </ExternalLink>
            </div>
          </details>
        )}
        {stage.id === "obligation" && (
          <details className="ecf-lesson-details">
            <summary>Entender obrigatoriedade e prazo</summary>
            <div>
              <p>
                A entrega depende do enquadramento da pessoa jurídica e das
                exceções previstas na norma vigente para o período. Confirme a
                situação concreta antes de concluir pela dispensa.
              </p>
              <ExternalLink href={ecfRulesUrl}>
                Consultar a IN RFB nº 2.004/2021 e alterações
              </ExternalLink>
            </div>
          </details>
        )}
        {stage.id === "structure" && (
          <Link className="ecd-text-link ecf-inline-link" to="/ecf/blocos">
            Consultar blocos e registros
          </Link>
        )}
        {isCurrent && (
          <button
            className="ecd-complete-button"
            type="button"
            onClick={onComplete}
          >
            Marcar etapa como concluída
          </button>
        )}
      </div>
    </li>
  );
}

export function EcfJourney({
  completedByLevel,
  onCompleteStage,
}: {
  completedByLevel: EcfProgress;
  onCompleteStage: (levelId: EcfLevelId, stageId: string) => void;
}) {
  const { level: levelId } = useParams();
  const level = ecfLevels.find((item) => item.id === levelId);

  if (!level) {
    return (
      <section className="ecd-page">
        <EcfPageHeader
          title="Trilha não encontrada"
          subtitle="Escolha um tema para abrir a trilha correspondente."
        />
        <Link className="ecd-text-link" to="/ecf">
          Voltar à exploração de temas
        </Link>
      </section>
    );
  }

  const selectedLevelId = level.id;
  const completed = completedByLevel[level.id] ?? [];
  const currentStageId = level.stageIds.find(
    (stageId) => !completed.includes(stageId),
  );
  const remaining = level.stageIds.length - completed.length;

  function completeCurrentStage() {
    if (currentStageId) onCompleteStage(selectedLevelId, currentStageId);
  }

  return (
    <div className="ecd-page">
      <EcfPageHeader
        title={`Trilha ECF · ${level.name}`}
        subtitle={level.focus}
      />
      <section className="ecd-section" aria-labelledby="ecf-journey-title">
        <div className="ecd-journey-heading">
          <div>
            <h2 id="ecf-journey-title">Sua jornada de aprendizagem</h2>
            <p>
              Etapas organizadas em sequência. O progresso fica salvo neste
              navegador; marcar uma etapa não avalia domínio.
            </p>
          </div>
          <Link className="ecd-text-link" to="/ecf">
            Explorar outros temas
          </Link>
        </div>
        <div className="ecd-progress-summary">
          <span>
            {completed.length} de {level.stageIds.length} etapas concluídas
          </span>
          <span>
            {remaining}{" "}
            {remaining === 1 ? "etapa restante" : "etapas restantes"} neste
            tema
          </span>
        </div>
        <progress
          className="ecd-progress"
          value={completed.length}
          max={level.stageIds.length}
          aria-label={`Progresso da trilha ${level.name}`}
        />
        <ol className="ecd-learning-path">
          {ecfStages
            .filter((stage) => level.stageIds.includes(stage.id))
            .map((stage, index) => (
            <EcfStageItem
              key={stage.id}
              stage={stage}
              index={index}
              levelId={level.id}
              completed={completed}
              currentStageId={currentStageId}
              onComplete={completeCurrentStage}
            />
          ))}
        </ol>
        {remaining === 0 && (
          <p className="ecd-completion-message" role="status">
            Jornada deste tema concluída.
          </p>
        )}
        <details className="dashboard-guided-discovery learning-practice">
          <summary>Praticar e revisar</summary>
          <p>
            O quiz oferece feedback e leva aos registros do Manual. Os casos
            ajudam a revisar a aplicação dos conceitos.
          </p>
          <nav aria-label="Prática complementar da ECF">
            <Link to="/exercicios/blocos">
              Praticar localização de registros
            </Link>
            <Link to="/ecf/casos">Revisar casos e exemplos da ECF</Link>
          </nav>
        </details>
      </section>
    </div>
  );
}

export function EcfCases() {
  return (
    <Suspense
      fallback={
        <p className="route-loading" role="status">
          Carregando exemplos oficiais…
        </p>
      }
    >
      <OfficialExamplesCatalog moduleId="ecf" />
    </Suspense>
  );
}

export function EcfErrorCenter() {
  return (
    <Suspense
      fallback={
        <p className="route-loading" role="status">
          Carregando regras do Manual…
        </p>
      }
    >
      <ValidationCenter moduleId="ecf" />
    </Suspense>
  );
}

type LibraryResource = { title: string; description: string } & (
  | { to: string; href?: undefined }
  | { href: string; to?: undefined }
);

const ecfLibraryResources: LibraryResource[] = [
  {
    title: "Visão geral da ECF",
    description: "Conceitos, finalidade e relação com a ECD.",
    to: "/ecf",
  },
  {
    title: "Obrigatoriedade e prazos",
    description:
      "Estude o tema na trilha de aprendizagem e consulte a norma aplicável.",
    to: "/ecf/trilha/iniciante",
  },
  {
    title: "Blocos e registros",
    description:
      "Consulte a sequência do manual e localize um registro por código ou nome.",
    to: "/ecf/blocos",
  },
  {
    title: "Glossário",
    description: "Consulte termos fiscais, contábeis e do SPED.",
    to: "/glossario",
  },
  {
    title: "Simuladores e exercícios",
    description: "Acesse as ferramentas didáticas disponíveis na plataforma.",
    to: "/simuladores",
  },
  {
    title: "Tabelas e plano de contas",
    description: "Consulte as áreas de apoio disponíveis no app.",
    to: "/tabelas",
  },
  {
    title: "Fontes e verificações",
    description: "Consulte as fontes oficiais e confirme a versão aplicável.",
    to: "/fontes",
  },
  {
    title: "Manual oficial e orientações",
    description: "Acesse manuais, tabelas e comunicados publicados pelo SPED.",
    href: ecfManualUrl,
  },
];

export function EcfLibrary() {
  return (
    <div className="ecd-page">
      <EcfPageHeader
        title="Biblioteca da ECF"
        subtitle="Reúna materiais de consulta sem sobrecarregar a trilha principal."
      />
      <section
        className="ecd-section"
        aria-label="Materiais de consulta da ECF"
      >
        <div className="ecd-library-list">
          {ecfLibraryResources.map((resource) => (
            <article className="ecd-library-item" key={resource.title}>
              <div>
                <h2>{resource.title}</h2>
                <p>{resource.description}</p>
              </div>
              {resource.href === undefined ? (
                <Link className="ecd-text-link" to={resource.to}>
                  Abrir
                </Link>
              ) : (
                <ExternalLink className="ecd-text-link" href={resource.href}>
                  Consultar fonte oficial
                </ExternalLink>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
