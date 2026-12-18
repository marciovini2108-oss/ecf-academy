import { getContentStatusLabel } from "../data/contentReview";

export function ReviewStatusBadge({ status }: { status: string }) {
  const statusClass =
    status === "in_review"
      ? "ecd-status-review"
      : status === "draft" || status === "superseded"
        ? "ecd-status-pending"
        : "";

  return (
    <span className={`ecd-status${statusClass ? ` ${statusClass}` : ""}`}>
      {getContentStatusLabel(status)}
    </span>
  );
}
