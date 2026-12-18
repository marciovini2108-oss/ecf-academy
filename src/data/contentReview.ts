export type ReviewSource = {
  title: string;
  url: string;
  reference: string;
  sourceVersion: string;
  checkedAt: string | null;
};

export type ContentScope = {
  layout: string;
  calendarYear: string;
  specialSituationsYear: string | null;
};

export type ContentReview = {
  status: string;
  scope: ContentScope;
  author: string | null;
  reviewer: string | null;
  reviewedAt: string | null;
  sources: ReviewSource[];
};

const reviewStatusLabels: Record<string, string> = {
  draft: "Rascunho",
  in_review: "Pendente de validação técnica",
  approved: "Aprovado para o escopo registrado",
  superseded: "Versão substituída",
};

function isIsoDate(value: string | null): value is string {
  if (value === null || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(timestamp) &&
    new Date(timestamp).toISOString().slice(0, 10) === value
  );
}

export function validateContentReview(review: ContentReview): ContentReview {
  if (
    !Object.prototype.hasOwnProperty.call(reviewStatusLabels, review.status)
  ) {
    throw new Error(`Estado de revisao desconhecido: ${review.status}`);
  }

  if (review.status === "approved") {
    const hasScope =
      review.scope.layout.trim().length > 0 &&
      /^\d{4}$/.test(review.scope.calendarYear) &&
      (review.scope.specialSituationsYear === null ||
        /^\d{4}$/.test(review.scope.specialSituationsYear));
    const hasIndependentReviewer = Boolean(
      review.author?.trim() &&
      review.reviewer?.trim() &&
      review.author.trim().toLowerCase() !==
        review.reviewer.trim().toLowerCase(),
    );
    const hasReviewedSources =
      review.sources.length > 0 &&
      review.sources.every((source) => {
        const hasReference = Boolean(
          source.title.trim() &&
          source.reference.trim() &&
          source.sourceVersion.trim(),
        );
        let isHttpUrl = false;

        try {
          const parsedUrl = new URL(source.url);
          isHttpUrl =
            parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
        } catch {
          isHttpUrl = false;
        }

        return hasReference && isHttpUrl && isIsoDate(source.checkedAt);
      });

    if (
      !hasScope ||
      !hasIndependentReviewer ||
      !isIsoDate(review.reviewedAt) ||
      !hasReviewedSources
    ) {
      throw new Error(
        "Conteudo aprovado exige escopo, autor, revisor distinto, data ISO e fontes verificadas.",
      );
    }
  }

  return review;
}

export function getReviewStatusLabel(review: ContentReview): string {
  validateContentReview(review);
  return getContentStatusLabel(review.status);
}

export function getContentStatusLabel(status: string): string {
  if (!Object.prototype.hasOwnProperty.call(reviewStatusLabels, status)) {
    throw new Error(`Estado de revisao desconhecido: ${status}`);
  }

  return reviewStatusLabels[status];
}
