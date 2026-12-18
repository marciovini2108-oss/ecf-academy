export type EcdLevelId =
  | "iniciante"
  | "intermediario"
  | "avancado"
  | "especialista";
export type EcdProgress = Partial<Record<EcdLevelId, string[]>>;

export type EcfLevelId =
  | "iniciante"
  | "intermediario"
  | "avancado"
  | "especialista";
export type EcfProgress = Partial<Record<EcfLevelId, string[]>>;

type LearningLevel<Id extends string> = {
  id: Id;
  name: string;
  focus: string;
  stageIds: string[];
};

export const ecdLevels: LearningLevel<EcdLevelId>[] = [
  {
    id: "iniciante",
    name: "Fundamentos e estrutura",
    focus: "Conceitos contábeis, finalidade e organização da ECD",
    stageIds: ["intro", "accounting"],
  },
  {
    id: "intermediario",
    name: "Registros e preenchimento",
    focus: "Blocos, registros e plano de contas da ECD",
    stageIds: ["structure", "chart"],
  },
  {
    id: "avancado",
    name: "Validações e consistência",
    focus: "Geração, validação, assinatura, transmissão e leitura de críticas",
    stageIds: ["generation", "pva", "errors"],
  },
  {
    id: "especialista",
    name: "Relações e aplicação prática",
    focus: "Exercícios documentados e integração entre ECD e ECF",
    stageIds: ["cases", "integration"],
  },
];

export const ecfLevels: LearningLevel<EcfLevelId>[] = [
  {
    id: "iniciante",
    name: "Fundamentos e estrutura",
    focus: "Finalidade, escopo e relação da ECF com a ECD",
    stageIds: ["intro", "obligation"],
  },
  {
    id: "intermediario",
    name: "Registros e preenchimento",
    focus: "Blocos, registros e mapeamentos contábeis da ECF",
    stageIds: ["integration", "structure", "mapping"],
  },
  {
    id: "avancado",
    name: "Validações e consistência",
    focus: "Apuração, validação e entrega conforme o período aplicável",
    stageIds: ["calculation", "validation", "errors"],
  },
  {
    id: "especialista",
    name: "Relações e aplicação prática",
    focus: "Aplicação dos conceitos em cenários didáticos de ECF",
    stageIds: ["cases"],
  },
];
