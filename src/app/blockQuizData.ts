import type {
  ManualRecordGuidance,
  RecordGuidanceBundle,
} from "../data/loadRecordGuidance";
import type { FilingModule } from "../data/recordBlockNames";
import type { RecordEntry } from "./recordAtlas/recordAtlasData";

export type QuizOption = {
  id: string;
  label: string;
  sourceRecordCode: string;
};

export type BlockQuizQuestion = {
  id: string;
  type: "purpose" | "field" | "occurrence" | "relationship" | "validation" | "example";
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
  recordCode: string;
  manualPage: number | null;
};

type QuizSourceRecord = RecordEntry & {
  guidance: ManualRecordGuidance;
};

function hasSupportedPurpose(record: QuizSourceRecord): boolean {
  const purpose = record.guidance.purpose.trim();
  return (
    purpose.length > 0 &&
    !/^O Manual do Leiaute \d+ identifica este registro como .+; a ocorrência, os campos e as validações abaixo reproduzem a seção oficial do registro\.$/.test(
      purpose,
    )
  );
}

function uniqueOptions(
  correct: QuizOption,
  candidates: QuizOption[],
): QuizOption[] | null {
  const selected: QuizOption[] = [correct];
  const labels = new Set([correct.label]);
  for (const candidate of candidates) {
    if (labels.has(candidate.label)) continue;
    selected.push(candidate);
    labels.add(candidate.label);
    if (selected.length === 4) break;
  }
  if (selected.length !== 4) return null;

  const correctIndex = selected.findIndex((option) => option.id === correct.id);
  const offset = (Number(correct.id.replace(/\D/g, "").slice(-1)) || 0) % 4;
  return selected.map((_, index) => selected[(index + offset) % 4]).map((option) => ({
    ...option,
    id: option === selected[correctIndex] ? correct.id : option.id,
  }));
}

function sourceRecords(
  moduleRecords: RecordEntry[],
  guidance: RecordGuidanceBundle,
): QuizSourceRecord[] {
  return moduleRecords.flatMap((record) => {
    if (!Object.prototype.hasOwnProperty.call(guidance.records, record.code)) {
      return [];
    }
    return [{ ...record, guidance: guidance.records[record.code] }];
  });
}

function asOption(
  sourceRecordCode: string,
  label: string,
  id: string,
): QuizOption {
  return { id, label, sourceRecordCode };
}

function makeQuestion(
  fields: Omit<BlockQuizQuestion, "options">,
  correct: QuizOption,
  alternatives: QuizOption[],
): BlockQuizQuestion | null {
  const options = uniqueOptions(correct, alternatives);
  return options ? { ...fields, options } : null;
}

function buildPurposeQuestion(
  target: QuizSourceRecord,
  allRecords: QuizSourceRecord[],
): BlockQuizQuestion | null {
  if (!hasSupportedPurpose(target)) return null;
  const correct = asOption(target.code, target.guidance.purpose, `purpose-${target.code}`);
  const alternatives = allRecords
    .filter(
      (record) => record.code !== target.code && hasSupportedPurpose(record),
    )
    .map((record) =>
      asOption(record.code, record.guidance.purpose, `purpose-${record.code}`),
    );
  return makeQuestion(
    {
      id: `${target.code}-purpose`,
      type: "purpose",
      prompt: `Qual finalidade está associada ao Registro ${target.code} — ${target.name} — no material extraído do Manual?`,
      correctOptionId: correct.id,
      explanation: `O trecho indexado para o Registro ${target.code} descreve sua finalidade assim: “${target.guidance.purpose}”. Consulte a página indicada do Manual para o contexto completo.`,
      recordCode: target.code,
      manualPage: target.manualPage,
    },
    correct,
    alternatives,
  );
}

function buildFieldDescriptionQuestion(
  target: QuizSourceRecord,
  allRecords: QuizSourceRecord[],
  usedFacts: Set<string>,
): BlockQuizQuestion | null {
  const field = target.guidance.fields.find(
    (item) =>
      item.description.trim() &&
      !usedFacts.has(`${target.code}:field:${item.code}`),
  );
  if (!field) return null;
  usedFacts.add(`${target.code}:field:${field.code}`);

  const correct = asOption(
    target.code,
    `${field.code} — ${field.description}`,
    `field-description-${target.code}-${field.code}`,
  );
  const alternatives = allRecords.flatMap((record) =>
    record.guidance.fields
      .filter((item) => item.description.trim())
      .map((item) =>
        asOption(
          record.code,
          `${item.code} — ${item.description}`,
          `field-description-${record.code}-${item.code}`,
        ),
      ),
  );
  return makeQuestion(
    {
      id: `${target.code}-field-${field.code}`,
      type: "field",
      prompt: `Qual descrição está associada ao campo ${field.code} do Registro ${target.code}, segundo a extração do Manual?`,
      correctOptionId: correct.id,
      explanation: `O material indexado associa ao campo ${field.code} do Registro ${target.code} esta descrição: “${field.description}”. A resposta reproduz a extração; confirme o contexto na página do Manual.`,
      recordCode: target.code,
      manualPage: target.manualPage,
    },
    correct,
    alternatives,
  );
}

