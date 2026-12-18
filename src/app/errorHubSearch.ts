import catalog from "../data/recordCatalog.json";
import type {
  ManualRecordGuidance,
  RecordGuidanceBundle,
} from "../data/loadRecordGuidance";
import type { FilingModule } from "../data/recordBlockNames";
import { recordBlockNames } from "../data/recordBlockNames";

export type ModuleFilter = "all" | FilingModule;
export type SearchEntry = {
  moduleId: FilingModule;
  code: string;
  block: string;
  name: string;
  manualPage: number | null;
  purpose: string;
  keyFields: string;
  fields: string;
  rules: { code: string; description: string }[];
  relatedRecordCodes: string[];
};

export function buildSearchEntries(
  ecfGuidance: RecordGuidanceBundle,
  ecdGuidance: RecordGuidanceBundle,
) {
  const bundles: {
    moduleId: FilingModule;
    guidance: RecordGuidanceBundle;
  }[] = [
    { moduleId: "ecf", guidance: ecfGuidance },
    { moduleId: "ecd", guidance: ecdGuidance },
  ];

  return bundles.flatMap(({ moduleId, guidance }) =>
    catalog[moduleId].records.map((record): SearchEntry => {
      const recordGuidance = guidance.records[record.code] as
        | ManualRecordGuidance
        | undefined;
      if (!recordGuidance)
        throw new Error(
          `Manual guidance is missing for ${moduleId} record ${record.code}`,
        );
      return {
        moduleId,
        code: record.code,
        block: record.block,
        name: record.name,
        manualPage: record.manualPage ?? null,
        purpose: recordGuidance.purpose,
        keyFields: recordGuidance.keyFields,
        fields: recordGuidance.fields
          .map((field) => `${field.code} ${field.description}`)
          .join(" "),
        rules: recordGuidance.validationRules.filter((rule) =>
          rule.description.trim(),
        ),
        relatedRecordCodes: recordGuidance.relatedRecordCodes,
      };
    }),
  );
}

function entryRelevance(entry: SearchEntry, normalizedQuery: string) {
  if (!normalizedQuery) return 0;
  const code = entry.code.toLocaleLowerCase("pt-BR");
  if (code === normalizedQuery) return 4;
  if (code.startsWith(normalizedQuery)) return 3;
  return entry.rules.some(
    (rule) => rule.code.toLocaleLowerCase("pt-BR") === normalizedQuery,
  )
    ? 2
    : 1;
}

export function searchEntries(
  entries: SearchEntry[],
  moduleFilter: ModuleFilter,
  normalizedQuery: string,
  tokens: string[],
) {
  const candidates = entries.flatMap((entry) => {
    if (moduleFilter !== "all" && entry.moduleId !== moduleFilter) return [];
    const searchableText = [
      entry.moduleId,
      entry.code,
      entry.block,
      recordBlockNames[entry.moduleId][entry.block],
      entry.name,
      entry.purpose,
      entry.keyFields,
      entry.fields,
      ...entry.relatedRecordCodes,
      ...entry.rules.flatMap((rule) => [rule.code, rule.description]),
    ]
      .join(" ")
      .toLocaleLowerCase("pt-BR");
    if (tokens.some((token) => !searchableText.includes(token))) return [];

    return [{ ...entry, relevance: entryRelevance(entry, normalizedQuery) }];
  });

  return candidates
    .sort(
      (left, right) =>
        right.relevance - left.relevance ||
        left.code.localeCompare(right.code, "pt-BR"),
    )
    .slice(0, normalizedQuery ? 50 : 16);
}
