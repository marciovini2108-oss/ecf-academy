import { incentiveTopics } from "../data/incentiveTopics";
import recordCatalog from "../data/recordCatalog.json";
import { recordBlockNames } from "../data/recordBlockNames";
import { ecfLevels } from "../data/learningLevels";
import { seoGuides } from "../data/seo";

export function getPageTitle(pathname: string) {
  const seoTopicMatch = pathname.match(/^\/guias\/([^/]+)$/);
  const guide = seoGuides.find((item) => item.id === seoTopicMatch?.[1]);
  if (guide) return guide.title;
  const recordMatch = pathname.match(/^\/(ecf|ecd)\/registros\/([^/]+)$/);
  if (recordMatch) {
    const [, moduleId, code] = recordMatch;
    const record = recordCatalog[moduleId as "ecf" | "ecd"].records.find(
      (item) => item.code === code.toUpperCase(),
    );
    return record
      ? `Registro ${record.code} · ${record.name}`
      : `Registro ${code.toUpperCase()}`;
  }

  const blockMatch = pathname.match(/^\/(ecf|ecd)\/blocos\/([^/]+)$/);
  if (blockMatch) {
    const [, moduleId, block] = blockMatch;
    const label = moduleId.toUpperCase();
    const blockName =
      recordBlockNames[moduleId as "ecf" | "ecd"][decodeURIComponent(block)];
    return blockName
      ? `Bloco ${decodeURIComponent(block)} · ${blockName} (${label})`
      : `Blocos e registros da ${label}`;
  }

  const incentiveMatch = pathname.match(/^\/incentivos\/([^/]+)$/);
  if (incentiveMatch) {
    const topic = incentiveTopics.find((item) => item.id === incentiveMatch[1]);
    if (topic) return topic.title;
  }

  const pageTitles: Record<string, string> = {
    "/": "Início",
    "/favoritos": "Favoritos",
    "/ecf": "Começar pela ECF",
    "/ecf/explorador": "Explorador Interativo ECF",
    "/ecf/blocos": "Mapa de blocos e registros da ECF",
    "/ecf/casos": "Casos práticos da ECF",
    "/ecf/erros": "Centro de validações da ECF",
    "/ecf/biblioteca": "Biblioteca da ECF",
    "/ecd": "Começar pela ECD",
    "/ecd/explorador": "Explorador Interativo ECD",
    "/ecd/blocos": "Mapa de blocos e registros da ECD",
    "/ecd/casos": "Exercícios da ECD",
    "/ecd/erros": "Centro de validações da ECD",
    "/ecd/biblioteca": "Biblioteca da ECD",
    "/glossario": "Glossário fiscal e contábil",
    "/simuladores": "Catálogo de simuladores",
    "/simulador": "Simulador de IRPJ e CSLL",
    "/simulador-registro": "Simulador didático de preenchimento",
    "/exercicios/blocos": "Quiz por bloco",
    "/integracao-ecd-ecf": "Fluxo de integração ECD e ECF",
    "/linha-do-tempo": "Linha do tempo ECD → ECF",
    "/central-de-erros": "Central de Erros ECF e ECD",
    "/incentivos": "Incentivos fiscais",
    "/temas-fiscais": "Temas fiscais críticos",
    "/jornadas": "Jornadas de aprendizagem",
    "/fontes": "Fontes oficiais",
    "/progresso": "Progresso das trilhas",
    "/tabelas": "Tabelas e códigos oficiais",
    "/plano-contas": "Plano de contas e mapeamento referencial",
  };

  const levelMatch = pathname.match(/^\/(ecf|ecd)\/trilha(?:\/([^/]+))?$/);
  if (levelMatch) {
    const levelName = ecfLevels.find((item) => item.id === levelMatch[2])?.name;
    return `Trilha ${levelMatch[1].toUpperCase()}${levelName ? ` · ${levelName}` : ""}`;
  }
  return pageTitles[pathname] ?? "Conteúdo da ECF/ECD Academy";
}
