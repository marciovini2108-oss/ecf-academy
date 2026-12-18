import { Link } from "react-router-dom";
import { recordBlockNames } from "../../data/recordBlockNames";
import type { FilingModule } from "../../data/recordBlockNames";
import type { ManualRecordGuidance } from "../../data/loadRecordGuidance";
import { SourceSeal } from "../SourceSeal";
import {
  blockPath,
  getCatalog,
  moduleLabels,
  recordPath,
  reviewStatuses,
  type NextStep,
  type RecordEntry,
} from "./recordAtlasData";

type RecordContext = { moduleId: FilingModule; record: RecordEntry };

export function RecordHeader({ moduleId, record }: RecordContext) {
  const currentCatalog = getCatalog(moduleId);
  return (
    <>
      <nav className="registry-breadcrumbs" aria-label="Caminho da página">
        <Link to={`/${moduleId}`}>{moduleLabels[moduleId]}</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/${moduleId}/blocos`}>Blocos e registros</Link>
        <span aria-hidden="true">/</span>
        <Link to={blockPath(moduleId, record.block)}>Bloco {record.block}</Link>
        <span aria-hidden="true">/</span>
        <span>Registro {record.code}</span>
      </nav>
      <header className="ecd-page-header record-header">
        <h1>Registro {record.code}</h1>
        <p>{record.name}</p>
        <SourceSeal
          status={reviewStatuses[moduleId]}
          scope={`Leiaute ${currentCatalog.layout} · ${currentCatalog.scope}`}
          manualPage={record.manualPage}
          sourceHref={currentCatalog.manualUrl}
          sourceLabel={`${currentCatalog.legalAct} · fonte oficial`}
        />
      </header>
    </>
  );
}

export function RecordSummary({
  guidance,
  relatedRecords,
}: {
  guidance: ManualRecordGuidance;
  relatedRecords: RecordEntry[];
}) {
  return (
    <>
      <section
        className="registry-record-summary"
        aria-label="Resumo rápido do registro"
      >
        <article>
          <span>Finalidade</span>
          <p>{guidance.purpose}</p>
        </article>
        <article>
          <span>Ocorrência no leiaute</span>
          <p>
            {guidance.occurrence ??
              "Verifique a ocorrência no leiaute e as condições do período."}
          </p>
          <small>
            Cardinalidade da estrutura; não indica, por si só, obrigatoriedade.
          </small>
        </article>
        <article>
          <span>Registros vinculados</span>
          <p>
            {relatedRecords.length > 0
              ? `Relacionamento documentado com ${relatedRecords.map((item) => item.code).join(", ")}.`
              : "Não foi localizada uma referência direta na seção consultada."}
          </p>
        </article>
      </section>

      <section className="registry-notice">
        <strong>Escopo da referência</strong>
        <p>
          Dados transcritos do Manual oficial indicado. Confirme tabelas
          dinâmicas, regras do PVA, legislação e aplicabilidade para o período
          da escrituração.
        </p>
      </section>
      <section className="content-methodology-note" aria-label="Metodologia usada neste registro">
        <strong>Metodologia deste tópico</strong>
        <p>
          Identificamos o registro no Manual, extraímos a finalidade e as
          referências disponíveis, organizamos campos e vínculos e indicamos
          cada limite de revisão. Não substituímos a validação profissional.
        </p>
      </section>
    </>
  );
}

function RelationshipImpact({ moduleId }: { moduleId: FilingModule }) {
  return (
    <div
      className="registry-map-impact"
      role="region"
      aria-label="Impacto das relações"
    >
      <p>
        Ao alterar este registro, confira os vínculos citados e reavalie
        campos, ocorrências e consistências antes da validação no PVA.
      </p>
      <Link to={`/${moduleId}/erros`}>
        Conferir validações do {moduleLabels[moduleId]}
      </Link>
    </div>
  );
}

function RelationshipDependents({
  moduleId,
  relatedRecords,
  expanded,
  onToggle,
}: {
  moduleId: FilingModule;
  relatedRecords: RecordEntry[];
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <li className="registry-map-node registry-map-dependent">
      <span>Dependências e registros vinculados citados no Manual</span>
      {relatedRecords.length > 0 ? (
        <ul>
          {relatedRecords.map((relatedRecord) => (
            <li key={relatedRecord.code}>
              <Link to={recordPath(moduleId, relatedRecord.code)}>
                {relatedRecord.code} · {relatedRecord.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>Não há outra referência direta identificada na seção consultada.</p>
      )}
      {relatedRecords.length > 0 && (
        <button
          type="button"
          className="registry-map-toggle"
          aria-expanded={expanded}
          onClick={onToggle}
        >
          {expanded
            ? "Ocultar impacto do vínculo"
            : "Expandir impacto do vínculo"}
        </button>
      )}
      {expanded && relatedRecords.length > 0 && (
        <RelationshipImpact moduleId={moduleId} />
      )}
    </li>
  );
}

export function RecordRelationshipMap({
  moduleId,
  record,
  relatedRecords,
  expanded,
  onToggle,
}: RecordContext & {
  relatedRecords: RecordEntry[];
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <section
      className="ecd-section registry-record-relationships"
      aria-labelledby="registry-record-map-title"
    >
      <h2 id="registry-record-map-title">
        Mapa de contexto e relações documentadas
      </h2>
      <p className="registry-source-note">
        Este fluxo organiza a consulta. As setas não afirmam dependência
        funcional; confirme a regra no Manual e no cenário aplicável.
      </p>
      <ol
        className="registry-relationship-flow"
        aria-label="Contexto, registro em consulta e referências documentadas"
      >
        <li className="registry-map-node registry-map-feeder">
          <span>Contexto e alimentador potencial</span>
          <Link to={blockPath(moduleId, record.block)}>
            Bloco {record.block} · {recordBlockNames[moduleId][record.block]}
          </Link>
        </li>
        <li className="registry-map-node registry-map-current">
          <span>Registro em consulta</span>
          <strong>
            {record.code} · {record.name}
          </strong>
          <p>
            Preencha ou valide este registro após conferir a finalidade, os
            campos-chave e as ocorrências aplicáveis.
          </p>
        </li>
        <RelationshipDependents
          moduleId={moduleId}
          relatedRecords={relatedRecords}
          expanded={expanded}
          onToggle={onToggle}
        />
      </ol>
    </section>
  );
}

function LinkGroup({
  title,
  links,
}: {
  title: string;
  links: { to: string; label: string }[];
}) {
  if (links.length === 0) return null;
  return (
    <div className="related-group">
      <h3>{title}</h3>
      <ul className="registry-related-links">
        {links.map((link) => (
          <li key={link.to + link.label}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Três grupos curtos e sem repetição substituem a lista única de ~19 links.
export function RecordRelatedContent({
  moduleId,
  record,
  relatedRecords,
  smartNextSteps,
}: RecordContext & {
  relatedRecords: RecordEntry[];
  smartNextSteps: NextStep[];
}) {
  const label = moduleLabels[moduleId];
  const studyLinks = [
    ...smartNextSteps.map((step) => ({ to: step.to, label: step.label })),
    { to: "/exercicios/blocos", label: "Praticar no quiz por bloco" },
    { to: `/${moduleId}/trilha`, label: `Revisar a trilha de aprendizagem da ${label}` },
    { to: `/${moduleId}/casos`, label: `${label} · casos práticos e exercícios` },
  ];
  const seenStudy = new Set<string>(
    relatedRecords.map((related) => recordPath(moduleId, related.code)),
  );
  const dedupedStudy = studyLinks
    .filter((link) => {
      if (seenStudy.has(link.to)) return false;
      seenStudy.add(link.to);
      return true;
    })
    .slice(0, 4);

  const validateLinks = [
    {
      to: `/central-de-erros?module=${moduleId}&q=${record.code}`,
      label: `Pesquisar validações do registro ${record.code}`,
    },
    { to: `/${moduleId}/erros`, label: `${label} · centro de erros` },
    ...(moduleId === "ecf" && ["M", "N", "P", "T"].includes(record.block)
      ? [{ to: "/simuladores", label: "Simuladores relacionados" }]
      : []),
  ];

  const relatedLinks = [
    {
      to: blockPath(moduleId, record.block),
      label: `Bloco ${record.block} · ${recordBlockNames[moduleId][record.block]}`,
    },
    ...relatedRecords.map((relatedRecord) => ({
      to: recordPath(moduleId, relatedRecord.code),
      label: `Registro ${relatedRecord.code} · ${relatedRecord.name}`,
    })),
    { to: `/${moduleId}/explorador`, label: `Explorador Interativo ${label}` },
    { to: "/glossario", label: "Termos relacionados no glossário" },
  ];

  return (
    <section
      className="ecd-section"
      aria-labelledby="registry-record-related-title"
    >
      <h2 id="registry-record-related-title">Conteúdos relacionados</h2>
      <div className="related-groups">
        <LinkGroup title="Relacionados" links={relatedLinks} />
        <LinkGroup title="Estudar" links={dedupedStudy} />
        <LinkGroup title="Validar" links={validateLinks} />
      </div>
    </section>
  );
}

export function RecordPager({
  moduleId,
  previous,
  next,
}: {
  moduleId: FilingModule;
  previous: RecordEntry | undefined;
  next: RecordEntry | undefined;
}) {
  if (!previous && !next) return null;
  return (
    <nav className="record-pager" aria-label="Registros do mesmo bloco">
      {previous ? (
        <Link
          className="record-pager-previous"
          to={recordPath(moduleId, previous.code)}
          rel="prev"
        >
          <small>Registro anterior</small>
          <strong>
            {previous.code} · {previous.name}
          </strong>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          className="record-pager-next"
          to={recordPath(moduleId, next.code)}
          rel="next"
        >
          <small>Próximo registro</small>
          <strong>
            {next.code} · {next.name}
          </strong>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
