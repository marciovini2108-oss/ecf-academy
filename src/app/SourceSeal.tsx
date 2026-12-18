import { ExternalLink } from "./ExternalLink";
import { ReviewStatusBadge } from "./ReviewStatusBadge";

// Selo único de fonte e revisão: o estado editorial se destaca; escopo e fonte
// ficam como metadados discretos na mesma linha.
export function SourceSeal({
  status,
  scope,
  manualPage,
  sourceHref,
  sourceLabel,
}: {
  status: string;
  scope: string;
  manualPage?: number | string | null;
  sourceHref: string;
  sourceLabel: string;
}) {
  return (
    <div className="source-seal" aria-label="Estado do conteúdo">
      <ReviewStatusBadge status={status} />
      <span className="source-seal-meta">{scope}</span>
      {manualPage !== undefined && (
        <span className="source-seal-meta">
          Manual · p. {manualPage ?? "não indicada"}
        </span>
      )}
      <ExternalLink className="source-seal-link" href={sourceHref}>
        {sourceLabel}
      </ExternalLink>
    </div>
  );
}
