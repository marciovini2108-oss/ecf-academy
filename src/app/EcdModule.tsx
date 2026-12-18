import { lazy, Suspense, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ecdLayout from "../data/ecdLayout.json";
import { ecdLevels } from "../data/learningLevels";
import type { EcdLevelId, EcdProgress } from "../data/learningLevels";
import { ExternalLink } from "./ExternalLink";
import { ReviewStatusBadge } from "./ReviewStatusBadge";

const OfficialExamplesCatalog = lazy(async () => ({
  default: (await import("./OfficialExamplesCatalog")).OfficialExamplesCatalog,
}));
const ValidationCenter = lazy(async () => ({
  default: (await import("./ValidationCenter")).ValidationCenter,
}));

const ecdManualUrl =
  "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecd/manuais-e-documentos-tecnicos";
const ecdPortalUrl =
  "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecd";

const ecdStages = [
  {
    id: "intro",
    title: "Introdução",
    summary: "Conceitos fundamentais, finalidade e obrigatoriedade.",
    level: "iniciante" as const,
  },
  {
    id: "accounting",
    title: "Fundamentos contábeis",
    summary: "Livros, demonstrações, plano de contas e partidas dobradas.",
    level: "iniciante" as const,
  },
  {
    id: "structure",
    title: "Estrutura da ECD",
    summary: "Blocos, registros e organização do arquivo.",
    level: "intermediario" as const,
  },
  {
    id: "chart",
    title: "Plano de contas",
    summary: "Plano contábil, plano referencial e mapeamentos.",
    level: "intermediario" as const,
  },
  {
    id: "generation",
    title: "Geração do arquivo",
    summary: "Preparação, consolidação e geração do arquivo digital.",
    level: "avancado" as const,
  },
  {
    id: "pva",
    title: "PVA e validação",
    summary: "Importação, validações, assinatura e transmissão.",
    level: "avancado" as const,
  },
  {
    id: "errors",
    title: "Erros e críticas",
    summary:
      "Pesquise regras de validação citadas no Manual e abra o registro correspondente.",
    level: "avancado" as const,
  },
  {
    id: "cases",
    title: "Exercícios de fixação",
    summary:
      "Questões vinculadas a campos e orientações identificados no Manual oficial.",
    level: "especialista" as const,
  },
  {
    id: "integration",
    title: "Integração ECD x ECF",
    summary:
      "Compare dados recuperados pela ECF com a escrituração contábil de origem e navegue entre registros relacionados.",
    level: "especialista" as const,
  },
];

function EcdStatusBadges() {
  return (
    <div className="ecd-statuses" aria-label="Estado do conteúdo">
      <span className="ecd-status">
        Leiaute {ecdLayout.version} · conteúdo v{ecdLayout.contentVersion}
      </span>
      <ReviewStatusBadge status={ecdLayout.review.status} />
      <ExternalLink
        className="ecd-status ecd-status-source"
        href={ecdManualUrl}
      >
        Manual oficial · ADE Cofis nº 1/2026
      </ExternalLink>
      <span className="ecd-status">Confira a edição aplicável ao período</span>
    </div>
  );
}

function EcdPageHeader({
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
      <EcdStatusBadges />
    </header>
  );
}

export function EcdLanding() {
  return (
    <div className="ecd-page">
      <EcdPageHeader
        title="Escrituração Contábil Digital"
        subtitle="Explore os temas da ECD e consulte os materiais disponíveis conforme seu objetivo."
      />
      <section className="content-methodology-note" aria-label="Metodologia do conteúdo ECD">
        <strong>Metodologia aplicada</strong>
        <p>
          Fonte oficial → estrutura do leiaute → explicação didática → exemplo
          fictício → revisão técnica pendente. Confirme a edição e o período
          aplicáveis.
        </p>
      </section>
      <section className="ecd-section" aria-labelledby="ecd-levels-title">
        <h2 id="ecd-levels-title">Explore os temas de aprendizagem</h2>
        <div className="ecd-level-grid">
          {ecdLevels.map((level) => (
            <Link
              className={`ecd-level-card ecd-level-${level.id}`}
              key={level.id}
              to={`/ecd/trilha/${level.id}`}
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
          <Link className="ecd-text-link" to="/ecd/blocos">
            Consultar o mapa de blocos e registros
          </Link>
        </p>
      </section>
    </div>
  );
}

export function EcdJourney({
  completedByLevel,
  onCompleteStage,
}: {
  completedByLevel: EcdProgress;
  onCompleteStage: (levelId: EcdLevelId, stageId: string) => void;
}) {
  const { level: levelId } = useParams();
  const level = ecdLevels.find((item) => item.id === levelId);

  if (!level) {
    return (
      <section className="ecd-page">
        <EcdPageHeader
          title="Trilha não encontrada"
          subtitle="Escolha um tema para abrir a trilha correspondente."
        />
        <Link className="ecd-text-link" to="/ecd">
          Voltar à exploração de temas
        </Link>
      </section>
    );
  }

  const selectedLevelId = level.id;
  const completed = completedByLevel[selectedLevelId] ?? [];
  const currentStageId = level.stageIds.find(
    (stageId) => !completed.includes(stageId),
  );
  const remaining = level.stageIds.length - completed.length;

  function completeCurrentStage() {
    if (!currentStageId) return;
    onCompleteStage(selectedLevelId, currentStageId);
  }

  return (
    <div className="ecd-page">
      <EcdPageHeader
        title={`Trilha ECD · ${level.name}`}
        subtitle={level.focus}
      />
      <section className="ecd-section" aria-labelledby="ecd-journey-title">
        <div className="ecd-journey-heading">
          <div>
            <h2 id="ecd-journey-title">Sua jornada de aprendizagem</h2>
            <p>
              Etapas organizadas em sequência. O progresso fica salvo neste
              navegador; marcar uma etapa não avalia domínio.
            </p>
          </div>
          <Link className="ecd-text-link" to="/ecd">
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
          {ecdStages
            .filter((stage) => level.stageIds.includes(stage.id))
            .map((stage, index) => {
            const stageLevel = ecdLevels.find(
              (item) => item.id === stage.level,
            );
            const isInLevel = stage.level === level.id;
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
                key={stage.id}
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
                        <strong>Contexto:</strong> identifique por que o assunto
                        aparece nesta fase da trilha e qual decisão ele ajuda a
                        tomar.
                      </p>
                      <p>
                        <strong>Conceito:</strong> consulte o resumo, o Manual
                        oficial e os registros relacionados antes de concluir.
                      </p>
                      <p>
                        <strong>Exemplo e prática:</strong> use um cenário
                        fictício e compare a informação contábil com o resultado
                        fiscal ou a validação esperada.
                      </p>
                      <p>
                        <strong>Feedback:</strong> uma resposta correta deve
                        explicar a regra ou o vínculo consultado; uma resposta
                        incorreta deve indicar o ponto a revisar.
                      </p>
                    </div>
                  </details>
                  {stage.id === "structure" && (
                    <Link
                      className="ecd-text-link ecf-inline-link"
                      to="/ecd/blocos"
                    >
                      Consultar blocos e registros
                    </Link>
                  )}
                  {isCurrent && (
                    <button
                      className="ecd-complete-button"
                      type="button"
                      onClick={completeCurrentStage}
                    >
                      Marcar etapa como concluída
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        {remaining === 0 && (
          <p className="ecd-completion-message" role="status">
            Jornada deste tema concluída.
          </p>
        )}
        <details className="dashboard-guided-discovery learning-practice">
          <summary>Praticar e revisar</summary>
          <p>
            O quiz oferece feedback e leva aos registros do Manual. Os casos e
            exercícios ajudam a revisar a aplicação dos conceitos.
          </p>
          <nav aria-label="Prática complementar da ECD">
            <Link to="/exercicios/blocos">
              Praticar localização de registros
            </Link>
            <Link to="/ecd/casos">Revisar exercícios e exemplos da ECD</Link>
          </nav>
        </details>
      </section>
    </div>
  );
}

export function EcdCases() {
  const [answer, setAnswer] = useState<string | null>(null);

  return (
    <>
      <div className="ecd-page">
        <EcdPageHeader
          title="Exercícios da ECD"
          subtitle="Fixe os conceitos com uma questão e consulte exemplos transcritos do Manual oficial."
        />
        <section
          className="ecd-section ecd-quiz"
          aria-labelledby="ecd-quiz-title"
        >
          <p className="ecd-case-label">Registro 0000 · Campo IND_FIN_ESC</p>
          <fieldset>
            <legend id="ecd-quiz-title">
              Qual valor identifica uma escrituração substituta?
            </legend>
            <label>
              <input
                type="radio"
                name="ecd-fin-esc"
                value="0"
                checked={answer === "0"}
                onChange={() => setAnswer("0")}
              />
              0 — Original
            </label>
            <label>
              <input
                type="radio"
                name="ecd-fin-esc"
                value="1"
                checked={answer === "1"}
                onChange={() => setAnswer("1")}
              />
              1 — Substituta
            </label>
          </fieldset>
          {answer !== null && (
            <p className="ecd-quiz-feedback" role="status" aria-live="polite">
              {answer === "1"
                ? "Correto. O Manual da ECD indica 1 para escrituração substituta."
                : "Revise: o Manual da ECD indica 0 para original e 1 para substituta."}
            </p>
          )}
          <ExternalLink className="ecd-text-link" href={ecdManualUrl}>
            Fonte: Manual da ECD — Registro 0000, campo IND_FIN_ESC
          </ExternalLink>
        </section>
      </div>
      <Suspense
        fallback={
          <p className="route-loading" role="status">
            Carregando exemplos oficiais…
          </p>
        }
      >
        <OfficialExamplesCatalog moduleId="ecd" />
      </Suspense>
    </>
  );
}

export function EcdErrorCenter() {
  return (
    <Suspense
      fallback={
        <p className="route-loading" role="status">
          Carregando regras do Manual…
        </p>
      }
    >
      <ValidationCenter moduleId="ecd" />
    </Suspense>
  );
}

type LibraryResource = { title: string; description: string } & (
  | { to: string; href?: undefined }
  | { href: string; to?: undefined }
);

const libraryResources: LibraryResource[] = [
  {
    title: "Mapa de blocos e registros",
    description:
      "Localize os registros listados no Manual da ECD, por bloco, código ou nome.",
    to: "/ecd/blocos",
  },
  {
    title: "Glossário",
    description: "Consulte os termos e conceitos usados nos módulos.",
    to: "/glossario",
  },
  {
    title: "Manuais oficiais",
    description: "Acesse manuais e documentos técnicos publicados pelo SPED.",
    href: ecdManualUrl,
  },
  {
    title: "Fontes e verificações",
    description:
      "Acompanhe as referências oficiais e o estado de revisão do conteúdo.",
    to: "/fontes",
  },
  {
    title: "Novidades oficiais",
    description:
      "Consulte atualizações e comunicados no portal oficial da ECD.",
    href: ecdPortalUrl,
  },
];

export function EcdLibrary() {
  return (
    <div className="ecd-page">
      <EcdPageHeader
        title="Biblioteca da ECD"
        subtitle="Materiais de consulta reunidos em um só lugar."
      />
      <section className="ecd-section" aria-label="Materiais de consulta">
        <div className="ecd-library-list">
          {libraryResources.map((resource) => (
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
