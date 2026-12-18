import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { recordBlockNames } from "../../data/recordBlockNames";
import type { FilingModule } from "../../data/recordBlockNames";
import { ExternalLink } from "../ExternalLink";
import { ReviewStatusBadge } from "../ReviewStatusBadge";
import { RecordList } from "./RecordList";
import {
  blockOrder,
  blockPath,
  getBlockRecords,
  getCatalog,
  getRecords,
  moduleLabels,
  normalizeSearchText,
  recordPath,
  reviewStatuses,
  type RecordEntry,
} from "./recordAtlasData";

function RecordsIndexHeader({
  moduleId,
  recordCount,
}: {
  moduleId: FilingModule;
  recordCount: number;
}) {
  const label = moduleLabels[moduleId];
  const currentCatalog = getCatalog(moduleId);
  return (
    <header className="ecd-page-header">
      <h1>Mapa de blocos e registros da {label}</h1>
      <p>
        Índice e descrições dos registros extraídos do manual oficial. A
        ocorrência e as validações variam conforme o leiaute e o cenário da
        escrituração.
      </p>
      <div className="ecd-statuses" aria-label="Estado do conteúdo">
        <ReviewStatusBadge status={reviewStatuses[moduleId]} />
        <span className="ecd-status">
          Leiaute {currentCatalog.layout} · {currentCatalog.scope}
        </span>
        <span className="ecd-status">Catálogo: {recordCount} registros</span>
        <ExternalLink
          className="ecd-status ecd-status-source"
          href={currentCatalog.manualUrl}
        >
          Manual oficial · ADE {currentCatalog.legalAct}
        </ExternalLink>
      </div>
    </header>
  );
}

function RecordsIndexNotice({ moduleId }: { moduleId: FilingModule }) {
  return (
    <section className="registry-notice" aria-label="Nota sobre o catálogo">
      <strong>Como usar este catálogo</strong>
      <p>
        A ordem abaixo representa a organização dos blocos no manual, não uma
        dependência automática entre registros. Consulte a ocorrência, as
        condições e as tabelas aplicáveis ao período antes de preparar o
        arquivo.
      </p>
      {moduleId === "ecf" && (
        <p>
          O manual consultado também contém blocos Q, S, V e W; eles foram
          mantidos no índice para não omitir conteúdo oficial.
        </p>
      )}
      {moduleId === "ecd" && (
        <p>
          O manual consultado inclui o Bloco C de informações recuperadas; ele
          foi mantido embora não constasse na lista inicial do escopo.
        </p>
      )}
    </section>
  );
}

