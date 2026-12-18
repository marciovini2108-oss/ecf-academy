import type { FilingModule } from "./recordBlockNames";

export const migratedBlockSummaries: Partial<
  Record<FilingModule, Record<string, string>>
> = {
  ecf: {
    "0": "Identifica a empresa, o período do arquivo e a forma de tributação. Esses parâmetros influenciam quais outros blocos aparecem.",
    C: "Reúne contas e saldos recuperados da ECD, preenchidos pelo programa.",
    E: "Reúne saldos finais da ECF anterior e dados calculados a partir da ECD, preenchidos pelo programa.",
    J: "Relaciona contas da empresa ao plano de contas referencial.",
    K: "Apresenta saldos das contas nos períodos de apuração, com vínculo ao plano referencial.",
    L: "Apresenta balanço e resultado no formato da Receita e apura o lucro líquido para o lucro real.",
    M: "Parte do lucro contábil, apresenta adições e exclusões e controla saldos para períodos seguintes.",
    N: "Apura IRPJ e CSLL no lucro real por trimestre ou por estimativas mensais com ajuste anual.",
    P: "Apura IRPJ e CSLL no lucro presumido e apresenta informações contábeis quando aplicáveis.",
    Q: "Apresenta entradas e saídas de caixa, com o saldo após cada movimentação.",
    T: "Apura IRPJ e CSLL nos períodos de lucro arbitrado.",
    U: "Apresenta informações de entidades imunes e isentas e apuração tributável quando aplicável.",
    V: "Reúne informações da Declaração sobre a Utilização dos Recursos em Moeda Estrangeira Decorrentes do Recebimento de Exportações (DEREX).",
    W: "Reúne informações da Declaração País-a-País (Country-by-Country Report).",
    X: "Reúne informações econômicas, incluindo incentivos fiscais, operações com o exterior e participações.",
    Y: "Reúne informações gerais, como sócios, dirigentes, retenções na fonte e dados para multa por atraso.",
    "9": "Encerra o arquivo e informa a quantidade de registros de cada tipo.",
  },
  ecd: {
    "0": "Identifica e abre o arquivo da Escrituração Contábil Digital.",
    C: "Reúne informações recuperadas da escrituração anterior.",
    I: "Reúne os lançamentos contábeis da escrituração.",
    J: "Reúne as demonstrações contábeis.",
    K: "Reúne informações de conglomerados econômicos.",
    "9": "Controla e encerra o arquivo da escrituração.",
  },
};
