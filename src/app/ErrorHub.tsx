import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import catalog from "../data/recordCatalog.json";
import type { RecordGuidanceBundle } from "../data/loadRecordGuidance";
import { useRecordGuidance } from "../data/loadRecordGuidance";
import type { FilingModule } from "../data/recordBlockNames";
import { recordBlockNames } from "../data/recordBlockNames";
import { ExternalLink } from "./ExternalLink";
import { ReviewStatusBadge } from "./ReviewStatusBadge";
import {
  buildSearchEntries,
  searchEntries,
  type ModuleFilter,
  type SearchEntry,
} from "./errorHubSearch";

const moduleLabels: Record<FilingModule, string> = { ecf: "ECF", ecd: "ECD" };
const searchSuggestions = [
  "J100",
  "I050",
  "M300",
  "M305",
  "K356",
  "Y720",
  "saldo inicial",
  "plano referencial",
  "recuperação ECD",
  "PVA",
];
const genericRulePrefix = "Regra identificada no leiaute oficial";

function isLoading(bundle: ReturnType<typeof useRecordGuidance>) {
  return bundle.status === "loading";
}

export function ErrorHub() {
  const ecfState = useRecordGuidance("ecf");
  const ecdState = useRecordGuidance("ecd");
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>(
    searchParams.get("module") === "ecf" || searchParams.get("module") === "ecd"
      ? (searchParams.get("module") as FilingModule)
      : "all",
  );

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
    const requestedModule = searchParams.get("module");
    setModuleFilter(
      requestedModule === "ecf" || requestedModule === "ecd"
        ? requestedModule
        : "all",
    );
  }, [searchParams]);

  if (isLoading(ecfState) || isLoading(ecdState)) {
    return (
      <p className="route-loading" role="status">
        Carregando regras indexadas dos Manuais da ECF e da ECD…
      </p>
    );
  }
  if (ecfState.status === "error" || ecdState.status === "error") {
    return (
      <p className="registry-notice" role="alert">
        Não foi possível carregar as orientações dos leiautes. Tente recarregar
        a página.
      </p>
    );
  }

  return (
    <ErrorSearchResults
      ecfGuidance={ecfState.guidance}
      ecdGuidance={ecdState.guidance}
      query={query}
      setQuery={setQuery}
      moduleFilter={moduleFilter}
      setModuleFilter={setModuleFilter}
    />
  );
}

