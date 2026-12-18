import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  glossaryRelations,
  glossaryTerms,
  type GlossaryTerm,
} from "../data/glossary";
import {
  expectedGlossaryRecordTermCount,
  loadGlossaryRecordTerms,
} from "../data/glossaryRecords";
import { ExternalLink } from "./ExternalLink";
import { ReviewStatusBadge } from "./ReviewStatusBadge";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

const categoryById: Partial<Record<string, string>> = {
  ecf: "Escriturações e SPED",
  ecd: "Escriturações e SPED",
  sped: "Escriturações e SPED",
  "recuperacao-ecd": "Escriturações e SPED",
  "conta-referencial": "Escriturações e SPED",
  mapeamento: "Escriturações e SPED",
  registro: "Escriturações e SPED",
  bloco: "Escriturações e SPED",
  pva: "Escriturações e SPED",
  validacao: "Escriturações e SPED",
  "plano-de-contas": "Escriturações e SPED",
  "regime-competencia": "Escriturações e SPED",
  lalur: "Tributação e apuração",
  lacs: "Tributação e apuração",
  "lucro-real": "Tributação e apuração",
  "lucro-presumido": "Tributação e apuração",
  "lucro-arbitrado": "Tributação e apuração",
  irpj: "Tributação e apuração",
  csll: "Tributação e apuração",
  "parte-a": "Tributação e apuração",
  "parte-b": "Tributação e apuração",
  "ajuste-fiscal": "Tributação e apuração",
  adicao: "Tributação e apuração",
  exclusao: "Tributação e apuração",
  compensacao: "Tributação e apuração",
  pis: "Contribuições",
  cofins: "Contribuições",
};

function getTermCategory(term: GlossaryTerm) {
  return term.category ?? categoryById[term.id] ?? "Outros conceitos";
}

function firstLetter(term: GlossaryTerm) {
  return normalize(term.term.charAt(0)).toUpperCase();
}

function useGlossaryRecordTerms() {
  const [recordTerms, setRecordTerms] = useState<GlossaryTerm[]>([]);
  const [recordTermsStatus, setRecordTermsStatus] = useState<
    "loading" | "loaded" | "error"
  >("loading");
  const [recordTermsError, setRecordTermsError] = useState("");

  useEffect(() => {
    let active = true;
    void loadGlossaryRecordTerms().then(
      (terms) => {
        if (!active) return;
        setRecordTerms(terms);
        setRecordTermsStatus("loaded");
      },
      (error: unknown) => {
        console.error(
          "Unable to load register entries for the glossary",
          error,
        );
        if (!active) return;
        setRecordTermsError(
          "Não foi possível carregar os termos derivados dos Manuais. As definições gerais continuam disponíveis; tente recarregar ou consulte o catálogo de registros.",
        );
        setRecordTermsStatus("error");
      },
    );
    return () => {
      active = false;
    };
  }, []);

  return { recordTerms, recordTermsStatus, recordTermsError };
}

