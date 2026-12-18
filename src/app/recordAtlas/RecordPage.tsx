import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import type { FilingModule } from "../../data/recordBlockNames";
import {
  useRecordGuidance,
  type ManualRecordGuidance,
} from "../../data/loadRecordGuidance";
import { GuidanceStateMessage } from "./RecordList";
import { NoIndex } from "../NoIndex";
import {
  RecordHeader,
  RecordPager,
  RecordRelatedContent,
  RecordRelationshipMap,
  RecordSummary,
} from "./RecordPageParts";
import {
  ErrorsContent,
  ExampleContent,
  FieldsContent,
  LegalBasisContent,
  RelationshipsContent,
  ValidationRulesContent,
  WhenToUseContent,
} from "./RecordSections";
import {
  findRecordsByCodes,
  getBlockRecords,
  getRecordGuidance,
  getRecords,
  getResponsibleText,
  getSmartNextSteps,
  sectionAnchorId,
  type RecordEntry,
} from "./recordAtlasData";

type DetailSection = { title: string; content: ReactNode };

function buildSections(
  moduleId: FilingModule,
  record: RecordEntry,
  guidance: ManualRecordGuidance,
  relatedRecords: RecordEntry[],
): DetailSection[] {
  return [
    { title: "Finalidade e contexto", content: <p>{guidance.purpose}</p> },
    {
      title: "Quando utilizar e obrigatoriedade",
      content: <WhenToUseContent guidance={guidance} />,
    },
    {
      title: "Responsabilidade pelo preenchimento",
      content: <p>{getResponsibleText(guidance.purpose)}</p>,
    },
    {
      title: "Campos principais e obrigatoriedade",
      content: <FieldsContent guidance={guidance} />,
    },
    {
      title: "Regras de validação e pontos de conferência",
      content: <ValidationRulesContent guidance={guidance} />,
    },
    {
      title: "Relacionamentos, dependências e impactos",
      content: (
        <RelationshipsContent
          moduleId={moduleId}
          relatedRecords={relatedRecords}
        />
      ),
    },
    {
      title: "Exemplo prático documentado",
      content: <ExampleContent guidance={guidance} />,
    },
    {
      title: "Erros e observações relevantes",
      content: <ErrorsContent guidance={guidance} />,
    },
    {
      title: "Base legal e referências oficiais",
      content: <LegalBasisContent moduleId={moduleId} record={record} />,
    },
  ];
}

function RecordDetails({
  record,
  sections,
}: {
  record: RecordEntry;
  sections: DetailSection[];
}) {
  const [openTitles, setOpenTitles] = useState<Set<string>>(new Set());

  useEffect(() => {
    setOpenTitles(new Set());
  }, [record.code]);

  // Ao imprimir, expande todas as seções para que o papel traga o conteúdo completo.
  useEffect(() => {
    const expandAll = () =>
      setOpenTitles(new Set(sections.map((section) => section.title)));
    window.addEventListener("beforeprint", expandAll);
    return () => window.removeEventListener("beforeprint", expandAll);
  }, [sections]);

  function setSectionOpen(title: string, isOpen: boolean) {
    setOpenTitles((current) => {
      if (current.has(title) === isOpen) return current;
      const next = new Set(current);
      if (isOpen) next.add(title);
      else next.delete(title);
      return next;
    });
  }

  const allOpen = sections.every((section) => openTitles.has(section.title));

  return (
    <section
      className="registry-details"
      aria-label={`Detalhes do Registro ${record.code}`}
    >
      <nav className="registry-section-index" aria-label="Índice da página">
        <p className="registry-section-index-title">Nesta página</p>
        {sections.map((section) => (
          <a
            key={section.title}
            href={`#${sectionAnchorId(section.title)}`}
            onClick={() => setSectionOpen(section.title, true)}
          >
            {section.title}
          </a>
        ))}
      </nav>
      <div className="registry-details-body">
        <div className="registry-details-toolbar">
          <button
            type="button"
            onClick={() =>
              setOpenTitles(
                allOpen
                  ? new Set()
                  : new Set(sections.map((section) => section.title)),
              )
            }
          >
            {allOpen ? "Recolher todas as seções" : "Expandir todas as seções"}
          </button>
        </div>
        {sections.map((section) => (
          <details
            key={section.title}
            id={sectionAnchorId(section.title)}
            open={openTitles.has(section.title)}
            onToggle={(event) =>
              setSectionOpen(section.title, event.currentTarget.open)
            }
          >
            <summary>
              <h2>{section.title}</h2>
            </summary>
            <div className="registry-detail-body">{section.content}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function RecordPage({ moduleId }: { moduleId: FilingModule }) {
  const { code: routeCode } = useParams();
  const [relationshipsExpanded, setRelationshipsExpanded] = useState(false);
  const code = routeCode?.toUpperCase() ?? "";
  const record = getRecords(moduleId).find((item) => item.code === code);
  const guidanceState = useRecordGuidance(moduleId, record?.block ?? "");

  if (!record) {
    return (
      <div className="ecd-page registry-page">
        <NoIndex />
        <h1>Registro não encontrado no manual indexado</h1>
        <Link className="ecd-text-link" to={`/${moduleId}/registros`}>
          Voltar à pesquisa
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

  const guidance = getRecordGuidance(
    guidanceState.guidance.records,
    moduleId,
    record.code,
  );
  const blockRecords = getBlockRecords(moduleId, record.block);
  const recordIndex = blockRecords.findIndex(
    (item) => item.code === record.code,
  );
  const relatedRecords = findRecordsByCodes(
    moduleId,
    guidance.relatedRecordCodes,
  );
  const neighboringRecords = {
    previous: blockRecords[recordIndex - 1] as RecordEntry | undefined,
    next: blockRecords[recordIndex + 1] as RecordEntry | undefined,
  };
  const smartNextSteps = getSmartNextSteps(moduleId, record, relatedRecords);
  const sections = buildSections(moduleId, record, guidance, relatedRecords);

  return (
    <div className="ecd-page registry-page">
      <RecordHeader moduleId={moduleId} record={record} />
      <RecordSummary guidance={guidance} relatedRecords={relatedRecords} />
      <RecordDetails record={record} sections={sections} />
      <RecordRelationshipMap
        moduleId={moduleId}
        record={record}
        relatedRecords={relatedRecords}
        expanded={relationshipsExpanded}
        onToggle={() => setRelationshipsExpanded((expanded) => !expanded)}
      />
      <RecordRelatedContent
        moduleId={moduleId}
        record={record}
        relatedRecords={relatedRecords}
        smartNextSteps={smartNextSteps}
      />
      <RecordPager
        moduleId={moduleId}
        previous={neighboringRecords.previous}
        next={neighboringRecords.next}
      />
    </div>
  );
}
