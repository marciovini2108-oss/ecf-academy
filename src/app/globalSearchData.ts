import { incentiveTopics } from "../data/incentiveTopics";
import catalog from "../data/recordCatalog.json";
import { recordBlockNames } from "../data/recordBlockNames";
import { glossaryRelations, glossaryTerms } from "../data/glossary";

export type SearchEntry = {
  title: string;
  description: string;
  category: string;
  href: string;
  terms?: string;
  priorityTerms?: string[];
  external?: boolean;
  sourceHref?: string;
  sourceLabel?: string;
};

export const pageEntries: SearchEntry[] = [
  {
    title: "ECF/ECD Academy",
    description:
      "Central de conhecimento, consulta técnica e capacitação profissional",
    category: "Início",
    href: "/",
  },
  {
    title: "Trilha de aprendizagem da ECF",
    description: "Percursos por tema e objetivo de aprendizagem",
    category: "Aprendizagem",
    href: "/ecf/trilha",
    terms: "estudo aprender estrutura registros preenchimento validações consistência relações aplicação",
  },
  {
    title: "Trilha de aprendizagem da ECD",
    description: "Percursos por tema e objetivo de aprendizagem",
    category: "Aprendizagem",
    href: "/ecd/trilha",
    terms: "estudo aprender estrutura registros preenchimento validações consistência relações aplicação",
  },
  {
    title: "Mapa de blocos e registros da ECF",
    description: "Índice e consulta do leiaute",
    category: "Consulta técnica",
    href: "/ecf/blocos",
    terms: "pesquisa catálogo",
  },
  {
    title: "Mapa de blocos e registros da ECD",
    description: "Índice e consulta do leiaute",
    category: "Consulta técnica",
    href: "/ecd/blocos",
    terms: "pesquisa catálogo",
  },
  {
    title: "Casos práticos da ECF",
    description:
      "Situações de aplicação e análise, incluindo ajustes no e-Lalur",
    category: "Caso prático",
    href: "/ecf/casos",
    terms: "IRPJ lucro real presumido Lalur e-Lalur Parte A incentivo fiscal",
  },
  {
    title: "Exercícios da ECD",
    description: "Questões com referência ao Manual",
    category: "Caso prático",
    href: "/ecd/casos",
    terms: "exercício prática escrituração lançamentos demonstrações",
  },
  {
    title: "Quiz por bloco",
    description: "Prática de navegação nos leiautes oficiais da ECF e da ECD",
    category: "Prática",
    href: "/exercicios/blocos",
    terms: "registros blocos exercício aprendizagem",
  },
  {
    title: "Fluxo de integração ECD → ECF",
    description: "Mapa conceitual de recuperação de dados e próximos passos",
    category: "Consulta técnica",
    href: "/integracao-ecd-ecf",
    terms: "ECD ECF recuperação integração Bloco C I050 I200 C050 C051",
  },
  {
    title: "Simulador didático de preenchimento",
    description:
      "Exercício de presença de campos obrigatórios indicados no Manual",
    category: "Simulador",
    href: "/simulador-registro",
    terms: "validação registro campo leiaute PVA ECF ECD",
  },
  {
    title: "Centro de erros da ECF",
    description: "Pesquisa de regras de validação do Manual",
    category: "Consulta técnica",
    href: "/ecf/erros",
    terms: "crítica mensagem solução validação",
  },
  {
    title: "Centro de erros da ECD",
    description: "Pesquisa de regras de validação do Manual",
    category: "Consulta técnica",
    href: "/ecd/erros",
    terms: "crítica mensagem solução validação",
  },
  {
    title: "Biblioteca da ECF",
    description: "Materiais e fontes de referência",
    category: "Biblioteca",
    href: "/ecf/biblioteca",
    terms: "manual legislação documento",
  },
  {
    title: "Biblioteca da ECD",
    description: "Materiais e fontes de referência",
    category: "Biblioteca",
    href: "/ecd/biblioteca",
    terms: "manual legislação documento",
  },
  {
    title: "Incentivos fiscais",
    description: "Temas federais, regionais, estaduais e municipais",
    category: "Consulta tributária",
    href: "/incentivos",
    terms: "benefício fiscal IRPJ ECF ECD incentivos",
  },
  {
    title: "Fontes oficiais",
    description: "Portais e documentos oficiais de ECF e ECD",
    category: "Fontes",
    href: "/fontes",
    terms: "manual legislação Receita Federal SPED Planalto",
  },
  {
    title: "Catálogo de simuladores",
    description: "Ferramentas disponíveis e seus escopos",
    category: "Simulador",
    href: "/simuladores",
    terms: "ferramentas cálculos IRPJ CSLL Lalur e-Lalur e-Lacs",
  },
  {
    title: "Simulador de IRPJ e CSLL",
    description: "Cálculo didático com memória para cenários simplificados",
    category: "Simulador",
    href: "/simulador",
    terms:
      "cálculo lucro real presumido ECF apuração Lalur e-Lalur e-Lacs IRPJ CSLL 2024 2025 2026",
  },
  {
    title: "Glossário fiscal e contábil",
    description: "Definições rápidas e conteúdos relacionados",
    category: "Consulta técnica",
    href: "/glossario",
    terms: "termos conceitos siglas",
  },
  {
    title: "Temas fiscais críticos",
    description: "Prazos, estimativas, saldo negativo, cruzamentos e mapeamento",
    category: "Tema crítico",
    href: "/temas-fiscais",
    terms: "retificação multa parâmetros 0010 0020 estimativa suspensão conciliação",
  },
  {
    title: "Jornadas de aprendizagem",
    description: "Percursos organizados por temas e objetivos de aprendizagem",
    category: "Aprendizagem",
    href: "/jornadas",
    terms: "trilha tema estudo curso",
  },
  {
    title: "Central de Erros ECF e ECD",
    description: "Pesquisa conjunta de validações e orientações dos Manuais",
    category: "Consulta técnica",
    href: "/central-de-erros",
    terms: "erro crítica PVA mensagem validação regra",
  },
  {
    title: "Linha do tempo ECD → ECF",
    description: "Roteiro conceitual da escrituração contábil à fiscal",
    category: "Consulta técnica",
    href: "/linha-do-tempo",
    terms: "etapas sequência entrega recuperação",
  },
  {
    title: "Explorador Interativo ECF",
    description: "Mapa visual dos blocos e registros da ECF",
    category: "Aprendizagem",
    href: "/ecf/explorador",
    terms: "blocos registros mapa visual interativo",
  },
  {
    title: "Explorador Interativo ECD",
    description: "Mapa visual dos blocos e registros da ECD",
    category: "Aprendizagem",
    href: "/ecd/explorador",
    terms: "blocos registros mapa visual interativo",
  },
  {
    title: "Tabelas e códigos oficiais",
    description: "Tabelas dinâmicas e códigos publicados pelo SPED",
    category: "Fontes",
    href: "/tabelas",
    terms: "tabela dinâmica código plano referencial",
  },
  {
    title: "Plano de contas e mapeamento referencial",
    description: "Como a ECD informa o plano e a ECF trata o referencial",
    category: "Consulta técnica",
    href: "/plano-contas",
    terms: "I050 I051 J050 C050 C051 contas contábeis referencial",
  },
];