function buildFieldCodeQuestion(
  target: QuizSourceRecord,
  allRecords: QuizSourceRecord[],
  usedFacts: Set<string>,
): BlockQuizQuestion | null {
  const field = target.guidance.fields.filter(
    (item) =>
      item.description.trim() &&
      !usedFacts.has(`${target.code}:field:${item.code}`),
  ).at(0);
  if (!field) return null;
  usedFacts.add(`${target.code}:field:${field.code}`);

  const correct = asOption(
    target.code,
    field.code,
    `field-code-${target.code}-${field.code}`,
  );
  const targetFieldCodes = new Set(
    target.guidance.fields.map((item) => item.code),
  );
  const alternatives = allRecords.flatMap((record) =>
    record.guidance.fields
      .filter((item) => !targetFieldCodes.has(item.code))
      .map((item) =>
      asOption(record.code, item.code, `field-code-${record.code}-${item.code}`),
      ),
  );
  return makeQuestion(
    {
      id: `${target.code}-field-code-${field.code}`,
      type: "field",
      prompt: `Qual código de campo do Registro ${target.code} está associado a esta descrição no material indexado?\n\n${field.description}`,
      correctOptionId: correct.id,
      explanation: `O material indexado associa a descrição apresentada ao campo ${field.code} do Registro ${target.code}. Verifique a lista completa de campos e a página indicada do Manual.`,
      recordCode: target.code,
      manualPage: target.manualPage,
    },
    correct,
    alternatives,
  );
}

function buildOccurrenceQuestion(
  target: QuizSourceRecord,
  allRecords: QuizSourceRecord[],
): BlockQuizQuestion | null {
  const occurrence = target.guidance.occurrence?.trim();
  if (!occurrence) return null;
  const correct = asOption(
    target.code,
    occurrence,
    `occurrence-${target.code}`,
  );
  const alternatives = allRecords
    .filter(
      (record) =>
        record.code !== target.code && record.guidance.occurrence?.trim(),
    )
    .map((record) =>
      asOption(
        record.code,
        record.guidance.occurrence ?? "",
        `occurrence-${record.code}`,
      ),
    );
  return makeQuestion(
    {
      id: `${target.code}-occurrence`,
      type: "occurrence",
      prompt: `Qual ocorrência está indicada para o Registro ${target.code} — ${target.name} — no material extraído?`,
      correctOptionId: correct.id,
      explanation: `A extração do Manual registra a ocorrência “${occurrence}” para o Registro ${target.code}. Ocorrência descreve a cardinalidade; não determina, sozinha, obrigatoriedade ou aplicabilidade ao caso.`,
      recordCode: target.code,
      manualPage: target.manualPage,
    },
    correct,
    alternatives,
  );
}

function buildRelationshipQuestion(
  target: QuizSourceRecord,
  allRecords: QuizSourceRecord[],
): BlockQuizQuestion | null {
  const code = target.guidance.relatedRecordCodes.find((relatedCode) =>
    allRecords.some((record) => record.code === relatedCode),
  );
  if (!code) return null;
  const related = allRecords.find((record) => record.code === code);
  if (!related) return null;

  const correct = asOption(related.code, `${related.code} — ${related.name}`, `relation-${related.code}`);
  const alternatives = allRecords
    .filter((record) => record.code !== related.code)
    .map((record) =>
      asOption(
        record.code,
        `${record.code} — ${record.name}`,
        `relation-${record.code}`,
      ),
    );
  return makeQuestion(
    {
      id: `${target.code}-relationship-${related.code}`,
      type: "relationship",
      prompt: `Qual registro é citado diretamente como relacionado ao Registro ${target.code} na extração do Manual?`,
      correctOptionId: correct.id,
      explanation: `A lista de relacionamentos extraída para o Registro ${target.code} cita ${related.code} — ${related.name}. A referência direta não significa, por si só, dependência funcional ou obrigatoriedade.`,
      recordCode: target.code,
      manualPage: target.manualPage,
    },
    correct,
    alternatives,
  );
}

