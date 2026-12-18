import { Link, useParams } from "react-router-dom";
import { recordBlockNames } from "../../data/recordBlockNames";
import { migratedBlockSummaries } from "../../data/blockSummaries";
import type { FilingModule } from "../../data/recordBlockNames";
import {
  useRecordGuidance,
  type ManualRecordGuidance,
} from "../../data/loadRecordGuidance";
import { ExternalLink } from "../ExternalLink";
import { ReviewStatusBadge } from "../ReviewStatusBadge";
import { GuidanceStateMessage, RecordList } from "./RecordList";
import {
  blockOrder,
  blockPath,
  findRecordsByCodes,
  getBlockRecords,
  getCatalog,
  getRecordGuidance,
  moduleLabels,
  reviewStatuses,
  type RecordEntry,
} from "./recordAtlasData";

function BlockHeader({
  moduleId,
  block,
}: {
  moduleId: FilingModule;
  block: string;
}) {
  const currentCatalog = getCatalog(moduleId);
  return (
    <>
      <nav className="registry-breadcrumbs" aria-label="Caminho da página">
        <Link to={`/${moduleId}`}>{moduleLabels[moduleId]}</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/${moduleId}/blocos`}>Blocos e registros</Link>
        <span aria-hidden="true">/</span>
        <span>Bloco {block}</span>
      </nav>
      <header className="ecd-page-header">
        <h1>
          Bloco {block} · {recordBlockNames[moduleId][block]}
        </h1>
        <p>
          Manual oficial · Leiaute {currentCatalog.layout} ·{" "}
          {currentCatalog.scope}
        </p>
        <div className="ecd-statuses">
          <ReviewStatusBadge status={reviewStatuses[moduleId]} />
          <span className="ecd-status">ADE {currentCatalog.legalAct}</span>
          <ExternalLink
            className="ecd-status ecd-status-source"
            href={currentCatalog.manualUrl}
          >
            Abrir manual oficial
          </ExternalLink>
        </div>
      </header>

      <section className="registry-notice">
        <strong>Leitura do fluxo</strong>
        <p>
          A posição indica a sequência do bloco no manual; não afirma, por si
          só, que todos os registros são obrigatórios nem que um registro
          habilita outro.
        </p>
      </section>
    </>
  );
}

function BlockOverview({
  moduleId,
  block,
  records,
  moduleGuidance,
}: {
  moduleId: FilingModule;
  block: string;
  records: RecordEntry[];
  moduleGuidance: Record<string, ManualRecordGuidance>;
}) {
  const summary = migratedBlockSummaries[moduleId]?.[block];
  return (
    <section
      className="ecd-section"
      aria-labelledby="registry-block-overview-title"
    >
      <h2 id="registry-block-overview-title">Visão geral e objetivo</h2>
      <p>
        {summary ??
          `O Bloco ${block} agrupa os registros listados abaixo, conforme a estrutura do Manual da ${moduleLabels[moduleId]}.`}
      </p>
      {records.length > 0 && (
        <details className="ecf-lesson-details">
          <summary>Exemplo didático deste bloco</summary>
          <div>
            <p>
              Em uma situação fictícia, os dados do período seriam reunidos no
              Bloco {block} e relacionados ao Registro {records[0].code}. Primeiro,
              confirme a finalidade e os campos do registro; depois, verifique
              os vínculos e regras aplicáveis ao leiaute do período.
            </p>
            <p>
              <strong>Finalidade do Registro {records[0].code}:</strong>{" "}
              {getRecordGuidance(moduleGuidance, moduleId, records[0].code).purpose}
            </p>
          </div>
        </details>
      )}
      <p className="registry-source-note">
        A finalidade detalhada, a ocorrência e os campos de cada registro estão
        disponíveis na respectiva página, com indicação de fonte e página do
        Manual.
      </p>
    </section>
  );
}

function BlockFlow({
  moduleId,
  block,
  order,
  blockIndex,
}: {
  moduleId: FilingModule;
  block: string;
  order: string[];
  blockIndex: number;
}) {
  const previousBlock = order[blockIndex - 1];
  const flowBlocks = order.slice(Math.max(0, blockIndex - 1), blockIndex + 2);
  return (
    <section className="ecd-section" aria-labelledby="registry-block-flow-title">
      <h2 id="registry-block-flow-title">Ordem no arquivo</h2>
      <p className="registry-source-note">
        A sequência abaixo segue a ordem documental dos blocos; não representa,
        por si só, dependência funcional.
      </p>
      <ol className="registry-block-flow">
        {flowBlocks.map((flowBlock) => (
          <li
            key={flowBlock}
            className={flowBlock === block ? "is-current" : undefined}
          >
            {flowBlock === block ? (
              <span aria-current="step">
                Bloco atual · {flowBlock} ·{" "}
                {recordBlockNames[moduleId][flowBlock]}
              </span>
            ) : (
              <Link to={blockPath(moduleId, flowBlock)}>
                {flowBlock === previousBlock ? "Anterior" : "Próximo"} · Bloco{" "}
                {flowBlock} · {recordBlockNames[moduleId][flowBlock]}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

function BlockDependencies({
  moduleId,
  block,
  citedRecords,
  moduleGuidance,
}: {
  moduleId: FilingModule;
  block: string;
  citedRecords: RecordEntry[];
  moduleGuidance: Record<string, ManualRecordGuidance>;
}) {
  return (
    <section
      className="ecd-section"
      aria-labelledby="registry-block-dependencies-title"
    >
      <h2 id="registry-block-dependencies-title">Dependências e impactos</h2>
      <p>
        As referências abaixo aparecem expressamente nas seções dos registros do
        Manual. A sequência do arquivo, por si só, não cria dependência
        funcional.
      </p>
      {citedRecords.length > 0 ? (
        <RecordList
          moduleId={moduleId}
          records={citedRecords}
          guidance={moduleGuidance}
          tooltipScope="block-related"
        />
      ) : (
        <p className="registry-source-note">
          As seções consultadas dos registros deste bloco não citam outro
          registro pelo código.
        </p>
      )}
      {moduleId === "ecf" && block === "C" && (
        <p className="registry-cross-reference">
          Este bloco apresenta informações recuperadas da ECD no fluxo da ECF.{" "}
          <Link to="/ecd/blocos">Consultar o mapa da ECD</Link>
        </p>
      )}
    </section>
  );
}

function BlockRelatedContent({
  moduleId,
  block,
}: {
  moduleId: FilingModule;
  block: string;
}) {
  return (
    <section
      className="ecd-section"
      aria-labelledby="registry-block-related-title"
    >
      <h2 id="registry-block-related-title">Conteúdos relacionados</h2>
      <ul className="registry-related-links">
        <li>
          <Link to={`/${moduleId}/casos`}>
            {moduleLabels[moduleId]} · casos práticos e exercícios
          </Link>
        </li>
        <li>
          <Link to={`/${moduleId}/erros`}>
            {moduleLabels[moduleId]} · centro de erros
          </Link>
        </li>
        <li>
          <Link to="/glossario">Glossário fiscal e contábil</Link>
        </li>
        {moduleId === "ecf" && ["M", "N", "P", "T"].includes(block) && (
          <li>
            <Link to="/simuladores">Catálogo de simuladores tributários</Link>
          </li>
        )}
      </ul>
    </section>
  );
}

export function RecordsBlockPage({ moduleId }: { moduleId: FilingModule }) {
  const { blockCode } = useParams();
  const block = blockCode?.toUpperCase() ?? "";
  const guidanceState = useRecordGuidance(moduleId, block);
  const order = blockOrder[moduleId];
  const blockIndex = order.indexOf(block);
  const records = getBlockRecords(moduleId, block);

  if (blockIndex < 0) {
    return (
      <div className="ecd-page registry-page">
        <h1>Bloco não encontrado</h1>
        <Link className="ecd-text-link" to={`/${moduleId}/blocos`}>
          Voltar ao mapa de blocos
        </Link>
      </div>
    );
  }

  if (guidanceState.status !== "loaded") {
    return (
      <div className="ecd-page registry-page">
        <GuidanceStateMessage state={guidanceState} />
      </div>
    );
  }

  const moduleGuidance = guidanceState.guidance.records;
  const citedCodes = [
    ...new Set(
      records.flatMap(
        (record) =>
          getRecordGuidance(moduleGuidance, moduleId, record.code)
            .relatedRecordCodes,
      ),
    ),
  ];
  const citedRecords = findRecordsByCodes(moduleId, citedCodes);

  return (
    <div className="ecd-page registry-page">
      <BlockHeader moduleId={moduleId} block={block} />
      <BlockOverview
        moduleId={moduleId}
        block={block}
        records={records}
        moduleGuidance={moduleGuidance}
      />
      <BlockFlow
        moduleId={moduleId}
        block={block}
        order={order}
        blockIndex={blockIndex}
      />
      <section
        className="ecd-section"
        aria-labelledby="registry-block-records-title"
      >
        <h2 id="registry-block-records-title">Registros do Bloco {block}</h2>
        <RecordList
          moduleId={moduleId}
          records={records}
          guidance={moduleGuidance}
          tooltipScope="block-records"
        />
      </section>
      <BlockDependencies
        moduleId={moduleId}
        block={block}
        citedRecords={citedRecords}
        moduleGuidance={moduleGuidance}
      />
      <BlockRelatedContent moduleId={moduleId} block={block} />
    </div>
  );
}
