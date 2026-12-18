import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import catalog from "../data/recordCatalog.json";
import { useRecordGuidance } from "../data/loadRecordGuidance";
import type {
  ManualField,
  ManualRecordGuidance,
} from "../data/loadRecordGuidance";
import type { FilingModule } from "../data/recordBlockNames";
import { ExternalLink } from "./ExternalLink";
import { ReviewStatusBadge } from "./ReviewStatusBadge";

type PracticeResult = { missingFields: string[] };
type FieldValues = Partial<Record<string, string>>;
type CatalogRecord = (typeof catalog)[FilingModule]["records"][number];

const moduleLabels: Record<FilingModule, string> = { ecf: "ECF", ecd: "ECD" };

export function ValidationPractice() {
  const [moduleId, setModuleId] = useState<FilingModule>("ecd");
  const [recordCode, setRecordCode] = useState("0000");
  const [values, setValues] = useState<FieldValues>({});
  const [result, setResult] = useState<PracticeResult | null>(null);
  const currentCatalog = catalog[moduleId];
  const selectedRecord = currentCatalog.records.find(
    (record) => record.code === recordCode,
  );
  const guidanceState = useRecordGuidance(
    moduleId,
    selectedRecord?.block ?? "",
  );
  const recordGuidance =
    guidanceState.status === "loaded"
      ? guidanceState.guidance.records[recordCode]
      : undefined;
  const requiredFields =
    recordGuidance?.fields.filter((field) => field.required === true) ?? [];

  function changeModule(nextModule: FilingModule) {
    setModuleId(nextModule);
    setRecordCode("0000");
    setValues({});
    setResult(null);
  }

  function changeRecord(nextCode: string) {
    setRecordCode(nextCode);
    setValues({});
    setResult(null);
  }

  function changeValue(code: string, value: string) {
    setValues((current) => ({ ...current, [code]: value }));
    setResult(null);
  }

  function checkFields(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult({
      missingFields: requiredFields
        .filter((field) => !values[field.code]?.trim())
        .map((field) => field.code),
    });
  }

  function clearPractice() {
    setValues({});
    setResult(null);
  }

  return (
    <div className="ecd-page registry-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Prática interativa · campos do leiaute</p>
        <h1>Simulador didático de preenchimento</h1>
        <p>
          Experimente conferir a presença dos campos marcados como obrigatórios
          no trecho selecionado do Manual.
        </p>
        <div className="ecd-statuses">
          <ReviewStatusBadge status="in_review" />
        </div>
      </header>

      <section className="registry-notice" aria-label="Limites do simulador">
        <strong>Não substitui o PVA</strong>
        <p>
          Esta atividade verifica somente campos com obrigatoriedade explícita
          nos dados extraídos do Manual. Não interpreta regras condicionais,
          conteúdo, tabelas, dependências ou um arquivo SPED completo. O
          resultado não certifica validade nem conformidade fiscal.
        </p>
      </section>

      <section
        className="ecd-section"
        aria-labelledby="validation-practice-selection"
      >
        <h2 id="validation-practice-selection">
          Selecione o leiaute e o registro
        </h2>
        <div className="didactic-control-grid">
          <label>
            Escrituração
            <select
              value={moduleId}
              onChange={(event) =>
                changeModule(event.target.value as FilingModule)
              }
            >
              <option value="ecf">ECF</option>
              <option value="ecd">ECD</option>
            </select>
          </label>
          <label>
            Registro
            <select
              value={recordCode}
              onChange={(event) => changeRecord(event.target.value)}
            >
              {currentCatalog.records.map((record) => (
                <option key={record.code} value={record.code}>
                  Registro {record.code} · {record.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {guidanceState.status === "loading" && (
        <p className="route-loading" role="status">
          Carregando campos do Manual…
        </p>
      )}
      {guidanceState.status === "error" && (
        <p className="registry-notice" role="alert">
          Não foi possível carregar os campos do leiaute. Tente recarregar a
          página.
        </p>
      )}
      {guidanceState.status === "loaded" && !recordGuidance && (
        <p className="registry-notice" role="alert">
          O registro selecionado não foi encontrado nos dados do Manual
          carregados.
        </p>
      )}
      {recordGuidance && selectedRecord && (
        <PracticePanel
          moduleId={moduleId}
          recordCode={recordCode}
          selectedRecord={selectedRecord}
          currentCatalog={currentCatalog}
          recordGuidance={recordGuidance}
          requiredFields={requiredFields}
          values={values}
          result={result}
          onSubmit={checkFields}
          onValueChange={changeValue}
          onClear={clearPractice}
        />
      )}
    </div>
  );
}

function PracticeResultFeedback({ result }: { result: PracticeResult }) {
  return (
    <div
      className="didactic-feedback"
      id="validation-practice-feedback"
      role="status"
    >
      {result.missingFields.length > 0 ? (
        <p>
          <strong>Há campos sem valor:</strong>{" "}
          {result.missingFields.join(", ")}.
        </p>
      ) : (
        <p>
          <strong>Nenhum campo marcado como obrigatório ficou vazio.</strong>{" "}
          Isso não valida as regras condicionais ou o arquivo completo.
        </p>
      )}
    </div>
  );
}

function PracticeSheet({
  moduleId,
  recordCode,
  fields,
  values,
  result,
  onValueChange,
}: {
  moduleId: FilingModule;
  recordCode: string;
  fields: ManualField[];
  values: FieldValues;
  result: PracticeResult | null;
  onValueChange: (code: string, value: string) => void;
}) {
  return (
    <div className="practice-sheet">
      <div className="practice-sheet-toolbar">
        <strong>Planilha didática</strong>
        <span>
          {moduleLabels[moduleId]} · Registro {recordCode}
        </span>
        <span className="workbook-scroll-hint">
          Deslize para ver todas as colunas
        </span>
      </div>
      <div
        className="practice-sheet-scroll"
        role="region"
        aria-label={`Campos obrigatórios do Registro ${recordCode}`}
      >
        <table>
          <caption className="visually-hidden">
            Simulação de preenchimento para os campos marcados como obrigatórios
            no Manual
          </caption>
          <thead>
            <tr>
              <th scope="col">Linha</th>
              <th scope="col">Campo</th>
              <th scope="col">Descrição do Manual</th>
              <th scope="col">Valor preenchido</th>
              <th scope="col">Situação</th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field, index) => {
              const isMissing =
                result?.missingFields.includes(field.code) ?? false;
              const value = values[field.code] ?? "";
              return (
                <tr
                  className={isMissing ? "is-missing" : ""}
                  key={field.code}
                >
                  <th scope="row">{String(index + 1).padStart(2, "0")}</th>
                  <td>
                    <code>{field.code}</code>
                  </td>
                  <td>{field.description}</td>
                  <td>
                    <input
                      className="practice-sheet-input"
                      type="text"
                      value={value}
                      onChange={(event) =>
                        onValueChange(field.code, event.currentTarget.value)
                      }
                      aria-label={`${field.code} — ${field.description} (obrigatório)`}
                      aria-invalid={isMissing}
                      aria-describedby={
                        isMissing ? "validation-practice-feedback" : undefined
                      }
                    />
                  </td>
                  <td>{value.trim() ? "Preenchido" : "Pendente"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PracticePanel({
  moduleId,
  recordCode,
  selectedRecord,
  currentCatalog,
  recordGuidance,
  requiredFields,
  values,
  result,
  onSubmit,
  onValueChange,
  onClear,
}: {
  moduleId: FilingModule;
  recordCode: string;
  selectedRecord: CatalogRecord;
  currentCatalog: (typeof catalog)[FilingModule];
  recordGuidance: ManualRecordGuidance;
  requiredFields: ManualField[];
  values: FieldValues;
  result: PracticeResult | null;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onValueChange: (code: string, value: string) => void;
  onClear: () => void;
}) {
  return (
    <section
      className="ecd-section validation-practice-panel"
      aria-labelledby="validation-practice-fields"
    >
      <div className="ecd-statuses">
        <span className="ecd-status">
          Bloco {selectedRecord.block} · p.{" "}
          {selectedRecord.manualPage ?? "não indicada"}
        </span>
        <Link
          className="ecd-status ecd-status-source"
          to={`/${moduleId}/registros/${recordCode}`}
        >
          Abrir detalhes do registro
        </Link>
      </div>
      <h2 id="validation-practice-fields">
        Campos obrigatórios indicados no Manual
      </h2>
      {requiredFields.length > 0 ? (
        <form onSubmit={onSubmit}>
          <PracticeSheet
            moduleId={moduleId}
            recordCode={recordCode}
            fields={requiredFields}
            values={values}
            result={result}
            onValueChange={onValueChange}
          />
          <div className="validation-practice-actions">
            <button type="submit">Verificar campos vazios</button>
            <button type="button" className="secondary" onClick={onClear}>
              Limpar valores
            </button>
          </div>
        </form>
      ) : (
        <p className="registry-empty">
          O trecho carregado não identificou campos marcados como obrigatórios
          para este registro.
        </p>
      )}

      {result && <PracticeResultFeedback result={result} />}

      {recordGuidance.observation && (
        <p className="registry-source-note">{recordGuidance.observation}</p>
      )}
      <p className="registry-source-note">
        Fonte: Manual da {moduleLabels[moduleId]}, Leiaute{" "}
        {currentCatalog.layout}, Registro {recordCode}.{" "}
        <ExternalLink href={currentCatalog.manualUrl}>
          Abrir fonte oficial
        </ExternalLink>
      </p>
    </section>
  );
}