function buildValidationQuestion(
  target: QuizSourceRecord,
  allRecords: QuizSourceRecord[],
): BlockQuizQuestion | null {
  const rule = target.guidance.validationRules.find(
    (item) =>
      item.code.trim() &&
      item.description.trim().length > 20 &&
      !/regra identificada no leiaute oficial/i.test(item.description),
  );
  if (!rule) return null;
  const correct = asOption(
    target.code,
    `${rule.code} — ${rule.description}`,
    `rule-${target.code}-${rule.code}`,
  );
  const alternatives = allRecords.flatMap((record) =>
    record.guidance.validationRules
      .filter(
        (item) =>
          item.code.trim() &&
          item.description.trim().length > 20 &&
          !/regra identificada no leiaute oficial/i.test(item.description),
      )
      .map((item) =>
        asOption(
          record.code,
          `${item.code} — ${item.description}`,
          `rule-${record.code}-${item.code}`,
        ),
      ),
  );
  return makeQuestion(
    {
      id: `${target.code}-validation-${rule.code}`,
      type: "validation",
      prompt: `Qual regra aparece associada ao Registro ${target.code} com esta descrição no material extraído?`,
      correctOptionId: correct.id,
      explanation: `A regra ${rule.code} aparece associada ao Registro ${target.code} na extração consultada. Mensagens e condições completas devem ser conferidas diretamente no Manual e no PVA aplicáveis.`,
      recordCode: target.code,
      manualPage: target.manualPage,
    },
    correct,
    alternatives,
  );
}

function buildExampleQuestion(
  target: QuizSourceRecord,
  allRecords: QuizSourceRecord[],
): BlockQuizQuestion | null {
  const fullExample = target.guidance.example?.trim();
  if (!fullExample) return null;
  const excerpt = fullExample.slice(0, 360);
  const example =
    excerpt.length < fullExample.length ? `${excerpt}…` : excerpt;
  const correct = asOption(
    target.code,
    `${target.code} — ${target.name}`,
    `example-${target.code}`,
  );
  const alternatives = allRecords
    .filter((record) => record.code !== target.code && record.guidance.example)
    .map((record) =>
      asOption(
        record.code,
        `${record.code} — ${record.name}`,
        `example-${record.code}`,
      ),
    );
  return makeQuestion(
    {
      id: `${target.code}-example`,
      type: "example",
      prompt: `A extração identificou o trecho abaixo como exemplo do Manual. A qual registro ele está associado?\n\n${example}`,
      correctOptionId: correct.id,
      explanation: `O material indexado associa o trecho ao Registro ${target.code} — ${target.name} — na página ${target.manualPage ?? "não indicada"} do Manual. Confira o exemplo completo no documento oficial.`,
      recordCode: target.code,
      manualPage: target.manualPage,
    },
    correct,
    alternatives,
  );
}

export function buildBlockQuizQuestions(
  moduleId: FilingModule,
  block: string,
  records: RecordEntry[],
  guidance: RecordGuidanceBundle,
): BlockQuizQuestion[] {
  if (moduleId === "ecf" && block === "S") return [];
  const allRecords = sourceRecords(records, guidance);
  const blockRecords = allRecords.filter((record) => record.block === block);
  if (blockRecords.length === 0) return [];

  const usedFacts = new Set<string>();
  const targetAt = (index: number) =>
    blockRecords[Math.min(index, blockRecords.length - 1)];
  const candidates = [
    buildPurposeQuestion(
      blockRecords.find(hasSupportedPurpose) ?? targetAt(0),
      allRecords,
    ),
    buildFieldDescriptionQuestion(targetAt(1), allRecords, usedFacts),
    buildFieldCodeQuestion(targetAt(2), allRecords, usedFacts),
    buildRelationshipQuestion(
      blockRecords.find((record) => record.guidance.relatedRecordCodes.length > 0) ??
        targetAt(3),
      allRecords,
    ) ??
      buildOccurrenceQuestion(
        blockRecords.find((record) => record.guidance.occurrence) ?? targetAt(3),
        allRecords,
      ),
    buildValidationQuestion(
      blockRecords.find((record) =>
        record.guidance.validationRules.some(
          (rule) =>
            rule.description.trim().length > 20 &&
            !/regra identificada no leiaute oficial/i.test(rule.description),
        ),
      ) ??
        blockRecords.find((record) => record.guidance.example) ??
        targetAt(4),
      allRecords,
    ) ??
      buildExampleQuestion(
        blockRecords.find((record) => record.guidance.example) ?? targetAt(4),
        allRecords,
      ),
  ].filter((question): question is BlockQuizQuestion => question !== null);

  const uniqueQuestions = candidates.filter(
    (question, index, list) =>
      list.findIndex((candidate) => candidate.id === question.id) === index,
  );
  return uniqueQuestions.slice(0, 5);
}
