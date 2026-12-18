import type { FilingModule } from "../../data/recordBlockNames";
import type { ManualRecordGuidance } from "../../data/loadRecordGuidance";
import { ExternalLink } from "../ExternalLink";
import { RecordList } from "./RecordList";
import {
  getCatalog,
  getNormsUrl,
  type RecordEntry,
} from "./recordAtlasData";

export function WhenToUseContent({
  guidance,
}: {
  guidance: ManualRecordGuidance;
}) {
  return (
    <>
      <p>
        Utilize o registro nas situações descritas no objetivo e quando a
        condição prevista no Manual se aplicar ao período da escrituração.
      </p>
      <dl className="registry-block-facts">
        <div>
          <dt>Nível hierárquico no arquivo</dt>
          <dd>
            {guidance.hierarchy ??
              "Verifique o diagrama de hierarquia na página do Manual."}
          </dd>
        </div>
        <div>
          <dt>Ocorrência no leiaute</dt>
          <dd>
            {guidance.occurrence ??
              "Consulte a ocorrência indicada na tabela do registro."}
          </dd>
        </div>
        <div>
          <dt>Campos-chave</dt>
          <dd>
            {guidance.keyFields ||
              "O trecho não identifica uma chave composta para este registro."}
          </dd>
        </div>
      </dl>
      <p>
        A ocorrência descreve a estrutura permitida no leiaute; não significa,
        isoladamente, que o registro seja obrigatório em todos os cenários.
      </p>
    </>
  );
}

function requiredLabel(required: boolean | null) {
  if (required === null) return "Conforme leiaute";
  return required ? "Sim" : "Não";
}

