import { Link, useSearchParams } from "react-router-dom";
import { migratedBlockSummaries } from "../data/blockSummaries";
import ecdCatalog from "../data/recordCatalog.json";
import { recordBlockNames, type FilingModule } from "../data/recordBlockNames";
import { ExternalLink } from "./ExternalLink";

const moduleLabels: Record<FilingModule, string> = { ecf: "ECF", ecd: "ECD" };

function ExplorerRecordSection({
  moduleId,
  selectedBlock,
  records,
}: {
  moduleId: FilingModule;
  selectedBlock: string;
  records: { code: string; name: string }[];
}) {
  return (
    <div className="explorer-record-section">
      <div className="explorer-record-heading">
        <h3>Registros principais</h3>
        <Link
          className="ecd-text-link"
          to={`/${moduleId}/blocos/${selectedBlock}`}
        >
          Abrir o bloco completo
        </Link>
      </div>
      {records.length > 0 ? (
        <ul className="didactic-record-links">
          {records.slice(0, 10).map((record) => (
            <li key={record.code}>
              <Link to={`/${moduleId}/registros/${record.code}`}>
                <code>{record.code}</code> · {record.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="registry-source-note">
          Não há registros deste bloco no leiaute carregado.
        </p>
      )}
      {records.length > 10 && (
        <p className="registry-source-note">
          Exibidos 10 de {records.length} registros. Abra o bloco para consultar
          a lista completa.
        </p>
      )}
    </div>
  );
}

function ExplorerProgressiveGuide({
  moduleId,
  selectedBlock,
}: {
  moduleId: FilingModule;
  selectedBlock: string;
}) {
  return (
    <div className="explorer-progressive-guide">
      <details>
        <summary>1. Entenda a finalidade</summary>
        <p>
          Consulte o objetivo do bloco e a origem das informações antes de
          abrir registros individuais. A posição no leiaute não define a
          obrigatoriedade por si só.
        </p>
      </details>
      <details>
        <summary>2. Prepare o preenchimento</summary>
        <p>
          Organize os dados exigidos pelo cenário, confirme campos e tabelas
          aplicáveis ao período e use o registro selecionado como referência.
          Dados reais não devem ser inseridos nesta demonstração.
        </p>
      </details>
      <details>
        <summary>3. Confira relações e exemplos</summary>
        <p>
          Abra os registros do bloco {selectedBlock} para verificar finalidade,
          campos, ocorrências, exemplos e dependências. Para a {moduleLabels[moduleId]},
          valide cada vínculo no Manual correspondente ao período.
        </p>
      </details>
    </div>
  );
}

function ExplorerBlockMap({
  moduleId,
  blocks,
  blockNames,
  records,
  selectedBlock,
  onSelect,
}: {
  moduleId: FilingModule;
  blocks: string[];
  blockNames: Record<string, string>;
  records: { block: string }[];
  selectedBlock: string;
  onSelect: (block: string) => void;
}) {
  return (
    <section
      className="ecd-section"
      aria-labelledby={`${moduleId}-explorer-blocks-title`}
    >
      <h2 id={`${moduleId}-explorer-blocks-title`}>Mapa visual dos blocos</h2>
      <nav className="explorer-module-switch" aria-label="Mapa da obrigação">
        <Link
          to="/ecd/explorador"
          aria-current={moduleId === "ecd" ? "page" : undefined}
        >
          ECD
        </Link>
        <Link
          to="/ecf/explorador"
          aria-current={moduleId === "ecf" ? "page" : undefined}
        >
          ECF
        </Link>
      </nav>
      <p className="registry-source-note">
        Selecione um bloco para ver sua finalidade e os registros indexados no
        Manual consultado.
      </p>
      <div
        className="interactive-block-grid"
        role="group"
        aria-label={`Blocos da ${moduleLabels[moduleId]}`}
      >
        {blocks.map((block) => {
          const count = records.filter((record) => record.block === block).length;
          const summary =
            migratedBlockSummaries[moduleId]?.[block] ??
            `O Bloco ${block} reúne os registros listados no leiaute da ${moduleLabels[moduleId]}.`;
          const isSelected = selectedBlock === block;
          return (
            <button
              type="button"
              className={`interactive-block-card${isSelected ? " is-selected" : ""}`}
              key={block}
              aria-pressed={isSelected}
              aria-controls={`explorer-detail-${moduleId}`}
              onClick={() => onSelect(block)}
            >
              <strong>Bloco {block}</strong>
              <span>{blockNames[block]}</span>
              <small>
                {count}{" "}
                {count === 1 ? "registro indexado" : "registros indexados"}
              </small>
              <span className="interactive-block-summary">{summary}</span>
              <span className="interactive-block-indicator" aria-hidden="true">
                {isSelected ? "Selecionado" : "Ver detalhes"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function InteractiveExplorer({ moduleId }: { moduleId: FilingModule }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const catalog = ecdCatalog[moduleId];
  const blockNames = recordBlockNames[moduleId];
  const blocks = Object.keys(blockNames).filter((code) =>
    catalog.records.some((record) => record.block === code),
  );
  const requestedBlock = searchParams.get("bloco");
  const selectedBlock =
    requestedBlock && blocks.includes(requestedBlock)
      ? requestedBlock
      : blocks[0];
  const records = catalog.records.filter(
    (record) => record.block === selectedBlock,
  );
  const summary =
    migratedBlockSummaries[moduleId]?.[selectedBlock] ??
    `O Bloco ${selectedBlock} reúne os registros listados no leiaute da ${moduleLabels[moduleId]}.`;
  const blockSearch = `/central-de-erros?module=${moduleId}&q=${encodeURIComponent(selectedBlock)}`;

  return (
    <div className="ecd-page learning-hub-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Jornada interativa · {moduleLabels[moduleId]}</p>
        <h1>Explorador Interativo {moduleLabels[moduleId]}</h1>
        <p>
          Explore os blocos do leiaute, abra seus registros e siga para
          validações, casos e fontes oficiais. A ocorrência e o preenchimento
          dependem do período e do cenário da pessoa jurídica.
        </p>
        <div className="ecd-statuses">
          <span className="ecd-status">
            Leiaute {catalog.layout} · {catalog.scope}
          </span>
          <ExternalLink
            className="ecd-status ecd-status-source"
            href={catalog.manualUrl}
          >
            Manual oficial
          </ExternalLink>
        </div>
      </header>

      <ExplorerBlockMap
        moduleId={moduleId}
        blocks={blocks}
        blockNames={blockNames}
        records={catalog.records}
        selectedBlock={selectedBlock}
        onSelect={(block) => setSearchParams({ bloco: block })}
      />

      <section
        className="explorer-detail"
        id={`explorer-detail-${moduleId}`}
        aria-live="polite"
        aria-labelledby="explorer-detail-title"
      >
        <p className="eyebrow">Bloco selecionado · {moduleLabels[moduleId]}</p>
        <h2 id="explorer-detail-title">
          Bloco {selectedBlock} · {blockNames[selectedBlock]}
        </h2>
        <ExplorerProgressiveGuide
          moduleId={moduleId}
          selectedBlock={selectedBlock}
        />
        <div className="explorer-facts">
          <article>
            <h3>Finalidade</h3>
            <p>{summary}</p>
          </article>
          <article>
            <h3>Obrigatoriedade e validação</h3>
            <p>
              A composição do arquivo e a ocorrência dos registros variam
              conforme o leiaute, o período e a situação. Confirme as regras nos
              registros e no Manual aplicável; a posição no arquivo não
              determina, sozinha, a obrigatoriedade.
            </p>
          </article>
        </div>
        <ExplorerRecordSection
          moduleId={moduleId}
          selectedBlock={selectedBlock}
          records={records}
        />
        <div className="explorer-next-grid">
          <Link to={blockSearch}>
            Pesquisar críticas e validações deste bloco
          </Link>
          <Link to={`/${moduleId}/casos`}>Praticar com casos e exercícios</Link>
          <Link to="/glossario">Consultar termos do glossário</Link>
          {moduleId === "ecf" &&
            ["M", "N", "P", "T"].includes(selectedBlock) && (
              <Link to="/simuladores">Explorar simuladores tributários</Link>
            )}
          <Link to="/linha-do-tempo">Ver o ciclo ECD → ECF</Link>
        </div>
      </section>

          {moduleId === "ecf" ? <EcfConceptFlow /> : null}
    </div>
  );
}

function EcfConceptFlow() {
  const steps = [
    {
      title: "ECD",
      description:
        "Escrituração contábil de origem, quando disponível e aplicável.",
      to: "/integracao-ecd-ecf",
    },
    {
      title: "Bloco C",
      description: "Informações recuperadas da ECD no arquivo da ECF.",
      to: "/ecf/blocos/C",
    },
    {
      title: "Bloco K",
      description: "Saldos contábeis e referenciais por período.",
      to: "/ecf/blocos/K",
    },
    {
      title: "Bloco L",
      description: "Demonstrações e informações do lucro real.",
      to: "/ecf/blocos/L",
    },
    {
      title: "Bloco M",
      description: "Ajustes e controles do e-Lalur e e-Lacs.",
      to: "/ecf/blocos/M",
    },
    {
      title: "Bloco N",
      description: "Apuração do IRPJ e da CSLL no lucro real.",
      to: "/ecf/blocos/N",
    },
  ];

  return (
    <section className="ecd-section" aria-labelledby="ecf-concept-flow-title">
      <h2 id="ecf-concept-flow-title">Fluxo conceitual: da ECD à apuração</h2>
      <p className="registry-source-note">
        Este mapa ajuda a navegar entre temas; não representa uma sequência
        obrigatória para todas as empresas. Regime, período, recuperação e
        leiaute podem alterar o fluxo aplicável.
      </p>
      <ol className="explorer-flow">
        {steps.map((step, index) => (
          <li key={step.title}>
            <span className="explorer-flow-index" aria-hidden="true">
              {index + 1}
            </span>
            <div>
              <h3>
                <Link to={step.to}>{step.title}</Link>
              </h3>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link className="ecd-text-link" to="/simuladores">
        Abrir simuladores de IRPJ e CSLL
      </Link>
    </section>
  );
}

export { GuidedLearning } from "./GuidedLearning";
