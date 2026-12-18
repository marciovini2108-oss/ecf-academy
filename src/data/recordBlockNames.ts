export type FilingModule = "ecf" | "ecd";

export const recordBlockNames: Record<FilingModule, Record<string, string>> = {
  ecf: {
    "0": "Abertura, identificação e referências",
    C: "Informações recuperadas da ECD",
    E: "Informações recuperadas da ECF anterior",
    J: "Plano de contas e mapeamento",
    K: "Saldos contábeis e referenciais",
    L: "Lucro líquido — lucro real",
    M: "e-Lalur e e-Lacs",
    N: "Cálculo do IRPJ e da CSLL — lucro real",
    P: "Lucro presumido",
    Q: "Livro Caixa",
    S: "Tributação específica do futebol",
    T: "Lucro arbitrado",
    U: "Imunes e isentas",
    V: "Declaração DEREX",
    W: "Declaração País-a-País",
    X: "Informações econômicas",
    Y: "Informações gerais",
    "9": "Controle e encerramento do arquivo",
  },
  ecd: {
    "0": "Abertura, identificação e referências",
    C: "Informações recuperadas da escrituração anterior",
    I: "Lançamentos contábeis",
    J: "Demonstrações contábeis",
    K: "Conglomerados econômicos",
    "9": "Controle e encerramento do arquivo",
  },
};
