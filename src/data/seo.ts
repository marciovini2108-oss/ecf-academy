export const SITE_URL = "https://ecf-academy-2.vercel.app";
export const SITE_NAME = "ECF/ECD Academy";
export const HOME_DOCUMENT_TITLE = `${SITE_NAME} · Aprenda e consulte ECF, ECD e SPED`;
export const DEFAULT_DESCRIPTION =
  "ECF/ECD Academy: consulta técnica, aprendizagem, registros, casos práticos, erros e simuladores de ECF, ECD e SPED.";
export const GUIDE_DESCRIPTION =
  "Guia técnico da ECF/ECD Academy com resposta rápida, registros envolvidos, procedimentos e fontes oficiais.";

export const seoGuides = [
  { id: "como-corrigir-erro-m300", title: "Como corrigir erro M300 na ECF" },
  { id: "como-recuperar-aecd-naecf", title: "Como recuperar a ECD na ECF" },
  { id: "saldo-negativo-irpj", title: "Saldo negativo de IRPJ" },
  { id: "como-preencher-i050", title: "Como preencher o registro I050" },
  { id: "prazo-entrega-ecf", title: "Prazo de entrega da ECF" },
] as const;

// Páginas de conteúdo indexáveis; telas pessoais (favoritos, progresso) ficam de fora.
export const indexableStaticPaths = [
  "/",
  "/ecf",
  "/ecd",
  "/ecf/blocos",
  "/ecd/blocos",
  "/ecf/explorador",
  "/ecd/explorador",
  "/ecf/casos",
  "/ecd/casos",
  "/central-de-erros",
  "/glossario",
  "/incentivos",
  "/temas-fiscais",
  "/jornadas",
  "/integracao-ecd-ecf",
  "/linha-do-tempo",
  "/simuladores",
  "/simulador",
  "/fontes",
  "/tabelas",
  "/plano-contas",
] as const;

export function truncateDescription(text: string, max = 158) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}