function ErrorResultItem({
  entry,
  normalizedQuery,
}: {
  entry: SearchEntry;
  normalizedQuery: string;
}) {
  const describedRules = entry.rules.filter(
    (rule) => !rule.description.startsWith(genericRulePrefix),
  );
  const relevantRules = normalizedQuery
    ? describedRules.filter((rule) =>
        `${rule.code} ${rule.description}`
          .toLocaleLowerCase("pt-BR")
          .includes(normalizedQuery),
      )
    : describedRules.slice(0, 2);
  const relatedRecords = entry.relatedRecordCodes
    .slice(0, 3)
    .flatMap((code) => {
      const record = catalog[entry.moduleId].records.find(
        (candidate) => candidate.code === code,
      );
      return record ? [record] : [];
    });

  return (
    <li>
      <details className="error-result-card">
        <summary>
          <div className="error-result-meta">
            <span className={`error-module-tag error-module-${entry.moduleId}`}>
              {moduleLabels[entry.moduleId]}
            </span>
            <span>
              Bloco {entry.block} ·{" "}
              {recordBlockNames[entry.moduleId][entry.block]}
            </span>
          </div>
          <span className="error-result-summary-title">
            Registro {entry.code} · {entry.name}
          </span>
          <span className="error-result-summary-count">
            {relevantRules.length > 0
              ? `${Math.min(relevantRules.length, 3)} ${
                  Math.min(relevantRules.length, 3) === 1
                    ? "orientação localizada"
                    : "orientações localizadas"
                }`
              : "Ver orientações e links"}
          </span>
        </summary>
        <div className="error-result-detail">
          <h3>
            <Link to={`/${entry.moduleId}/registros/${entry.code}`}>
              Registro {entry.code} · {entry.name}
            </Link>
          </h3>
          <p className="error-result-purpose">{entry.purpose}</p>
          {relevantRules.length > 0 ? (
            <div className="error-rule-list">
              <h4>Validações e orientações localizadas</h4>
              {relevantRules.slice(0, 3).map((rule) => (
                <article key={`${entry.code}-${rule.code}`}>
                  <code>{rule.code}</code>
                  <p>{rule.description}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className="registry-source-note">
              A seção indexada deste registro não contém uma crítica
              individualizada correspondente à busca. Consulte a mensagem
              completa no PVA e a página do registro.
            </p>
          )}
          {relatedRecords.length > 0 && (
            <div className="error-related-records">
              <h4>Registros relacionados no Manual</h4>
              <ul>
                {relatedRecords.map((record) => (
                  <li key={record.code}>
                    <Link to={`/${entry.moduleId}/registros/${record.code}`}>
                      <code>{record.code}</code> · {record.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="error-result-actions">
            <Link to={`/${entry.moduleId}/registros/${entry.code}`}>
              Abrir registro
            </Link>
            <Link to={`/${entry.moduleId}/blocos/${entry.block}`}>
              Abrir bloco
            </Link>
            <Link to={`/${entry.moduleId}/casos`}>Casos e exercícios</Link>
            <ExternalLink href={catalog[entry.moduleId].manualUrl}>
              Manual oficial
              {entry.manualPage ? ` · p. ${entry.manualPage}` : ""}
            </ExternalLink>
          </div>
        </div>
      </details>
    </li>
  );
}

function ErrorSearchResults({
  ecfGuidance,
  ecdGuidance,
  query,
  setQuery,
  moduleFilter,
  setModuleFilter,
}: {
  ecfGuidance: RecordGuidanceBundle;
  ecdGuidance: RecordGuidanceBundle;
  query: string;
  setQuery: (value: string) => void;
  moduleFilter: ModuleFilter;
  setModuleFilter: (value: ModuleFilter) => void;
}) {
  const entries = useMemo(
    () => buildSearchEntries(ecfGuidance, ecdGuidance),
    [ecfGuidance, ecdGuidance],
  );

  const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const matchingEntries = useMemo(
    () => searchEntries(entries, moduleFilter, normalizedQuery, tokens),
    [entries, moduleFilter, normalizedQuery, tokens],
  );

  function showSuggestion(suggestion: string) {
    setQuery(suggestion);
  }

  return (
    <div className="ecd-page error-hub-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Consulta técnica · ECF + ECD</p>
        <h1>Central de Erros ECF e ECD</h1>
        <p>
          Pesquise por código, registro, bloco, campo ou texto de validação
          identificado nos leiautes oficiais.
        </p>
        <div className="ecd-statuses">
          <ReviewStatusBadge status="in_review" />
          <ExternalLink
            className="ecd-status ecd-status-source"
            href={catalog.ecf.manualUrl}
          >
            Manual oficial ECF · leiaute {catalog.ecf.layout}
          </ExternalLink>
          <ExternalLink
            className="ecd-status ecd-status-source"
            href={catalog.ecd.manualUrl}
          >
            Manual oficial ECD · leiaute {catalog.ecd.layout}
          </ExternalLink>
        </div>
      </header>

      <section
        className="registry-notice"
        aria-label="Como interpretar os resultados"
      >
        <strong>
          O resultado orienta a investigação; não substitui a mensagem completa
          do PVA
        </strong>
        <p>
          Os resultados abaixo são indexados das regras e orientações
          disponíveis nos Manuais consultados. A causa e a correção dependem do
          texto integral da crítica, do campo, do período e dos dados de origem.
        </p>
      </section>

      <section className="ecd-section" aria-labelledby="error-search-title">
        <h2 id="error-search-title">Pesquisar erro ou validação</h2>
        <div className="error-search-controls">
          <label className="ecd-search-label" htmlFor="error-hub-search">
            Código, registro, bloco, campo ou mensagem
          </label>
          <input
            id="error-hub-search"
            className="ecd-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ex.: M300, saldo inicial, conta referencial, PVA"
          />
          <label className="ecd-search-label" htmlFor="error-hub-module">
            Obrigação
          </label>
          <select
            id="error-hub-module"
            className="error-hub-select"
            value={moduleFilter}
            onChange={(event) =>
              setModuleFilter(event.target.value as ModuleFilter)
            }
          >
            <option value="all">ECF e ECD</option>
            <option value="ecf">Somente ECF</option>
            <option value="ecd">Somente ECD</option>
          </select>
        </div>
        <div
          className="error-search-suggestions"
          aria-label="Pesquisas frequentes"
        >
          {searchSuggestions.map((suggestion) => (
            <button
              type="button"
              key={suggestion}
              onClick={() => showSuggestion(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
        <p className="ecd-result-count" role="status">
          {normalizedQuery
            ? `${matchingEntries.length} registros correspondentes${matchingEntries.length === 50 ? " · refine a busca para ver resultados mais específicos" : ""}`
            : `${matchingEntries.length} registros com orientação indexada para consulta inicial`}
        </p>
        {matchingEntries.length ? (
          <ul className="error-result-list">
            {matchingEntries.map((entry) => (
              <ErrorResultItem
                key={`${entry.moduleId}-${entry.code}`}
                entry={entry}
                normalizedQuery={normalizedQuery}
              />
            ))}
          </ul>
        ) : (
          <p className="registry-empty">
            Nenhum registro indexado corresponde à busca. Tente apenas o código,
            um termo do campo ou confira a mensagem completa no PVA.
          </p>
        )}
      </section>

      <ErrorInvestigationSection />
    </div>
  );
}

function ErrorInvestigationSection() {
  return (
    <section
      className="ecd-section"
      aria-labelledby="error-investigation-title"
    >
      <h2 id="error-investigation-title">Roteiro para investigar uma crítica</h2>
      <ol className="error-investigation-steps">
        <li>
          <strong>Registre a mensagem completa</strong>
          <span>
            Inclua o código, o registro, o campo e a identificação do arquivo
            exibidos pelo PVA.
          </span>
        </li>
        <li>
          <strong>Confirme o contexto</strong>
          <span>
            Verifique obrigação, período, leiaute, regime e a edição do Manual
            aplicável.
          </span>
        </li>
        <li>
          <strong>Localize a regra e os dados de origem</strong>
          <span>
            Compare os valores com o registro, os documentos e as referências
            oficiais.
          </span>
        </li>
        <li>
          <strong>Corrija na origem e valide novamente</strong>
          <span>
            Gere novamente o arquivo e reexecute o PVA; não altere o TXT sem
            avaliar a consistência com o sistema gerador.
          </span>
        </li>
      </ol>
      <div className="explorer-next-grid">
        <Link to="/ecf/explorador">Explorador Interativo ECF</Link>
        <Link to="/ecd/explorador">Explorador Interativo ECD</Link>
        <Link to="/glossario">Glossário</Link>
        <Link to="/simuladores">Simuladores</Link>
        <Link to="/linha-do-tempo">Linha do tempo ECD → ECF</Link>
      </div>
    </section>
  );
}