function RecordSuggestions({
  moduleId,
  matchingRecords,
}: {
  moduleId: FilingModule;
  matchingRecords: RecordEntry[];
}) {
  return (
    <ul
      className="registry-record-suggestions"
      id={`${moduleId}-record-suggestions`}
      aria-label="Registros encontrados"
    >
      {matchingRecords.slice(0, 8).map((record) => (
        <li key={record.code}>
          <Link to={recordPath(moduleId, record.code)}>
            <code>{record.code}</code>
            <span>
              <strong>{record.name}</strong>
              <small>
                Bloco {record.block} · Manual, p.{" "}
                {record.manualPage ?? "não indicada"}
              </small>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
      {matchingRecords.length === 0 && (
        <li>
          <p role="status">Nenhum registro corresponde à pesquisa.</p>
        </li>
      )}
    </ul>
  );
}

function RecordSearchControl({
  moduleId,
  query,
  setQuery,
  normalizedQuery,
  matchingRecords,
}: {
  moduleId: FilingModule;
  query: string;
  setQuery: (value: string) => void;
  normalizedQuery: string;
  matchingRecords: RecordEntry[];
}) {
  const navigate = useNavigate();
  return (
    <div className="registry-search-control">
      <input
        id={`${moduleId}-registry-search`}
        className="ecd-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Digite para localizar um registro"
        autoComplete="off"
        aria-controls={
          normalizedQuery ? `${moduleId}-record-suggestions` : undefined
        }
        onKeyDown={(event) => {
          if (event.key === "Enter" && matchingRecords.length > 0) {
            event.preventDefault();
            const exactCode = matchingRecords.find(
              (record) => normalizeSearchText(record.code) === normalizedQuery,
            );
            const selected = exactCode ?? matchingRecords[0];
            void navigate(recordPath(moduleId, selected.code));
          }
          if (event.key === "Escape") setQuery("");
        }}
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Limpar pesquisa"
        >
          Limpar
        </button>
      )}
    </div>
  );
}

function RecordSearchPanel({
  moduleId,
  query,
  setQuery,
  blockFilter,
  setBlockFilter,
  normalizedQuery,
  matchingRecords,
}: {
  moduleId: FilingModule;
  query: string;
  setQuery: (value: string) => void;
  blockFilter: string;
  setBlockFilter: (value: string) => void;
  normalizedQuery: string;
  matchingRecords: RecordEntry[];
}) {
  const blockOptions = [
    "Todos",
    ...blockOrder[moduleId].filter(
      (block) => getBlockRecords(moduleId, block).length > 0,
    ),
  ];
  return (
    <div className="registry-search-panel">
      <label
        className="ecd-search-label"
        htmlFor={`${moduleId}-registry-search`}
      >
        <span>Código, nome ou bloco</span>
        <small>Exemplo: 0000, plano de contas ou M300</small>
      </label>
      <RecordSearchControl
        moduleId={moduleId}
        query={query}
        setQuery={setQuery}
        normalizedQuery={normalizedQuery}
        matchingRecords={matchingRecords}
      />
      {normalizedQuery && (
        <RecordSuggestions
          moduleId={moduleId}
          matchingRecords={matchingRecords}
        />
      )}
      <div className="registry-block-filter" aria-label="Filtrar por bloco">
        {blockOptions.map((block) => (
          <button
            type="button"
            key={block}
            aria-pressed={blockFilter === block}
            onClick={() => setBlockFilter(block)}
          >
            {block === "Todos" ? "Todos os blocos" : `Bloco ${block}`}
          </button>
        ))}
      </div>
      <p className="ecd-result-count" role="status">
        {matchingRecords.length}{" "}
        {matchingRecords.length === 1
          ? "registro encontrado"
          : "registros encontrados"}
        {blockFilter !== "Todos" ? ` · Bloco ${blockFilter}` : ""}
      </p>
    </div>
  );
}

function RecordFilterResults({
  moduleId,
  blockFilter,
  normalizedQuery,
  matchingRecords,
}: {
  moduleId: FilingModule;
  blockFilter: string;
  normalizedQuery: string;
  matchingRecords: RecordEntry[];
}) {
  return (
    <div className="registry-filter-results">
      <h3>
        {blockFilter !== "Todos"
          ? `Registros do Bloco ${blockFilter}`
          : "Resultados da pesquisa"}
      </h3>
      {normalizedQuery && (
        <p className="registry-search-note">
          Selecione um registro nas sugestões acima ou pressione Enter para
          abrir o primeiro resultado.
        </p>
      )}
      {matchingRecords.length > 0 ? (
        <RecordList moduleId={moduleId} records={matchingRecords} />
      ) : (
        <p className="registry-empty">
          Nenhum registro corresponde aos filtros selecionados.
        </p>
      )}
    </div>
  );
}

function RecordBlockCards({ moduleId }: { moduleId: FilingModule }) {
  return (
    <ol
      className="registry-block-list"
      aria-label={`Sequência de blocos da ${moduleLabels[moduleId]}`}
    >
      {blockOrder[moduleId].map((block, index) => {
        const blockRecords = getBlockRecords(moduleId, block);
        return (
          <li key={block}>
            <Link
              className="registry-block-card"
              to={blockPath(moduleId, block)}
            >
              <span className="registry-block-number">{index + 1}</span>
              <span className="registry-block-code">Bloco {block}</span>
              <span className="registry-block-name">
                {recordBlockNames[moduleId][block]}
              </span>
              <span className="registry-page-ref">
                {blockRecords.length} registros no catálogo
              </span>
              <span className="registry-card-action">
                Abrir página do bloco <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function RecordsIndex({ moduleId }: { moduleId: FilingModule }) {
  const [query, setQuery] = useState("");
  const [blockFilter, setBlockFilter] = useState("Todos");
  const label = moduleLabels[moduleId];
  const records = getRecords(moduleId);
  const normalizedQuery = normalizeSearchText(query);
  const matchingRecords = useMemo(
    () =>
      records.filter(
        (record) =>
          (blockFilter === "Todos" || record.block === blockFilter) &&
          normalizeSearchText(
            `${record.code} ${record.name} ${recordBlockNames[moduleId][record.block] ?? ""}`,
          ).includes(normalizedQuery),
      ),
    [blockFilter, moduleId, normalizedQuery, records],
  );

  return (
    <div className="ecd-page registry-page">
      <nav className="registry-breadcrumbs" aria-label="Caminho da página">
        <Link to={`/${moduleId}`}>{label}</Link>
        <span aria-hidden="true">/</span>
        <span>Blocos e registros</span>
      </nav>
      <RecordsIndexHeader moduleId={moduleId} recordCount={records.length} />
      <RecordsIndexNotice moduleId={moduleId} />

      <section
        className="ecd-section"
        aria-labelledby={`${moduleId}-registry-search-title`}
      >
        <h2 id={`${moduleId}-registry-search-title`}>Localizar registro</h2>
        <RecordSearchPanel
          moduleId={moduleId}
          query={query}
          setQuery={setQuery}
          blockFilter={blockFilter}
          setBlockFilter={setBlockFilter}
          normalizedQuery={normalizedQuery}
          matchingRecords={matchingRecords}
        />
        {normalizedQuery || blockFilter !== "Todos" ? (
          <RecordFilterResults
            moduleId={moduleId}
            blockFilter={blockFilter}
            normalizedQuery={normalizedQuery}
            matchingRecords={matchingRecords}
          />
        ) : (
          <RecordBlockCards moduleId={moduleId} />
        )}
      </section>
    </div>
  );
}
