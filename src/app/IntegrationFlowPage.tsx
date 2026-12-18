import { useState } from "react";
import { Link } from "react-router-dom";
import catalog from "../data/recordCatalog.json";
import { ExternalLink } from "./ExternalLink";

const steps = [
  {
    title: "Estruture a escrituração contábil",
    scope: "ECD",
    description:
      "A ECD reúne plano de contas, lançamentos e demonstrações contábeis conforme o cenário e o leiaute aplicável.",
    records: [
      { moduleId: "ecd", code: "I050", label: "Plano de Contas" },
      { moduleId: "ecd", code: "I200", label: "Lançamento Contábil" },
      { moduleId: "ecd", code: "I250", label: "Partidas do Lançamento" },
      { moduleId: "ecd", code: "J100", label: "Balanço Patrimonial" },
      { moduleId: "ecd", code: "J150", label: "DRE" },
    ],
  },
  {
    title: "Confira a ECD no PVA",
    scope: "ECD",
    description:
      "Revise a escrituração e a disponibilidade dos dados que serão recuperados, observando o período, a pessoa jurídica e as regras vigentes.",
    records: [],
  },
  {
    title: "Recupere as informações na ECF",
    scope: "ECD → ECF",
    description:
      "Quando aplicável, a recuperação da ECD alimenta informações do Bloco C da ECF. O manual identifica, entre outros, o plano de contas recuperado e seu relacionamento referencial.",
    records: [
      { moduleId: "ecf", code: "C050", label: "Plano de Contas da ECD" },
      { moduleId: "ecf", code: "C051", label: "Plano de Contas Referencial" },
    ],
  },
  {
    title: "Prossiga com a apuração e a validação da ECF",
    scope: "ECF",
    description:
      "Confira os dados recuperados antes de completar os demais blocos. A sequência e os registros aplicáveis dependem do regime, do período e da situação da pessoa jurídica.",
    records: [],
  },
];

const recordConnections = [
  {
    id: "i050-c050",
    source: { code: "I050", label: "Plano de Contas" },
    target: { code: "C050", label: "Plano de Contas da ECD" },
    explanation:
      "O Manual da ECF descreve o C050 como registro preenchido pela funcionalidade de recuperação da ECD, que recupera os registros I050 do período.",
  },
  {
    id: "i051-c051",
    source: { code: "I051", label: "Plano de Contas Referencial" },
    target: { code: "C051", label: "Plano de Contas Referencial" },
    explanation:
      "O Manual da ECF descreve o C051 como registro preenchido pela funcionalidade de recuperação da ECD, que recupera os registros I051 do período.",
  },
] as const;

type RecordConnection = (typeof recordConnections)[number];
type ConnectionId = RecordConnection["id"];