const sourceEntries: SearchEntry[] = [
  {
    title: "Manuais e documentos técnicos da ECF",
    description: "Portal SPED · fonte oficial",
    category: "Fonte oficial",
    href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecf/manuais-e-documentos-tecnicos",
    terms: "manual leiaute registro ADE",
    external: true,
  },
  {
    title: "Manuais e documentos técnicos da ECD",
    description: "Portal SPED · fonte oficial",
    category: "Fonte oficial",
    href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecd/manuais-e-documentos-tecnicos",
    terms: "manual leiaute registro ADE",
    external: true,
  },
  {
    title: "Normas da Receita Federal",
    description: "Sistema de Normas da Receita Federal",
    category: "Fonte oficial",
    href: "https://normas.receita.fazenda.gov.br/",
    terms: "legislação instrução normativa ato declaratório",
    external: true,
  },
  {
    title: "Legislação federal",
    description: "Portal da Legislação · Planalto",
    category: "Fonte oficial",
    href: "https://www.planalto.gov.br/legislacao/",
    terms: "lei decreto norma",
    external: true,
  },
  {
    title: "Lei nº 9.249/1995 · IRPJ e lucro presumido",
    description: "Planalto · alíquotas e regras gerais de apuração do IRPJ",
    category: "Base legal",
    href: "https://www.planalto.gov.br/ccivil_03/leis/l9249.htm",
    terms:
      "IRPJ imposto renda pessoa jurídica lucro presumido lucro real adicional base legal",
    external: true,
  },
  {
    title: "Lei nº 7.689/1988 · CSLL",
    description: "Planalto · contribuição social sobre o lucro líquido",
    category: "Base legal",
    href: "https://www.planalto.gov.br/ccivil_03/leis/l7689.htm",
    terms: "IRPJ CSLL lucro líquido apuração base legal",
    external: true,
  },
  {
    title: "IN RFB nº 1.700/2017 · IRPJ e CSLL",
    description: "Receita Federal · normas gerais de apuração e tributação",
    category: "Base legal",
    href: "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/81268",
    terms: "IRPJ CSLL lucro presumido lucro real adições exclusões base legal",
    external: true,
  },
];

