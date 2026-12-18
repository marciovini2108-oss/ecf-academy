import catalog from "./recordCatalog.json";
import type { GlossaryTerm } from "./glossary";
import type { ManualField, RecordGuidanceBundle } from "./loadRecordGuidance";
import { recordBlockNames, type FilingModule } from "./recordBlockNames";

const recordCodes: Record<FilingModule, string[]> = {
  ecf: [
    "0000",
    "0010",
    "0020",
    "0021",
    "0030",
    "0930",
    "C050",
    "C051",
    "C155",
    "E155",
    "J050",
    "J051",
    "J053",
    "J100",
    "J990",
    "K155",
    "K156",
    "K355",
    "K356",
    "L100",
    "L200",
    "L210",
    "L300",
    "M010",
    "M300",
    "M305",
    "M310",
    "M312",
    "M350",
    "M355",
    "M360",
    "N500",
    "N600",
    "N615",
    "N630",
    "N670",
    "P200",
    "P300",
    "T120",
    "X280",
    "Y720",
  ],
  ecd: [
    "0000",
    "0007",
    "0020",
    "0035",
    "0990",
    "I010",
    "I050",
    "I051",
    "I052",
    "I075",
    "I100",
    "I150",
    "I155",
    "I200",
    "I250",
    "I300",
    "I350",
    "I355",
    "I500",
    "I510",
    "I550",
    "I555",
    "I990",
    "J001",
    "J005",
    "J100",
    "J150",
    "J210",
    "J215",
    "J800",
    "J930",
    "K001",
    "K030",
    "K100",
  ],
};

const guidanceLoaders = import.meta.glob<{ default: RecordGuidanceBundle }>(
  "./recordGuidance/*.json",
);
type GuidanceLoader = (typeof guidanceLoaders)[string];
type GuidanceField = ManualField;
let termsRequest: Promise<GlossaryTerm[]> | undefined;

function getManualUrl(moduleId: FilingModule) {
  return catalog[moduleId].manualUrl;
}

function resolveManualRecord(
  bundles: Map<string, RecordGuidanceBundle>,
  moduleId: FilingModule,
  code: string,
) {
  const record = catalog[moduleId].records.find((item) => item.code === code);
  if (!record)
    throw new Error(
      `Glossary record is missing from the ${moduleId.toUpperCase()} catalog: ${code}`,
    );
  const bundle = bundles.get(`${moduleId}-${record.block}`);
  const guidance = bundle?.records[code];
  if (!guidance)
    throw new Error(
      `Manual guidance is missing for glossary record ${moduleId.toUpperCase()} ${code}`,
    );
  return { record, guidance };
}

function createStudyExample(
  code: string,
  guidance: RecordGuidanceBundle["records"][string],
) {
  if (guidance.example) return guidance.example;
  const field =
    (guidance.fields.find((item) => item.required === true) ??
      guidance.fields[0]) as GuidanceField | undefined;
  if (field) {
    return `Exemplo didático: ao preparar ${code}, confronte o campo ${field.code} (${field.description}) com o documento de origem e confirme ocorrência e validações do leiaute vigente antes de transmitir.`;
  }
  return `Exemplo didático: antes de gerar ${code}, confronte a informação de origem com os registros vinculados citados no Manual e valide a ocorrência e as regras do período.`;
}

