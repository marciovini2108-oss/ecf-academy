import { useMemo, useState, type ReactNode } from "react";
import {
  DeadlinesTopic,
  EstimatesTopic,
  NegativeBalanceTopic,
  ParametersTopic,
} from "./criticalTopics/FilingTopics";
import {
  CrossChecksTopic,
  ExploitationProfitTopic,
  LayoutChangesTopic,
  ReferentialMappingTopic,
} from "./criticalTopics/ReconciliationTopics";

type CriticalCategory = "obrigacoes" | "apuracao" | "cruzamentos";

const categories: Record<
  CriticalCategory,
  { label: string; description: string }
> = {
  obrigacoes: {
    label: "Obrigações e estrutura",
    description: "Prazos, parâmetros e mudanças de leiaute.",
  },
  apuracao: {
    label: "Apuração tributária",
    description: "Estimativas, saldos negativos e benefícios fiscais.",
  },
  cruzamentos: {
    label: "ECD × ECF",
    description: "Recuperação, consistência e mapeamentos.",
  },
};

const topics: {
  id: string;
  title: string;
  keywords: string;
  category: CriticalCategory;
  component: ReactNode;
}[] = [
  {
    id: "prazos-retificacao",
    title: "Prazos, penalidades e retificação",
    keywords: "prazo entrega retificacao substituicao penalidade junho julho",
    category: "obrigacoes",
    component: <DeadlinesTopic />,
  },
  {
    id: "parametros-0010-0020",
    title: "Parametrizações dos registros 0010 e 0020",
    keywords: "parametro 0010 0020 lucro real presumido arbitrado isenta bloco",
    category: "obrigacoes",
    component: <ParametersTopic />,
  },
  {
    id: "mudancas-leiaute",
    title: "Comparação de exercícios 2024, 2025 e 2026",
    keywords: "leiaute exercicio 2024 2025 2026 manual tabela validacao",
    category: "obrigacoes",
    component: <LayoutChangesTopic />,
  },
  {
    id: "estimativas-suspensao",
    title: "Estimativas mensais e balanço de suspensão ou redução",
    keywords: "estimativa mensal lucro real suspensao reducao balanco irpj",
    category: "apuracao",
    component: <EstimatesTopic />,
  },
  {
    id: "saldo-negativo",
    title: "Saldo negativo de IRPJ e CSLL",
    keywords: "saldo negativo irpj csll compensacao per dcomp antecipacao",
    category: "apuracao",
    component: <NegativeBalanceTopic />,
  },
  {
    id: "lucro-exploracao",
    title: "Lucro da exploração",
    keywords: "lucro exploracao incentivo isencao atividade projeto irpj",
    category: "apuracao",
    component: <ExploitationProfitTopic />,
  },
  {
    id: "cruzamentos",
    title: "Cruzamentos ECD × ECF × DCTF × DCTFWeb",
    keywords: "cruzamento conciliacao dctf dctfweb saldo apuracao irpj csll",
    category: "cruzamentos",
    component: <CrossChecksTopic />,
  },
  {
    id: "mapeamento-referencial",
    title: "Erros de mapeamento referencial",
    keywords: "mapeamento plano contas referencial i050 j050 vinculo",
    category: "cruzamentos",
    component: <ReferentialMappingTopic />,
  },
];

export function CriticalTopicsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CriticalCategory | "todos">("todos");
  const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");

  const matchingTopics = useMemo(
    () =>
      topics.filter((topic) => {
        const matchesCategory =
          category === "todos" || topic.category === category;
        const searchable =
          `${topic.title} ${topic.keywords}`.toLocaleLowerCase("pt-BR");
        return (
          matchesCategory &&
          (!normalizedQuery || searchable.includes(normalizedQuery))
        );
      }),
    [category, normalizedQuery],
  );

  const visibleCategoryIds = (
    ["obrigacoes", "apuracao", "cruzamentos"] as CriticalCategory[]
  ).filter((categoryId) =>
    matchingTopics.some((topic) => topic.category === categoryId),
  );

  return (
    <div className="ecd-page critical-topics-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Consulta técnica · apoio à decisão</p>
        <h1>Temas fiscais críticos</h1>
        <p>
          Encontre uma orientação fiscal, compreenda os pontos de atenção e
          consulte os registros, manuais e fundamentos aplicáveis ao período.
        </p>
        <div className="ecd-statuses">
          <span className="ecd-status">{topics.length} temas operacionais</span>
          <span className="ecd-status">Fontes oficiais</span>
        </div>
      </header>

      <section className="critical-topic-tools" aria-label="Encontrar temas fiscais">
        <label htmlFor="critical-topic-search">Pesquisar assunto</label>
        <div className="critical-topic-search-row">
          <input
            id="critical-topic-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Ex.: saldo negativo, IRPJ, mapeamento"
          />
          {(query || category !== "todos") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("todos");
              }}
            >
              Limpar
            </button>
          )}
        </div>
        <div
          className="critical-topic-filters"
          role="group"
          aria-label="Filtrar por categoria"
        >
          <button
            type="button"
            aria-pressed={category === "todos"}
            onClick={() => setCategory("todos")}
          >
            Todos
          </button>
          {(Object.entries(categories) as [
            CriticalCategory,
            (typeof categories)[CriticalCategory],
          ][]).map(([categoryId, item]) => (
            <button
              type="button"
              key={categoryId}
              aria-pressed={category === categoryId}
              onClick={() => setCategory(categoryId)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="critical-topic-result-count" role="status" aria-live="polite">
          {matchingTopics.length}{" "}
          {matchingTopics.length === 1 ? "tema encontrado" : "temas encontrados"}
        </p>
      </section>

      {visibleCategoryIds.length === 0 ? (
        <section className="critical-topic-empty" aria-labelledby="critical-topic-empty-title">
          <h2 id="critical-topic-empty-title">Nenhum tema corresponde à pesquisa</h2>
          <p>
            Revise os termos informados ou selecione outra categoria. Os
            resultados não substituem manuais nem regras vigentes.
          </p>
        </section>
      ) : (
        visibleCategoryIds.map((categoryId) => {
          const item = categories[categoryId];
          const categoryTopics = matchingTopics.filter(
            (topic) => topic.category === categoryId,
          );
          return (
            <section
              className="critical-topic-group"
              key={categoryId}
              aria-labelledby={`critical-${categoryId}-title`}
            >
              <div className="critical-topic-heading">
                <div>
                  <p className="registry-kicker">
                    {String(
                      (["obrigacoes", "apuracao", "cruzamentos"] as CriticalCategory[]).indexOf(
                        categoryId,
                      ) + 1,
                    ).padStart(2, "0")}{" "}
                    · consulta
                  </p>
                  <h2 id={`critical-${categoryId}-title`}>{item.label}</h2>
                  <p>{item.description}</p>
                </div>
                <span>
                  {categoryTopics.length}{" "}
                  {categoryTopics.length === 1 ? "tema" : "temas"}
                </span>
              </div>
              <div className="critical-topic-list">
                {categoryTopics.map((topic) => (
                  <div className="critical-topic-entry" key={topic.id}>
                    {topic.component}
                  </div>
                ))}
              </div>
            </section>
          );
        })
      )}

      <aside className="critical-topic-disclaimer" aria-label="Nota de aplicação">
        <strong>Aplicação técnica</strong>
        <p>
          Prazos, penalidades e tratamentos podem variar por exercício,
          obrigação e situação da pessoa jurídica. Confirme legislação, manuais
          e programa aplicáveis antes de transmitir ou retificar.
        </p>
      </aside>
    </div>
  );
}