const moduleIds = ["ecf", "ecd"] as const;

const recordEntries: SearchEntry[] = moduleIds.flatMap((moduleId) => {
  const moduleCatalog = catalog[moduleId];
  const blocks = new Set(moduleCatalog.records.map((record) => record.block));
  const blockEntries: SearchEntry[] = Array.from(blocks).map((block) => ({
    title: `Bloco ${block} · ${recordBlockNames[moduleId][block] ?? "Bloco"}`,
    description: `${moduleId.toUpperCase()} · Leiaute ${moduleCatalog.layout} · ${moduleCatalog.scope} · ${moduleCatalog.records.filter((record) => record.block === block).length} registros indexados`,
    category: `Bloco ${moduleId.toUpperCase()}`,
    href: `/${moduleId}/blocos/${encodeURIComponent(block)}`,
    sourceHref: moduleCatalog.manualUrl,
    sourceLabel: `Fonte oficial SPED · Leiaute ${moduleCatalog.layout}`,
    terms:
      moduleId === "ecf" && block === "M"
        ? "e-Lalur e-Lacs Parte A Parte B"
        : moduleId === "ecf" && block === "N"
          ? "IRPJ apuração imposto de renda"
          : "",
  }));
  const records = moduleCatalog.records.map((record) => ({
    title: `Registro ${record.code} · ${record.name}`,
    description: `${moduleId.toUpperCase()} · Leiaute ${moduleCatalog.layout} · ${moduleCatalog.scope} · Bloco ${record.block} · Manual, p. ${record.manualPage ?? "a localizar"}`,
    category: `Registro ${moduleId.toUpperCase()}`,
    href: `/${moduleId}/registros/${encodeURIComponent(record.code)}`,
    sourceHref: moduleCatalog.manualUrl,
    sourceLabel: `Fonte oficial SPED · Leiaute ${moduleCatalog.layout}`,
    terms: [
      recordBlockNames[moduleId][record.block] ?? "",
      moduleId === "ecf" && ["M300", "M305", "M310"].includes(record.code)
        ? "e-Lalur Lalur"
        : "",
      moduleId === "ecf" && record.block === "N"
        ? "IRPJ apuração imposto de renda"
        : "",
    ].join(" "),
    priorityTerms:
      moduleId === "ecf" && ["M300", "M305"].includes(record.code)
        ? ["lalur", "e-lalur"]
        : undefined,
  }));

  return [...blockEntries, ...records];
});

const incentiveEntries: SearchEntry[] = incentiveTopics.map((topic) => ({
  title: topic.title,
  description: `${topic.group} · ${topic.concept}`,
  category: "Incentivo fiscal",
  href: `/incentivos/${topic.id}`,
  terms: [
    topic.objective,
    topic.legalBasis,
    topic.benefit,
    topic.taxImpact,
    topic.ecfImpact,
    topic.ecdImpact,
    ...topic.records.map((record) => record.label),
    ...topic.questions.flatMap(({ question, answer }) => [question, answer]),
  ].join(" "),
}));

