import type { SearchEntry } from "./globalSearchData";

export function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

const aliases: Record<string, string[]> = {
  lalur: ["lalur", "e-lalur", "parte a", "parte b"],
  "e-lalur": ["lalur", "e-lalur", "parte a", "parte b"],
  irpj: [
    "irpj",
    "imposto de renda",
    "lucro real",
    "lucro presumido",
    "saldo negativo",
  ],
};

function lalurScore(entry: SearchEntry, title: string) {
  if (entry.category === "Glossário" && title.includes("lalur")) return 52;
  if (title.startsWith("registro m300")) return 51;
  if (title.startsWith("registro m305")) return 49;
  if (title.includes("lalur"))
    return entry.category === "Glossário" ? 48 : 47;
  if (title.startsWith("bloco m")) return 46;
  if (title.includes("parte a") || title.includes("parte b")) return 45;
  if (entry.category === "Caso prático") return 44;
  if (entry.category === "Incentivo fiscal") return 10;
  return undefined;
}

function irpjScore(entry: SearchEntry, title: string) {
  if (title === "irpj") return 50;
  if (title.startsWith("bloco n")) return 49;
  if (title.includes("saldo negativo")) return 48;
  if (title.includes("per/dcomp")) return 47;
  if (title.includes("cruzamentos")) return 46;
  if (entry.category === "Caso prático") return 45;
  if (entry.category === "Simulador") return 44;
  if (normalize(entry.terms ?? "").includes("registro")) return 43;
  return undefined;
}

function genericScore(
  entry: SearchEntry,
  title: string,
  normalizedQuery: string,
) {
  if (entry.priorityTerms?.some((term) => normalizedQuery.includes(term)))
    return 8;
  if (title === normalizedQuery) return 7;
  if (title.startsWith(normalizedQuery)) return 5;
  if (title.includes(normalizedQuery)) return 4;
  if (entry.category === "Glossário") return 3;
  if (normalize(entry.terms ?? "").includes(normalizedQuery)) return 2;
  return 0;
}

function scoreEntry(entry: SearchEntry, normalizedQuery: string) {
  const title = normalize(entry.title);
  if (
    normalizedQuery.includes("lalur") ||
    normalizedQuery.includes("e-lalur")
  ) {
    const score = lalurScore(entry, title);
    if (score !== undefined) return score;
  }
  if (normalizedQuery.includes("irpj")) {
    const score = irpjScore(entry, title);
    if (score !== undefined) return score;
  }
  return genericScore(entry, title, normalizedQuery);
}

export function searchEntries(
  entries: SearchEntry[],
  normalizedQuery: string,
) {
  if (normalizedQuery.length < 2) return [];
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  return entries
    .filter((entry) => {
      const searchable = normalize(
        `${entry.title} ${entry.description} ${entry.category} ${entry.terms ?? ""}`,
      );
      return tokens.every((token) => {
        const equivalentTerms = aliases[token] ?? [token];
        return equivalentTerms.some((equivalent) =>
          searchable.includes(equivalent),
        );
      });
    })
    .sort(
      (left, right) =>
        scoreEntry(right, normalizedQuery) - scoreEntry(left, normalizedQuery),
    );
}

export const categoryOptions = [
  "Todas",
  "Conceito",
  "Registro",
  "Bloco",
  "Erro",
  "Incentivo",
  "Caso",
  "Simulador",
];

function matchesCategoryFilter(entry: SearchEntry, categoryFilter: string) {
  if (categoryFilter === "Conceito")
    return entry.category === "Glossário" || entry.category === "Início";
  if (categoryFilter === "Registro")
    return entry.category.startsWith("Registro ");
  if (categoryFilter === "Bloco") return entry.category.startsWith("Bloco ");
  if (categoryFilter === "Erro")
    return entry.category.includes("erro") || entry.category.includes("Erro");
  if (categoryFilter === "Incentivo")
    return entry.category === "Incentivo fiscal";
  if (categoryFilter === "Caso") return entry.category === "Caso prático";
  if (categoryFilter === "Simulador") return entry.category === "Simulador";
  return true;
}

export function filterByCategory(
  entries: SearchEntry[],
  categoryFilter: string,
) {
  return categoryFilter === "Todas"
    ? entries
    : entries.filter((entry) => matchesCategoryFilter(entry, categoryFilter));
}

export function selectDiverseSuggestions(
  entries: SearchEntry[],
  limit: number,
) {
  const selected: SearchEntry[] = [];
  const seen = new Set<string>();
  const categoryCounts = new Map<string, number>();

  for (const maxPerCategory of [1, 2, Number.POSITIVE_INFINITY]) {
    for (const entry of entries) {
      const identity = `${entry.category}:${entry.href}:${entry.title}`;
      if (
        seen.has(identity) ||
        (categoryCounts.get(entry.category) ?? 0) >= maxPerCategory
      )
        continue;
      selected.push(entry);
      seen.add(identity);
      categoryCounts.set(
        entry.category,
        (categoryCounts.get(entry.category) ?? 0) + 1,
      );
      if (selected.length === limit) return selected;
    }
  }

  return selected;
}
