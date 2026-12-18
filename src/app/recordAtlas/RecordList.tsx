import { Link } from "react-router-dom";
import type { FilingModule } from "../../data/recordBlockNames";
import type {
  ManualRecordGuidance,
  useRecordGuidance,
} from "../../data/loadRecordGuidance";
import { moduleLabels, recordPath, type RecordEntry } from "./recordAtlasData";

export function GuidanceStateMessage({
  state,
}: {
  state: ReturnType<typeof useRecordGuidance>;
}) {
  if (state.status === "loading") {
    return (
      <p className="route-loading" role="status">
        Carregando trechos do Manual…
      </p>
    );
  }
  if (state.status === "error") {
    return (
      <p className="registry-notice" role="alert">
        Não foi possível carregar os dados deste leiaute. Tente recarregar a
        página.
      </p>
    );
  }
  return null;
}

export function RecordList({
  moduleId,
  records,
  guidance,
  tooltipScope = "records",
}: {
  moduleId: FilingModule;
  records: RecordEntry[];
  guidance?: Record<string, ManualRecordGuidance>;
  tooltipScope?: string;
}) {
  if (records.length === 0) {
    return (
      <p className="registry-empty">
        Nenhum registro consta no catálogo oficial deste bloco.
      </p>
    );
  }

  return (
    <ol className="registry-record-list">
      {records.map((record) => {
        const purpose = guidance?.[record.code]?.purpose;
        const tooltipId = `${moduleId}-${tooltipScope}-${record.code}-purpose`;
        const tooltip = purpose
          ? `${moduleLabels[moduleId]} · Bloco ${record.block} · ${purpose}`
          : undefined;
        return (
          <li key={record.code}>
            <Link
              className="registry-record-link"
              to={recordPath(moduleId, record.code)}
              aria-describedby={tooltip ? tooltipId : undefined}
            >
              <span className="registry-record-code">{record.code}</span>
              <span className="registry-record-name">{record.name}</span>
              <span className="registry-page-ref">
                Manual, p. {record.manualPage ?? "não indicada"}
              </span>
              {tooltip && (
                <span
                  className="registry-record-tooltip"
                  id={tooltipId}
                  role="tooltip"
                >
                  Finalidade: {purpose}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