async function loadRecordTerms(): Promise<GlossaryTerm[]> {
  const fileKeys = new Set(
    (Object.entries(recordCodes) as [FilingModule, string[]][]).flatMap(
      ([moduleId, codes]) =>
        codes.map((code) => {
          const record = catalog[moduleId].records.find(
            (item) => item.code === code,
          );
          if (!record)
            throw new Error(
              `Glossary record is missing from the ${moduleId.toUpperCase()} catalog: ${code}`,
            );
          return `${moduleId}-${record.block}`;
        }),
    ),
  );

  const loadedBundles = await Promise.all(
    [...fileKeys].map(async (key) => {
      const loader = guidanceLoaders[`./recordGuidance/${key}.json`] as
        | GuidanceLoader
        | undefined;
      if (!loader) throw new Error(`Manual guidance chunk is missing: ${key}`);
      return [key, (await loader()).default] as const;
    }),
  );
  const bundles = new Map<string, RecordGuidanceBundle>(loadedBundles);

  return (Object.entries(recordCodes) as [FilingModule, string[]][]).flatMap(
    ([moduleId, codes]) => {
      const moduleLabel = moduleId.toUpperCase();
      return codes.map((code) => {
        const { record, guidance } = resolveManualRecord(
          bundles,
          moduleId,
          code,
        );
        const relatedLinks = guidance.relatedRecordCodes
          .slice(0, 3)
          .flatMap((relatedCode) => {
            const relatedRecord = catalog[moduleId].records.find(
              (item) => item.code === relatedCode,
            );
            return relatedRecord
              ? [
                  {
                    label: `${relatedCode} · ${relatedRecord.name}`,
                    to: `/${moduleId}/registros/${relatedCode}`,
                  },
                ]
              : [];
          });
        const fieldSummary = guidance.fields
          .slice(0, 5)
          .map((field) => `${field.code}: ${field.description.split(".")[0]}`)
          .join("; ");
        const ruleSummary = guidance.validationRules
          .filter(
            (rule) =>
              !rule.description.startsWith(
                "Regra identificada no leiaute oficial",
              ),
          )
          .slice(0, 3)
          .map((rule) => rule.code)
          .join(", ");
        const relations =
          relatedLinks.length > 0
            ? `O trecho consultado do Manual cita ${relatedLinks.map((link) => link.label.split(" · ")[0]).join(", ")}.`
            : "A seção consultada não cita outro registro por código; verifique os vínculos funcionais na orientação integral.";
        const sourceLabel = `Manual oficial da ${moduleLabel} · leiaute ${catalog[moduleId].layout}${record.manualPage ? ` · p. ${record.manualPage}` : ""}`;

        return {
          id: `manual-record-${moduleId}-${code.toLocaleLowerCase("pt-BR")}`,
          term: `${code} — ${record.name} (${moduleLabel})`,
          category: moduleId === "ecf" ? "Conceitos ECF" : "Conceitos ECD",
          simple: guidance.purpose,
          technical: [
            `${moduleLabel} · Bloco ${record.block} · ${recordBlockNames[moduleId][record.block]}.`,
            `Ocorrência no leiaute: ${guidance.occurrence ?? "consulte o Manual do período"}.`,
            fieldSummary
              ? `Campos destacados: ${fieldSummary}.`
              : "Consulte a lista integral de campos na página do registro.",
            ruleSummary
              ? `Validações descritas no trecho: ${ruleSummary}.`
              : "Aplique as regras da seção integral do Manual e as tabelas do período.",
          ].join(" "),
          example: createStudyExample(code, guidance),
          relation: relations,
          ecfRelation:
            moduleId === "ecf"
              ? `Registro pertencente ao leiaute ECF, Bloco ${record.block}. A aplicação depende dos parâmetros, do período e da situação da pessoa jurídica.`
              : "A escrituração contábil pode fornecer dados à ECF quando a recuperação e o leiaute aplicáveis permitirem; confira o Bloco C e o Manual.",
          ecdRelation:
            moduleId === "ecd"
              ? `Registro pertencente ao leiaute ECD, Bloco ${record.block}. A ocorrência depende do livro, da escrituração e do período aplicável.`
              : "A ECD registra informações contábeis de origem; ela não substitui os registros fiscais próprios da ECF.",
          links: [
            {
              label: `Abrir registro ${code}`,
              to: `/${moduleId}/registros/${code}`,
            },
            {
              label: `Bloco ${record.block} · ${recordBlockNames[moduleId][record.block]}`,
              to: `/${moduleId}/blocos/${record.block}`,
            },
            ...relatedLinks,
            {
              label: `Pesquisar validações do registro ${code}`,
              to: `/central-de-erros?module=${moduleId}&q=${code}`,
            },
          ],
          sources: [{ label: sourceLabel, href: getManualUrl(moduleId) }],
        };
      });
    },
  );
}

export function loadGlossaryRecordTerms() {
  termsRequest ??= loadRecordTerms().catch((error: unknown) => {
    termsRequest = undefined;
    throw error;
  });
  return termsRequest;
}

export const expectedGlossaryRecordTermCount = Object.values(
  recordCodes,
).reduce((total, codes) => total + codes.length, 0);
