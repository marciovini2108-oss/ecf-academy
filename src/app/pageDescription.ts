import { incentiveTopics } from "../data/incentiveTopics";
import recordCatalog from "../data/recordCatalog.json";
import { recordBlockNames } from "../data/recordBlockNames";
import {
  DEFAULT_DESCRIPTION,
  GUIDE_DESCRIPTION,
  truncateDescription,
} from "../data/seo";

export function getPageDescription(pathname: string) {
  if (pathname.startsWith("/guias/")) return GUIDE_DESCRIPTION;

  const recordMatch = pathname.match(/^\/(ecf|ecd)\/registros\/([^/]+)$/);
  if (recordMatch) {
    const moduleId = recordMatch[1] as "ecf" | "ecd";
    const section = recordCatalog[moduleId];
    const record = section.records.find(
      (item) => item.code === recordMatch[2].toUpperCase(),
    );
    if (record) {
      return truncateDescription(
        `Registro ${record.code} da ${moduleId.toUpperCase()} (Bloco ${record.block}): finalidade, campos, regras de validação e relacionamentos conforme o Manual do Leiaute ${section.layout}.`,
      );
    }
  }

  const blockMatch = pathname.match(/^\/(ecf|ecd)\/blocos\/([^/]+)$/);
  if (blockMatch) {
    const moduleId = blockMatch[1] as "ecf" | "ecd";
    const block = decodeURIComponent(blockMatch[2]);
    const blockName = recordBlockNames[moduleId][block] as string | undefined;
    if (blockName) {
      const count = recordCatalog[moduleId].records.filter(
        (record) => record.block === block,
      ).length;
      return truncateDescription(
        `Bloco ${block} da ${moduleId.toUpperCase()} (${blockName}): ${count} registros com finalidade, campos e regras indexados do Manual.`,
      );
    }
  }

  const incentiveMatch = pathname.match(/^\/incentivos\/([^/]+)$/);
  if (incentiveMatch) {
    const topic = incentiveTopics.find((item) => item.id === incentiveMatch[1]);
    if (topic) return truncateDescription(topic.concept);
  }

  return DEFAULT_DESCRIPTION;
}