function GlossaryEntry({
  term,
  onAccess,
}: {
  term: GlossaryTerm;
  onAccess: (termId: string) => void;
}) {
  return (
    <details className="glossary-item" id={term.id}>
      <summary onClick={() => onAccess(term.id)}>
        <strong>{term.term}</strong>
        <span>{term.simple}</span>
        <small>{getTermCategory(term)}</small>
      </summary>
      <div className="registry-detail-body glossary-detail-body">
        <h3>Explicação técnica</h3>
        <p>{term.technical}</p>
        <h3>Aplicação prática</h3>
        <p>{term.example}</p>
        <h3>Relação com a ECF</h3>
        <p>
          {term.ecfRelation ??
            glossaryRelations[term.id]?.ecf ??
            term.relation}
        </p>
        <h3>Relação com a ECD</h3>
        <p>
          {term.ecdRelation ??
            glossaryRelations[term.id]?.ecd ??
            term.relation}
        </p>
        <h3>Conteúdos relacionados</h3>
        <ul>
          {term.links.map((link) => (
            <li key={`${link.to}-${link.label}`}>
              <Link to={link.to}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <h3>Referências oficiais</h3>
        <ul>
          {term.sources.map((source) => (
            <li key={source.href}>
              <ExternalLink href={source.href}>{source.label}</ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

function filterGlossaryTerms(
  allTerms: GlossaryTerm[],
  category: string,
  normalizedQuery: string,
) {
  return allTerms
    .filter((term) => category === "Todas" || getTermCategory(term) === category)
    .filter((term) =>
      normalize(
        [
          term.term,
          getTermCategory(term),
          term.simple,
          term.technical,
          term.example,
          term.relation,
          term.ecfRelation,
          term.ecdRelation,
          ...term.links.map((link) => link.label),
        ].join(" "),
      ).includes(normalizedQuery),
    )
    .sort((left, right) => left.term.localeCompare(right.term, "pt-BR"));
}

function GlossaryDiscovery({
  hasAccessHistory,
  popularTerms,
  letters,
}: {
  hasAccessHistory: boolean;
  popularTerms: GlossaryTerm[];
  letters: string[];
}) {
  return (
    <section className="glossary-discovery" aria-label="Descoberta de termos">
      <div>
        <h2>
          {hasAccessHistory
            ? "Mais acessados nesta visita"
            : "Termos em destaque"}
        </h2>
        <ul className="glossary-popular-list">
          {popularTerms.map((term) => (
            <li key={term.id}>
              <a href={`#${term.id}`}>{term.term}</a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Índice alfabético</h2>
        <nav className="glossary-alphabet" aria-label="Índice alfabético">
          {letters.map((letter) => (
            <a key={letter} href={`#glossary-letter-${letter}`}>
              {letter}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

export function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [accessCounts, setAccessCounts] = useState<
    Partial<Record<string, number>>
  >({});
  const { recordTerms, recordTermsStatus, recordTermsError } =
    useGlossaryRecordTerms();
  const allTerms = useMemo(
    () => [...glossaryTerms, ...recordTerms],
    [recordTerms],
  );
  const normalizedQuery = normalize(query.trim());
  const categories = ["Todas", ...new Set(allTerms.map(getTermCategory))];
  const visibleTerms = useMemo(
    () => filterGlossaryTerms(allTerms, category, normalizedQuery),
    [allTerms, category, normalizedQuery],
  );
  const letters = [...new Set(visibleTerms.map(firstLetter))];
  const popularTerms = [...allTerms]
    .sort(
      (left, right) =>
        (accessCounts[right.id] ?? 0) - (accessCounts[left.id] ?? 0),
    )
    .slice(0, 5);
  const hasAccessHistory = Object.values(accessCounts).some(
    (count) => (count ?? 0) > 0,
  );
  const registerAccess = (termId: string) =>
    setAccessCounts((counts) => ({
      ...counts,
      [termId]: (counts[termId] ?? 0) + 1,
    }));

  return (
    <div className="ecd-page glossary-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Consulta rápida</p>
        <h1>Glossário fiscal e contábil</h1>
        <p>
          Definições curtas, explicações técnicas e conexões para consulta de
          ECF e ECD.
        </p>
        <div className="ecd-statuses" aria-label="Fontes e escopo">
          <ReviewStatusBadge status="in_review" />
          <span className="ecd-status">
            {recordTermsStatus === "loaded"
              ? `${allTerms.length} termos com referências e conexões`
              : recordTermsStatus === "loading"
                ? `${glossaryTerms.length} termos gerais · carregando ${expectedGlossaryRecordTermCount} registros dos Manuais`
                : `${glossaryTerms.length} termos gerais disponíveis`}
          </span>
          <Link className="ecd-status ecd-status-source" to="/fontes">
            Consultar fontes oficiais
          </Link>
        </div>
      </header>

      <section
        className="glossary-search-section"
        aria-label="Pesquisar termos"
      >
        {recordTermsStatus === "error" && (
          <p className="registry-notice" role="alert">
            {recordTermsError}
          </p>
        )}
        <label htmlFor="glossary-search">Pesquisar no glossário</label>
        <input
          id="glossary-search"
          className="ecd-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ex.: lucro real, Parte B, conta referencial"
        />
        <label className="glossary-category-filter" htmlFor="glossary-category">
          Categoria
        </label>
        <select
          id="glossary-category"
          value={category}
          onChange={(event) => setCategory(event.currentTarget.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <p className="ecd-result-count" role="status">
          {visibleTerms.length}{" "}
          {visibleTerms.length === 1
            ? "termo encontrado"
            : "termos encontrados"}
        </p>
      </section>

      <GlossaryDiscovery
        hasAccessHistory={hasAccessHistory}
        popularTerms={popularTerms}
        letters={letters}
      />

      <section
        className="registry-details glossary-list"
        aria-label="Termos do glossário"
      >
        {letters.map((letter) => (
          <section
            className="glossary-letter-group"
            id={`glossary-letter-${letter}`}
            key={letter}
          >
            <h2>{letter}</h2>
            {visibleTerms
              .filter((term) => firstLetter(term) === letter)
              .map((term) => (
                <GlossaryEntry
                  key={term.id}
                  term={term}
                  onAccess={registerAccess}
                />
              ))}
          </section>
        ))}
        {visibleTerms.length === 0 && (
          <p className="registry-empty" role="status">
            Nenhum termo encontrado. Tente outra palavra ou consulte as fontes
            oficiais.
          </p>
        )}
      </section>
      <p className="registry-source-note">
        O glossário é material de apoio, não substitui o leiaute, a legislação
        vigente nem a análise do caso concreto. Confirme a versão e o período
        antes de aplicar uma orientação.
      </p>
    </div>
  );
}
