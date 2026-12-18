import recordCatalog from "./recordCatalog.json";
import { incentiveTopics } from "./incentiveTopics";
import { SITE_URL, indexableStaticPaths, seoGuides } from "./seo";

// O Bloco S está fora da navegação, das trilhas e das métricas (ver .github/copilot-instructions.md).
const excludedBlocks: Record<"ecf" | "ecd", string[]> = {
  ecf: ["S"],
  ecd: [],
};

export function getSitemapPaths(): string[] {
  const paths: string[] = [...indexableStaticPaths];

  for (const moduleId of ["ecf", "ecd"] as const) {
    const blocks = new Set<string>();
    for (const record of recordCatalog[moduleId].records) {
      if (excludedBlocks[moduleId].includes(record.block)) continue;
      blocks.add(record.block);
      paths.push(`/${moduleId}/registros/${encodeURIComponent(record.code)}`);
    }
    for (const block of blocks) {
      paths.push(`/${moduleId}/blocos/${encodeURIComponent(block)}`);
    }
  }

  for (const topic of incentiveTopics) paths.push(`/incentivos/${topic.id}`);
  for (const guide of seoGuides) paths.push(`/guias/${guide.id}`);

  return Array.from(new Set(paths));
}

export function buildSitemapXml(): string {
  const urls = getSitemapPaths()
    .map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