export function FieldsContent({
  guidance,
}: {
  guidance: ManualRecordGuidance;
}) {
  if (!guidance.fields.length) {
    return (
      <p>
        O trecho do Manual não expõe uma tabela de campos para este registro;
        consulte a página oficial indicada e a tabela de registros do leiaute.
      </p>
    );
  }
  return (
    <div className="registry-table-wrap">
      <table className="registry-fields-table">
        <thead>
          <tr>
            <th>Campo</th>
            <th>Descrição no Manual</th>
            <th>Obrigatório</th>
          </tr>
        </thead>
        <tbody>
          {guidance.fields.map((field) => (
            <tr key={`${field.number}-${field.code}`}>
              <td>
                <code>
                  {field.number}. {field.code}
                </code>
              </td>
              <td>
                {field.description ||
                  "Consulte a definição oficial deste campo na página referenciada."}
              </td>
              <td>{requiredLabel(field.required)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ValidationRulesContent({
  guidance,
}: {
  guidance: ManualRecordGuidance;
}) {
  if (!guidance.validationRules.length) {
    return (
      <p>
        Não foi identificado código REGRA_ específico na seção do registro
        consultada. Validações gerais do arquivo, dos campos, das tabelas e do
        PVA continuam aplicáveis conforme o leiaute.
      </p>
    );
  }
  return (
    <ul className="registry-rule-list">
      {guidance.validationRules.map((rule) => (
        <li key={rule.code}>
          <code>{rule.code}</code>
          <p>{rule.description}</p>
        </li>
      ))}
    </ul>
  );
}

export function RelationshipsContent({
  moduleId,
  relatedRecords,
}: {
  moduleId: FilingModule;
  relatedRecords: RecordEntry[];
}) {
  if (!relatedRecords.length) {
    return (
      <p>
        A seção do registro consultada não cita outro registro pelo código como
        relação direta. Não se presume dependência apenas pela ordem
        hierárquica do arquivo.
      </p>
    );
  }
  return (
    <>
      <p>O Manual cita expressamente estes registros relacionados:</p>
      <RecordList moduleId={moduleId} records={relatedRecords} />
      <p>
        As referências indicam relacionamento documental; consulte as regras de
        validação acima para confirmar a dependência e o efeito no cenário
        aplicável.
      </p>
    </>
  );
}

/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- labelled overflow region supports keyboard scrolling */
export function ExampleContent({
  guidance,
}: {
  guidance: ManualRecordGuidance;
}) {
  const example =
    guidance.example ??
    "O trecho do Manual consultado não apresenta um exemplo de preenchimento para este registro. Use a definição dos campos, as regras e as tabelas oficiais correspondentes ao período.";
  const exampleLine = example
    .split(/\r?\n/, 1)[0]
    .split(/\s+Campo\s+\d+\s+[–-]/i, 1)[0]
    .trim();
  const exampleValues = exampleLine.startsWith("|")
    ? exampleLine.split("|").slice(1)
    : [];
  if (exampleLine.endsWith("|")) exampleValues.pop();

  return (
    <>
      {exampleValues.length > 0 ? (
        <div className="document-example-workbook">
          <div className="document-example-toolbar">
            <strong>Exemplo do Manual · visualização em planilha</strong>
            <span>Somente consulta</span>
            <span className="workbook-scroll-hint">
              Deslize para ver todas as colunas
            </span>
          </div>
          <div
            className="document-example-scroll"
            role="region"
            aria-label="Planilha com campos do exemplo"
            tabIndex={0}
          >
            <table>
              <caption className="visually-hidden">
                Campos e valores da linha de exemplo transcrita do Manual
              </caption>
              <thead>
                <tr>
                  <th scope="col">Linha</th>
                  <th scope="col">Campo do leiaute</th>
                  <th scope="col">Descrição do Manual</th>
                  <th scope="col">Valor no exemplo</th>
                </tr>
              </thead>
              <tbody>
                {exampleValues.map((value, index) => {
                  const field = guidance.fields.find(
                    (item) => item.number === index + 1,
                  );
                  return (
                    <tr key={`${field?.code ?? "campo"}-${index}`}>
                      <th scope="row">
                        {String(index + 1).padStart(2, "0")}
                      </th>
                      <td>
                        <code>{field?.code ?? "Campo não identificado"}</code>
                      </td>
                      <td>
                        {field?.description ??
                          "Descrição não indexada neste trecho do Manual."}
                      </td>
                      <td>
                        {value.trim() || "Sem valor no trecho transcrito"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <details className="document-example-source">
            <summary>Ver transcrição original do Manual</summary>
            <pre className="registry-example">{example}</pre>
          </details>
        </div>
      ) : (
        <pre className="registry-example">{example}</pre>
      )}
      {guidance.observation && (
        <p className="registry-source-note">{guidance.observation}</p>
      )}
      {guidance.example && (
        <p>
          Exemplo transcrito do Manual; confira a versão, as tabelas e o
          período antes de reutilizar valores.
        </p>
      )}
    </>
  );
}
/* eslint-enable jsx-a11y/no-noninteractive-tabindex */

export function ErrorsContent({
  guidance,
}: {
  guidance: ManualRecordGuidance;
}) {
  return (
    <>
      <p>
        As validações listadas nesta página são os pontos de consistência
        documentados pelo Manual. A frequência de ocorrência não é indicada
        pela fonte.
      </p>
      {guidance.validationRules.length > 0 ? (
        <ul>
          {guidance.validationRules.slice(0, 5).map((rule) => (
            <li key={rule.code}>
              {rule.code}: {rule.description}
            </li>
          ))}
        </ul>
      ) : (
        <p>
          Consulte as validações de campos, hierarquia e tabelas do leiaute para
          o cenário da escrituração.
        </p>
      )}
    </>
  );
}

export function LegalBasisContent({
  moduleId,
  record,
}: {
  moduleId: FilingModule;
  record: RecordEntry;
}) {
  const currentCatalog = getCatalog(moduleId);
  return (
    <ul>
      <li>
        {currentCatalog.manualTitle}, Registro {record.code}, p.{" "}
        {record.manualPage ?? "não indicada"}; {currentCatalog.legalAct}.{" "}
        <ExternalLink href={currentCatalog.manualUrl}>
          Abrir Manual oficial
        </ExternalLink>
      </li>
      <li>
        Norma geral da obrigação:{" "}
        {moduleId === "ecf" ? "IN RFB nº 2.004/2021" : "IN RFB nº 2.003/2021"}.{" "}
        <ExternalLink href={getNormsUrl(moduleId)}>
          Consultar normas da Receita Federal
        </ExternalLink>
      </li>
    </ul>
  );
}
