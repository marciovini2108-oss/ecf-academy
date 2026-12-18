import type { IconName } from "./icons";

export type ModuleId = "ecf" | "ecd";

export type NavItem = {
  to: string;
  label: string;
  icon: IconName;
  end?: boolean;
};

export type NavGroup = { id: string; label: string; items: NavItem[] };

export const homeItem: NavItem = {
  to: "/",
  label: "Início",
  icon: "home",
  end: true,
};

// Quatro pilares (Aprender · Consultar · Resolver · Referência); o módulo ativo
// define os destinos específicos de ECF ou ECD.
export function buildNavigationGroups(moduleId: ModuleId): NavGroup[] {
  return [
    {
      id: "aprender",
      label: "Aprender",
      items: [
        {
          to: `/${moduleId}/trilha`,
          label: "Trilha de aprendizagem",
          icon: "route",
        },
        { to: "/jornadas", label: "Jornadas por tema", icon: "users" },
        { to: "/exercicios/blocos", label: "Quiz por bloco", icon: "target" },
        {
          to: `/${moduleId}/casos`,
          label: "Casos práticos",
          icon: "briefcase",
        },
        { to: "/progresso", label: "Meu progresso", icon: "chart" },
      ],
    },
    {
      id: "consultar",
      label: "Consultar",
      items: [
        {
          to: `/${moduleId}/blocos`,
          label: "Blocos e registros",
          icon: "layers",
        },
        {
          to: `/${moduleId}/explorador`,
          label: "Explorador interativo",
          icon: "compass",
        },
        { to: "/integracao-ecd-ecf", label: "Fluxo ECD → ECF", icon: "flow" },
        {
          to: "/linha-do-tempo",
          label: "Linha do tempo ECD → ECF",
          icon: "clock",
        },
        { to: "/incentivos", label: "Incentivos fiscais", icon: "award" },
        {
          to: "/temas-fiscais",
          label: "Temas fiscais críticos",
          icon: "scale",
        },
        { to: "/glossario", label: "Glossário", icon: "book" },
      ],
    },
    {
      id: "resolver",
      label: "Resolver",
      items: [
        { to: "/central-de-erros", label: "Central de erros", icon: "alert" },
        { to: "/simuladores", label: "Simuladores", icon: "calculator" },
      ],
    },
    {
      id: "referencia",
      label: "Referência",
      items: [
        {
          to: `/${moduleId}/biblioteca`,
          label: "Biblioteca",
          icon: "library",
        },
        { to: "/tabelas", label: "Tabelas oficiais", icon: "table" },
        { to: "/fontes", label: "Fontes oficiais", icon: "source" },
        { to: "/favoritos", label: "Favoritos", icon: "star" },
      ],
    },
  ];
}

export function moduleFromPath(pathname: string): ModuleId | null {
  if (pathname === "/ecd" || pathname.startsWith("/ecd/")) return "ecd";
  if (
    pathname === "/ecf" ||
    pathname.startsWith("/ecf/") ||
    pathname.startsWith("/blocos") ||
    pathname.startsWith("/visao-geral")
  )
    return "ecf";
  return null;
}

// Mantém o usuário na mesma área ao trocar de módulo; registros e blocos
// específicos não existem no outro módulo, então voltam ao índice de blocos.
export function pathForModule(pathname: string, moduleId: ModuleId) {
  const current = moduleFromPath(pathname);
  if (!current || current === moduleId) return pathname;
  if (/^\/(ecf|ecd)\/(registros|blocos)\/[^/]+$/.test(pathname))
    return `/${moduleId}/blocos`;
  return pathname.replace(/^\/(ecf|ecd)/, `/${moduleId}`);
}
