import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import catalog from "../data/recordCatalog.json";
import ecfLayout from "../data/ecfLayout.json";
import ecdLayout from "../data/ecdLayout.json";
import type {
  ManualRecordGuidance,
  ManualRule,
  RecordGuidanceBundle,
} from "../data/loadRecordGuidance";
import { useRecordGuidance } from "../data/loadRecordGuidance";
import type { FilingModule } from "../data/recordBlockNames";
import { ExternalLink } from "./ExternalLink";
import { ReviewStatusBadge } from "./ReviewStatusBadge";

const moduleLabels: Record<FilingModule, string> = { ecf: "ECF", ecd: "ECD" };
const reviewStatuses: Record<FilingModule, string> = {
  ecf: ecfLayout.review.status,
  ecd: ecdLayout.review.status,
};

export function ValidationCenter({ moduleId }: { moduleId: FilingModule }) {
  const guidanceState = useRecordGuidance(moduleId);

  if (guidanceState.status === "loading") {
    return (
      <p className="route-loading" role="status">
        Carregando regras extraídas do Manual…
      </p>
    );
  }
  if (guidanceState.status === "error") {
    return (
      <p className="registry-notice" role="alert">
        Não foi possível carregar as regras deste leiaute. Tente recarregar a
        página.
      </p>
    );
  }

  return (
    <ValidationResults moduleId={moduleId} guidance={guidanceState.guidance} />
  );
}

function ValidationResults({
  moduleId,
  guidance,
}: {
  moduleId: FilingModule;
  guidance: RecordGuidanceBundle;
}) {
  const [query, setQuery] = useState("");
  const currentCatalog = catalog[moduleId];
  const entries = useMemo(
    () =>
      currentCatalog.records.flatMap((record) => {
        const recordGuidance = guidance.records[record.code] as
          | ManualRecordGuidance
          | undefined;
        if (!recordGuidance)
          throw new Error(
            `Manual guidance is missing for ${moduleId} record ${record.code}`,
          );
        return recordGuidance.validationRules.map((rule: ManualRule) => ({
          recordCode: record.code,
          recordName: record.name,
          page: record.manualPage,
          rule,
        }));
      }),
    [currentCatalog.records, guidance, moduleId],
  );
  const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");
  const matchingEntries = useMemo(() => {
    if (!normalizedQuery) {
      return entries
        .filter(
          (entry) =>
            !entry.rule.description.startsWith(
              "Regra identificada no leiaute oficial",
            ),
        )
        .slice(0, 20);
    }

    return entries
      .filter((entry) =>
        `${entry.recordCode} ${entry.recordName} ${entry.rule.code} ${entry.rule.description}`
          .toLocaleLowerCase("pt-BR")
          .includes(normalizedQuery),
      )
      .slice(0, 100);
  }, [entries, normalizedQuery]);
  const describedCount = entries.filter(
    (entry) =>
      !entry.rule.description.startsWith(
        "Regra identificada no leiaute oficial",
      ),
  ).length;

  return (
    <div className="ecd-page registry-page">
      <header className="ecd-page-header">
        <p className="eyebrow">{moduleLabels[moduleId]} · consulta do Manual</p>
        <h1>Centro de erros e validações da {moduleLabels[moduleId]}</h1>
        <p>
          Pesquise as regras de validação transcritas das seções de registros do
          leiaute oficial.
        </p>
        <div className="ecd-statuses">
          <ReviewStatusBadge status={reviewStatuses[moduleId]} />
          <span className="ecd-status">
            Leiaute {currentCatalog.layout} · {currentCatalog.scope}
          </span>
          <span className="ecd-status">
            {entries.length} códigos identificados · {describedCount} com
            descrição no trecho
          </span>
          <ExternalLink
            className="ecd-status ecd-status-source"
            href={currentCatalog.manualUrl}
          >
            Abrir Manual oficial
          </ExternalLink>
        </div>
      </header>
      <section className="registry-notice">
        <strong>Como interpretar</strong>
        <p>
          A regra identificada no leiaute não substitui tabelas dinâmicas,
          validações gerais do arquivo ou a mensagem completa apresentada pelo
          PVA. Consulte o registro e a página oficial para o contexto.
        </p>
      </section>
      <section
        className="ecd-section"
        aria-labelledby={`${moduleId}-validation-search-title`}
      >
        <h2 id={`${moduleId}-validation-search-title`}>
          Pesquisar regra ou registro
        </h2>
        <label
          className="ecd-search-label"
          htmlFor={`${moduleId}-validation-search`}
        >
          Código, nome ou texto da validação
        </label>
        <input
          id={`${moduleId}-validation-search`}
          className="ecd-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ex.: CPF, ocorrência, REGRA_VALIDA_CNPJ"
        />
        <p className="ecd-result-count" role="status">
          {normalizedQuery
            ? `${matchingEntries.length} resultados exibidos`
            : "Regras com descrição disponíveis"}
        </p>
        {matchingEntries.length ? (
          <ul className="registry-rule-index">
            {matchingEntries.map((entry) => (
              <li key={`${entry.recordCode}-${entry.rule.code}`}>
                <div>
                  <code>{entry.rule.code}</code>
                  <p>{entry.rule.description}</p>
                  <span className="registry-page-ref">
                    Manual, p. {entry.page ?? "não indicada"}
                  </span>
                </div>
                <Link to={`/${moduleId}/registros/${entry.recordCode}`}>
                  Registro {entry.recordCode} · {entry.recordName}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="registry-empty">
            Nenhuma validação corresponde à pesquisa. Tente parte do código,
            nome do registro ou campo.
          </p>
        )}
        {normalizedQuery && matchingEntries.length === 100 && (
          <p className="registry-source-note">
            Exibidos os primeiros 100 resultados; refine a pesquisa para
            restringir a lista.
          </p>
        )}
      </section>
    </div>
  );
}
