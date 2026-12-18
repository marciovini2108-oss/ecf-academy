export type TopicSource = { label: string; href: string };

export const sources = {
  ecfManual: {
    label: "Receita Federal · Manual e documentos técnicos da ECF",
    href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecf/manuais-e-documentos-tecnicos",
  },
  ecdManual: {
    label: "Receita Federal · Manual e documentos técnicos da ECD",
    href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecd/manuais-e-documentos-tecnicos",
  },
  ecfRule: {
    label: "Receita Federal · IN RFB nº 2.004/2021 (ECF)",
    href: "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/114966",
  },
  ecdRule: {
    label: "Receita Federal · IN RFB nº 2.003/2021 (ECD)",
    href: "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/114965",
  },
  incomeTaxRule: {
    label: "Receita Federal · IN RFB nº 1.700/2017",
    href: "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/81268",
  },
  estimateLaw: {
    label: "Planalto · Lei nº 9.430/1996",
    href: "https://www.planalto.gov.br/ccivil_03/leis/l9430.htm",
  },
  dctf: {
    label: "Receita Federal · Declarações e demonstrativos (DCTF/DCTFWeb)",
    href: "https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos",
  },
  compensation: {
    label:
      "Receita Federal · Restituição, ressarcimento, reembolso e compensação",
    href: "https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/restituicao-ressarcimento-reembolso-e-compensacao",
  },
  exploitationLaw: {
    label: "Planalto · Lei nº 9.532/1997",
    href: "https://www.planalto.gov.br/ccivil_03/leis/l9532.htm",
  },
  exploitationDecree: {
    label: "Planalto · Decreto nº 4.213/2002",
    href: "https://www.planalto.gov.br/ccivil_03/decreto/2002/d4213.htm",
  },
} satisfies Record<string, TopicSource>;