const faqEntries: SearchEntry[] = incentiveTopics.flatMap((topic) =>
  topic.questions.map(({ question, answer }) => ({
    title: question,
    description: answer,
    category: "Pergunta frequente",
    href: `/incentivos/${topic.id}`,
    terms: [
      topic.title,
      topic.legalBasis,
      topic.ecfImpact,
      topic.ecdImpact,
      ...topic.records.map((record) => record.label),
    ].join(" "),
  })),
);

const glossaryEntries: SearchEntry[] = glossaryTerms.map((term) => ({
  title: term.term,
  description: term.simple,
  category: "Glossário",
  href: `/glossario#${term.id}`,
  terms: `${term.technical} ${term.example} ${glossaryRelations[term.id]?.ecf ?? term.ecfRelation ?? ""} ${glossaryRelations[term.id]?.ecd ?? term.ecdRelation ?? ""}`,
}));

const strategicEntries: SearchEntry[] = [
  {
    title: "Como corrigir erro M300 na ECF",
    description:
      "Guia de investigação da crítica, registros envolvidos e próximos passos",
    category: "Guia prático",
    href: "/guias/como-corrigir-erro-m300",
    terms: "erro M300 ECF Lalur Parte A M305 M310 PVA",
  },
  {
    title: "Como recuperar a ECD na ECF",
    description: "Recuperação contábil, plano de contas e registros do Bloco C",
    category: "Guia prático",
    href: "/guias/como-recuperar-aecd-naecf",
    terms: "recuperar ECD ECF I050 C050 C051 mapeamento",
  },
  {
    title: "Saldo negativo de IRPJ",
    description: "Conceito, formação, compensação e reflexos na apuração",
    category: "Tema crítico",
    href: "/guias/saldo-negativo-irpj",
    terms: "saldo negativo IRPJ PER DCOMP DCTF DCTFWeb crédito",
  },
  {
    title: "Como preencher o registro I050",
    description: "Plano de contas da ECD e reflexos no mapeamento referencial",
    category: "Guia prático",
    href: "/guias/como-preencher-i050",
    terms: "I050 plano contas ECD plano referencial I051 J100 recuperacao",
  },
  {
    title: "Prazo de entrega da ECF",
    description: "Prazo geral, situações especiais e referência oficial",
    category: "Guia prático",
    href: "/guias/prazo-entrega-ecf",
    terms: "prazo entrega ECF multa retificacao ultimo dia util julho",
  },
  {
    title: "Saldo negativo de IRPJ e CSLL",
    description: "Conceito, formação, controle e utilização em PER/DCOMP",
    category: "Tema crítico",
    href: "/temas-fiscais#saldo-negativo",
    terms: "saldo negativo IRPJ CSLL PER DCOMP DCTF DCTFWeb crédito tributário",
  },
  {
    title: "PER/DCOMP",
    description:
      "Compensação de débitos e créditos tributários após conciliação",
    category: "Tema crítico",
    href: "/guias/saldo-negativo-irpj",
    terms:
      "saldo negativo IRPJ CSLL compensação crédito tributário restituição",
  },
  {
    title: "Cruzamentos ECD × ECF × DCTF × DCTFWeb",
    description: "O que deve bater, divergências, riscos e pontos de auditoria",
    category: "Tema crítico",
    href: "/temas-fiscais#cruzamentos",
    terms: "cruzamento conciliação divergência IRPJ DCTF DCTFWeb ECD ECF",
  },
  {
    title: "Mapeamento referencial",
    description:
      "Plano de contas, vínculo de contas e reflexos na recuperação da ECF",
    category: "Tema crítico",
    href: "/temas-fiscais#mapeamento-referencial",
    terms: "mapeamento plano contas referencial I050 J050 ECD ECF",
  },
];

export const allEntries = [
  ...pageEntries,
  ...sourceEntries,
  ...recordEntries,
  ...strategicEntries,
  ...incentiveEntries,
  ...faqEntries,
  ...glossaryEntries,
];