function IntegrationProcess({
  selectedStep,
  onSelect,
}: {
  selectedStep: number;
  onSelect: (index: number) => void;
}) {
  const activeStep = steps[selectedStep];
  return (
    <>
      <ol className="didactic-flow">
        {steps.map((step, index) => (
          <li
            className={`didactic-flow-step${selectedStep === index ? " is-selected" : ""}`}
            key={step.title}
          >
            <button
              type="button"
              className={`didactic-flow-select didactic-flow-${index < 2 ? "ecd" : index === 2 ? "bridge" : "ecf"}`}
              aria-pressed={selectedStep === index}
              aria-controls="integration-flow-detail"
              onClick={() => onSelect(index)}
            >
              <span className="didactic-flow-index" aria-hidden="true">
                {index + 1}
              </span>
              <span className="didactic-flow-label">
                <small>{step.scope}</small>
                <strong>{step.title}</strong>
              </span>
              <span className="didactic-flow-indicator" aria-hidden="true">
                {selectedStep === index ? "Selecionada" : "Ver detalhes"}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <section
        className="didactic-flow-detail"
        id="integration-flow-detail"
        aria-live="polite"
        aria-labelledby="integration-flow-detail-title"
      >
        <p className="registry-kicker">
          Etapa {selectedStep + 1} de {steps.length} · {activeStep.scope}
        </p>
        <h2 id="integration-flow-detail-title">{activeStep.title}</h2>
        <p>{activeStep.description}</p>
        {activeStep.records.length > 0 && (
          <ul
            className="didactic-record-links"
            aria-label={`Registros relacionados à etapa ${selectedStep + 1}`}
          >
            {activeStep.records.map((record) => (
              <li key={`${record.moduleId}-${record.code}`}>
                <Link to={`/${record.moduleId}/registros/${record.code}`}>
                  <code>{record.code}</code> · {record.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

function IntegrationConnectionRow({
  connection,
  selected,
  muted,
  onSelect,
}: {
  connection: RecordConnection;
  selected: boolean;
  muted: boolean;
  onSelect: (id: ConnectionId) => void;
}) {
  return (
    <div
      className={`integration-record-connection${selected ? " is-selected" : ""}${muted ? " is-muted" : ""}`}
    >
      <button
        type="button"
        className="integration-record-card is-ecd"
        aria-pressed={selected}
        aria-controls="integration-connection-detail"
        onClick={() => onSelect(connection.id)}
      >
        <small>ECD · origem</small>
        <strong>{connection.source.code}</strong>
        <span>{connection.source.label}</span>
      </button>
      <span className="integration-record-connector" aria-hidden="true">
        <span />
      </span>
      <button
        type="button"
        className="integration-record-card is-ecf"
        aria-pressed={selected}
        aria-controls="integration-connection-detail"
        onClick={() => onSelect(connection.id)}
      >
        <small>ECF · destino</small>
        <strong>{connection.target.code}</strong>
        <span>{connection.target.label}</span>
      </button>
    </div>
  );
}

function IntegrationConnectionDetail({
  connection,
}: {
  connection: RecordConnection | undefined;
}) {
  return (
    <section
      className="integration-connection-detail"
      id="integration-connection-detail"
      aria-live="polite"
      aria-labelledby="integration-connection-detail-title"
    >
      {connection ? (
        <>
          <p className="registry-kicker">Vínculo selecionado</p>
          <h3 id="integration-connection-detail-title">
            {connection.source.code} → {connection.target.code}
          </h3>
          <p>{connection.explanation}</p>
          <ul className="didactic-record-links">
            <li>
              <Link to={`/ecd/registros/${connection.source.code}`}>
                <code>{connection.source.code}</code> · {connection.source.label}
              </Link>
            </li>
            <li>
              <Link to={`/ecf/registros/${connection.target.code}`}>
                <code>{connection.target.code}</code> · {connection.target.label}
              </Link>
            </li>
          </ul>
        </>
      ) : (
        <p id="integration-connection-detail-title">
          Escolha um dos cartões para explorar a relação e abrir os registros
          envolvidos.
        </p>
      )}
    </section>
  );
}

function IntegrationRecordMap({
  selectedConnectionId,
  onSelect,
}: {
  selectedConnectionId: ConnectionId | null;
  onSelect: (id: ConnectionId | null) => void;
}) {
  const selectedConnection = recordConnections.find(
    (connection) => connection.id === selectedConnectionId,
  );
  return (
    <section
      className="integration-record-map"
      aria-labelledby="integration-record-map-title"
    >
      <div className="integration-record-map-heading">
        <div>
          <p className="registry-kicker">Relações descritas no Manual</p>
          <h2 id="integration-record-map-title">
            Registros ligados pela recuperação
          </h2>
          <p>
            Selecione um registro para destacar somente o vínculo documentado.
            A recuperação depende do período e do cenário.
          </p>
        </div>
        {selectedConnection && (
          <button
            className="integration-map-reset"
            type="button"
            onClick={() => onSelect(null)}
          >
            Ver todas as relações
          </button>
        )}
      </div>
      <div
        className="integration-record-grid"
        role="group"
        aria-label="Relações documentadas entre registros ECD e ECF"
      >
        {recordConnections.map((connection) => (
          <IntegrationConnectionRow
            connection={connection}
            key={connection.id}
            selected={connection.id === selectedConnectionId}
            muted={
              selectedConnectionId !== null &&
              connection.id !== selectedConnectionId
            }
            onSelect={(id) =>
              onSelect(selectedConnectionId === id ? null : id)
            }
          />
        ))}
      </div>
      <IntegrationConnectionDetail connection={selectedConnection} />
    </section>
  );
}

export function IntegrationFlowPage() {
  const [selectedStep, setSelectedStep] = useState(0);
  const [selectedConnectionId, setSelectedConnectionId] =
    useState<ConnectionId | null>(null);

  return (
    <div className="ecd-page registry-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Mapa de integração · ECD + ECF</p>
        <h1>Da escrituração contábil à apuração fiscal</h1>
        <p>
          Um roteiro de consulta para entender onde a ECD participa do
          preenchimento da ECF.
        </p>
      </header>

      <section className="registry-notice" aria-label="Escopo do fluxo">
        <strong>Fluxo conceitual, não checklist universal</strong>
        <p>
          A recuperação depende do período, da escrituração disponível, do
          leiaute e das condições previstas nos Manuais. Este mapa orienta a
          navegação; não determina obrigatoriedade nem substitui o PVA.
        </p>
      </section>

      <IntegrationProcess
        selectedStep={selectedStep}
        onSelect={setSelectedStep}
      />
      <IntegrationRecordMap
        selectedConnectionId={selectedConnectionId}
        onSelect={setSelectedConnectionId}
      />

      <section className="ecd-section" aria-labelledby="integration-next-steps">
        <h2 id="integration-next-steps">Próximas consultas</h2>
        <ul className="registry-related-links">
          <li>
            <Link to="/ecd/blocos">
              Abrir mapa de blocos e registros da ECD
            </Link>
          </li>
          <li>
            <Link to="/ecf/blocos/C">Consultar o Bloco C da ECF</Link>
          </li>
          <li>
            <Link to="/ecf/blocos/M">Consultar e-Lalur e e-Lacs (Bloco M)</Link>
          </li>
          <li>
            <Link to="/ecd/erros">Pesquisar validações da ECD</Link>
          </li>
          <li>
            <Link to="/ecf/erros">Pesquisar validações da ECF</Link>
          </li>
        </ul>
      </section>

      <section
        className="ecd-section"
        aria-labelledby="integration-official-sources"
      >
        <h2 id="integration-official-sources">Fontes oficiais</h2>
        <ul className="official-source-list">
          <li>
            <ExternalLink href={catalog.ecd.manualUrl}>
              Manual oficial da ECD · leiaute {catalog.ecd.layout}
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={catalog.ecf.manualUrl}>
              Manual oficial da ECF · leiaute {catalog.ecf.layout}
            </ExternalLink>
          </li>
        </ul>
      </section>
    </div>
  );
}
