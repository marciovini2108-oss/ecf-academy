import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import catalog from "../data/recordCatalog.json";
import ecfLayout from "../data/ecfLayout.json";
import ecdLayout from "../data/ecdLayout.json";
import type {
  ManualRecordGuidance,
  RecordGuidanceBundle,
} from "../data/loadRecordGuidance";
import { useRecordGuidance } from "../data/loadRecordGuidance";
import type { FilingModule } from "../data/recordBlockNames";
import { ExternalLink } from "./ExternalLink";
import { CaseStudyWorkbench, InteractiveCase } from "./OfficialExamplesCaseSections";
import { ReviewStatusBadge } from "./ReviewStatusBadge";

const moduleLabels: Record<FilingModule, string> = { ecf: "ECF", ecd: "ECD" };
const reviewStatuses: Record<FilingModule, string> = {
  ecf: ecfLayout.review.status,
  ecd: ecdLayout.review.status,
};

export function OfficialExamplesCatalog({
  moduleId,
}: {
  moduleId: FilingModule;
}) {
  const guidanceState = useRecordGuidance(moduleId);

  if (guidanceState.status === "loading") {
    return (
      <p className="route-loading" role="status">
        Carregando exemplos extraídos do Manual…
      </p>
    );
  }
  if (guidanceState.status === "error") {
    return (
      <p className="registry-notice" role="alert">
        Não foi possível carregar os exemplos deste leiaute. Tente recarregar a
        página.
      </p>
    );
  }

  return (
    <ExamplesResults moduleId={moduleId} guidance={guidanceState.guidance} />
  );
}

function ExamplesResults({
  moduleId,
  guidance,
}: {
  moduleId: FilingModule;
  guidance: RecordGuidanceBundle;
}) {
  const [query, setQuery] = useState("");
  const currentCatalog = catalog[moduleId];
  const examples = useMemo(
    () =>
      currentCatalog.records
        .map((record) => {
          const recordGuidance = guidance.records[record.code] as
            | ManualRecordGuidance
            | undefined;
          if (!recordGuidance)
            throw new Error(
              `Manual guidance is missing for ${moduleId} record ${record.code}`,
            );
          return { ...record, guidance: recordGuidance };
        })
        .filter((record) => Boolean(record.guidance.example)),
    [currentCatalog.records, guidance, moduleId],
  );
  const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");
  const matchingExamples = useMemo(() => {
    const filtered = normalizedQuery
      ? examples.filter((record) =>
          `${record.code} ${record.name} ${record.guidance.purpose} ${record.guidance.example}`
            .toLocaleLowerCase("pt-BR")
            .includes(normalizedQuery),
        )
      : examples;
    return filtered.slice(0, normalizedQuery ? 80 : 12);
  }, [examples, normalizedQuery]);

  return (
    <div className="ecd-page registry-page">
      <header className="ecd-page-header">
        <p className="eyebrow">{moduleLabels[moduleId]} · material de estudo</p>
        <h1>Casos e exemplos oficiais da {moduleLabels[moduleId]}</h1>
        <p>
          Exemplos e orientações transcritos das seções de registros do Manual
          oficial.
        </p>
        <div className="ecd-statuses">
          {moduleId === "ecf" && (
            <ReviewStatusBadge status={reviewStatuses[moduleId]} />
          )}
          <span className="ecd-status">
            {examples.length} registros com exemplo identificado
          </span>
          <span className="ecd-status">
            Leiaute {currentCatalog.layout} · {currentCatalog.scope}
          </span>
          <ExternalLink
            className="ecd-status ecd-status-source"
            href={currentCatalog.manualUrl}
          >
            Fonte oficial
          </ExternalLink>
        </div>
      </header>
      <section className="registry-notice">
        <strong>Uso dos exemplos</strong>
        <p>
          Os exemplos foram transcritos do Manual e podem refletir valores
          ilustrativos ou versões específicas. Consulte a página do registro e
          confirme o leiaute e as tabelas aplicáveis ao período.
        </p>
      </section>
      <CaseStudyWorkbench moduleId={moduleId} />
      <InteractiveCase
        moduleId={moduleId}
        manualUrl={currentCatalog.manualUrl}
        manualLabel={`Manual oficial ${moduleLabels[moduleId]} · Leiaute ${currentCatalog.layout} · ${currentCatalog.scope}`}
      />
      <section
        className="ecd-section"
        aria-labelledby={`${moduleId}-examples-search-title`}
      >
        <h2 id={`${moduleId}-examples-search-title`}>
          Pesquisar casos e exemplos
        </h2>
        <label
          className="ecd-search-label"
          htmlFor={`${moduleId}-examples-search`}
        >
          Código, nome ou conteúdo do exemplo
        </label>
        <input
          id={`${moduleId}-examples-search`}
          className="ecd-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ex.: lançamentos, plano de contas, registro 0000"
        />
        <p className="ecd-result-count" role="status">
          {matchingExamples.length} exemplos exibidos
        </p>
        {matchingExamples.length ? (
          <div className="registry-example-grid">
            {matchingExamples.map((record) => (
              <article className="registry-example-card" key={record.code}>
                <p className="registry-kicker">
                  Registro {record.code} · p.{" "}
                  {record.manualPage ?? "não indicada"}
                </p>
                <h3>{record.name}</h3>
                <p>{record.guidance.purpose}</p>
                <details>
                  <summary>Ver exemplo do Manual</summary>
                  <pre className="registry-example">
                    {record.guidance.example}
                  </pre>
                </details>
                <Link
                  className="ecd-text-link"
                  to={`/${moduleId}/registros/${record.code}`}
                >
                  Abrir detalhes do registro
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p className="registry-empty">
            Nenhum exemplo do Manual corresponde à pesquisa.
          </p>
        )}
        {normalizedQuery && matchingExamples.length === 80 && (
          <p className="registry-source-note">
            Exibidos os primeiros 80 resultados; refine a pesquisa para
            restringir a lista.
          </p>
        )}
      </section>
    </div>
  );
}
