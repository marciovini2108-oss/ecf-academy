import catalog from "../../data/recordCatalog.json";
import ecfLayout from "../../data/ecfLayout.json";
import ecdLayout from "../../data/ecdLayout.json";
import type { FilingModule } from "../../data/recordBlockNames";
import type { ManualRecordGuidance } from "../../data/loadRecordGuidance";

export type RecordEntry = {
  code: string;
  block: string;
  name: string;
  manualPage: number | null;
};
type CatalogSection = {
  layout: string;
  scope: string;
  manualTitle: string;
  legalAct: string;
  manualUrl: string;
  records: RecordEntry[];
};

export type NextStep = { label: string; to: string };

export const blockOrder: Record<FilingModule, string[]> = {
  ecf: [
    "0",
    "C",
    "E",
    "J",
    "K",
    "L",
    "M",
    "N",
    "P",
    "Q",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "9",
  ],
  ecd: ["0", "C", "I", "J", "K", "9"],
};

export const moduleLabels: Record<FilingModule, string> = {
  ecf: "ECF",
  ecd: "ECD",
};
export const reviewStatuses: Record<FilingModule, string> = {
  ecf: ecfLayout.review.status,
  ecd: ecdLayout.review.status,
};

export function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
}

export function getCatalog(moduleId: FilingModule): CatalogSection {
  return catalog[moduleId];
}

export function getRecords(moduleId: FilingModule): RecordEntry[] {
  return getCatalog(moduleId).records;
}

export function blockPath(moduleId: FilingModule, block: string) {
  return `/${moduleId}/blocos/${encodeURIComponent(block)}`;
}

export function recordPath(moduleId: FilingModule, code: string) {
  return `/${moduleId}/registros/${encodeURIComponent(code)}`;
}

export function getBlockRecords(moduleId: FilingModule, block: string) {
  return getRecords(moduleId).filter((record) => record.block === block);
}

export function getRecordGuidance(
  moduleRecords: Record<string, ManualRecordGuidance>,
  moduleId: FilingModule,
  code: string,
): ManualRecordGuidance {
  const guidance = moduleRecords[code] as ManualRecordGuidance | undefined;
  if (!guidance)
    throw new Error(
      `Manual guidance is missing for ${moduleId} record ${code}`,
    );
  return guidance;
}

export function getNormsUrl(moduleId: FilingModule) {
  return moduleId === "ecf"
    ? "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/114966"
    : "https://normas.receita.fazenda.gov.br/";
}

export function findRecordsByCodes(
  moduleId: FilingModule,
  codes: string[],
): RecordEntry[] {
  return codes
    .map((code) => getRecords(moduleId).find((item) => item.code === code))
    .filter((item): item is RecordEntry => item !== undefined);
}

export function getSmartNextSteps(
  moduleId: FilingModule,
  record: RecordEntry,
  relatedRecords: RecordEntry[],
): NextStep[] {
  if (record.code === "M300") {
    return [
      {
        label: "M305 · Conta da Parte B do e-Lalur",
        to: "/ecf/registros/M305",
      },
      {
        label: "Saldo negativo de IRPJ/CSLL",
        to: "/guias/saldo-negativo-irpj",
      },
      { label: "Caso prático do e-Lalur", to: "/ecf/casos" },
    ];
  }
  if (record.code === "I050") {
    return [
      {
        label: "Mapeamento referencial",
        to: "/temas-fiscais#mapeamento-referencial",
      },
      {
        label: "Fluxo de recuperação ECD → ECF",
        to: "/integracao-ecd-ecf",
      },
      {
        label: "Registro J100 · demonstrações",
        to: "/ecd/registros/J100",
      },
    ];
  }
  return relatedRecords.slice(0, 3).map((item) => ({
    label: `${item.code} · ${item.name}`,
    to: recordPath(moduleId, item.code),
  }));
}

export function getResponsibleText(purpose: string) {
  return /inserido pelo sistema|preenchido pelo sistema|gerado pelo sistema|PGE do Sped/i.test(
    purpose,
  )
    ? "O Manual descreve este registro como gerado ou tratado pelo programa oficial. Confira a regra específica no texto do registro antes de tentar informá-lo manualmente."
    : `A pessoa jurídica obrigada responde pela escrituração. O Manual define os campos e condições deste registro, mas não atribui a preparação a um cargo interno específico.`;
}

export function sectionAnchorId(title: string) {
  return `registry-section-${title
    .normalize("NFD")
    .replace(/[^\w]+/g, "-")
    .toLocaleLowerCase("pt-BR")}`;
}
