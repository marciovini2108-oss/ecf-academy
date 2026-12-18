export type GlossarySource = {
  label: string;
  href: string;
};

export type GlossaryLink = {
  label: string;
  to: string;
};

export type GlossaryTermId = string;

export type GlossaryTerm = {
  id: GlossaryTermId;
  term: string;
  category?: string;
  simple: string;
  technical: string;
  example: string;
  relation: string;
  ecfRelation?: string;
  ecdRelation?: string;
  links: GlossaryLink[];
  sources: GlossarySource[];
};

const ecfManual = {
  label: "Portal SPED · Manuais e documentos técnicos da ECF",
  href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecf/manuais-e-documentos-tecnicos",
};
const ecdManual = {
  label: "Portal SPED · Manuais e documentos técnicos da ECD",
  href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecd/manuais-e-documentos-tecnicos",
};
const ecfRules = {
  label: "Receita Federal · IN RFB nº 2.004/2021",
  href: "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/114966",
};
const irpjLaw = {
  label: "Planalto · Lei nº 9.249/1995",
  href: "https://www.planalto.gov.br/ccivil_03/leis/l9249.htm",
};
const csllLaw = {
  label: "Planalto · Lei nº 7.689/1988",
  href: "https://www.planalto.gov.br/ccivil_03/leis/l7689.htm",
};
const spedDecree = {
  label: "Planalto · Decreto nº 6.022/2007",
  href: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6022.htm",
};
const pisLaw = {
  label: "Planalto · Lei nº 10.637/2002",
  href: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm",
};
const cofinsLaw = {
  label: "Planalto · Lei nº 10.833/2003",
  href: "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm",
};
const incomeTaxRules = {
  label: "Receita Federal · IN RFB nº 1.700/2017",
  href: "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/81268",
};
const exploitationLaw = {
  label: "Planalto · Lei nº 9.532/1997",
  href: "https://www.planalto.gov.br/ccivil_03/leis/l9532.htm",
};
const exploitationDecree = {
  label: "Planalto · Decreto nº 4.213/2002",
  href: "https://www.planalto.gov.br/ccivil_03/decreto/2002/d4213.htm",
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: "ecf",
    term: "ECF",
    simple:
      "Escrituração digital que reúne informações fiscais e de apuração do IRPJ e da CSLL da pessoa jurídica.",
    technical:
      "A Escrituração Contábil Fiscal é uma obrigação do SPED definida pela legislação e organizada por leiautes, blocos e registros próprios.",
    example:
      "A pessoa jurídica prepara o arquivo do período, valida as informações e transmite a escrituração conforme as regras aplicáveis.",
    relation:
      "Pode recuperar dados contábeis da ECD e apresenta informações fiscais nos registros da ECF.",
    links: [
      { label: "Mapa de blocos e registros da ECF", to: "/ecf/blocos" },
      { label: "Trilha ECF", to: "/ecf/trilha" },
    ],
    sources: [ecfManual, ecfRules],
  },
  {
    id: "ecd",
    term: "ECD",
    simple: "Escrituração digital dos livros contábeis da pessoa jurídica.",
    technical:
      "A Escrituração Contábil Digital integra o SPED e possui leiaute próprio, com registros de identificação, plano de contas, lançamentos e demonstrações, conforme a situação.",
    example:
      "O arquivo pode reunir lançamentos e demonstrações do período e passar por validação no programa oficial.",
    relation:
      "A ECD pode fornecer informações contábeis que são recuperadas e utilizadas na ECF quando aplicável.",
    links: [
      { label: "Mapa de blocos e registros da ECD", to: "/ecd/blocos" },
      { label: "Trilha ECD", to: "/ecd/trilha" },
    ],
    sources: [ecdManual],
  },
  {
    id: "sped",
    term: "SPED",
    simple:
      "Sistema público que integra a recepção, validação, armazenamento e autenticação de livros e documentos digitais.",
    technical:
      "O Sistema Público de Escrituração Digital foi instituído pelo Decreto nº 6.022/2007 e abrange diferentes escriturações e documentos fiscais digitais.",
    example:
      "ECD e ECF são escriturações distintas dentro do ecossistema SPED.",
    relation:
      "ECF e ECD possuem leiautes e regras próprios, embora haja recuperação e cruzamento de informações entre elas.",
    links: [{ label: "Fontes oficiais", to: "/fontes" }],
    sources: [spedDecree, ecfManual, ecdManual],
  },
  {
    id: "lalur",
    term: "e-Lalur",
    simple:
      "Parte digital da ECF que demonstra ajustes do lucro líquido para apuração do lucro real e controla valores fiscais relacionados.",
    technical:
      "O Livro Eletrônico de Apuração do Lucro Real é composto por registros do Bloco M, incluindo lançamentos da Parte A e controles da Parte B.",
    example:
      "Uma adição fiscal pode ser demonstrada em lançamento da Parte A e, quando houver controle temporário, relacionada a conta da Parte B.",
    relation:
      "O e-Lalur está no Bloco M da ECF e seus resultados alimentam etapas posteriores de apuração do IRPJ.",
    links: [
      { label: "Bloco M da ECF", to: "/ecf/blocos/M" },
      { label: "Registro M300", to: "/ecf/registros/M300" },
    ],
    sources: [ecfManual, incomeTaxRules],
  },
  {
    id: "lacs",
    term: "e-Lacs",
    simple:
      "Parte digital da ECF voltada à apuração da base da CSLL e ao controle de valores fiscais relacionados.",
    technical:
      "O Livro Eletrônico de Apuração da Base de Cálculo da CSLL possui lançamentos e controles próprios no Bloco M.",
    example:
      "O contribuinte registra um ajuste da base da CSLL no conjunto de registros aplicável, conforme as regras e tabelas vigentes.",
    relation:
      "O e-Lacs compõe o Bloco M da ECF e seus valores são usados na apuração da CSLL.",
    links: [
      { label: "Bloco M da ECF", to: "/ecf/blocos/M" },
      { label: "Registro M350", to: "/ecf/registros/M350" },
    ],
    sources: [ecfManual, csllLaw],
  },
  {
    id: "lucro-real",
    term: "Lucro Real",
    simple:
      "Regime em que o IRPJ é apurado a partir do lucro líquido contábil ajustado pelas adições, exclusões e compensações previstas em lei.",
    technical:
      "A determinação do lucro real segue as normas do imposto de renda, com ajustes documentados na escrituração fiscal e observância dos limites de compensação.",
    example:
      "Uma despesa contabilizada que não seja dedutível pode exigir adição na apuração, se a legislação aplicável assim determinar.",
    relation:
      "A ECF demonstra ajustes em registros do Bloco M e apuração em registros do Bloco N; a ECD fornece dados contábeis quando aplicável.",
    links: [
      { label: "Bloco M da ECF", to: "/ecf/blocos/M" },
      { label: "Bloco N da ECF", to: "/ecf/blocos/N" },
    ],
    sources: [incomeTaxRules, ecfManual],
  },
  {
    id: "lucro-presumido",
    term: "Lucro Presumido",
    simple:
      "Regime em que a base de cálculo é determinada pela aplicação de percentuais legais sobre receitas, com ajustes e inclusões previstos em norma.",
    technical:
      "A opção e a apuração dependem dos requisitos legais, da atividade, das receitas do período e das regras vigentes para IRPJ e CSLL.",
    example:
      "Receitas de atividades diferentes podem ter percentuais de presunção distintos; a classificação deve seguir a legislação.",
    relation:
      "A ECF informa a apuração em registros do Bloco P, conforme o regime e a situação da pessoa jurídica.",
    links: [
      { label: "Bloco P da ECF", to: "/ecf/blocos/P" },
      { label: "Simulador de IRPJ e CSLL", to: "/simulador" },
    ],
    sources: [incomeTaxRules, ecfManual],
  },
  {
    id: "lucro-arbitrado",
    term: "Lucro Arbitrado",
    simple:
      "Forma de determinação da base tributável aplicável nas hipóteses previstas na legislação.",
    technical:
      "A apuração depende da ocorrência de hipóteses legais de arbitramento e dos critérios previstos para a atividade e o período.",
    example:
      "Não é uma opção genérica para substituir qualquer regime; é necessário verificar se há hipótese legal de arbitramento.",
    relation:
      "A ECF possui registros específicos no Bloco T para informar a apuração quando aplicável.",
    links: [{ label: "Bloco T da ECF", to: "/ecf/blocos/T" }],
    sources: [incomeTaxRules, ecfManual],
  },
  {
    id: "irpj",
    term: "IRPJ",
    simple: "Imposto sobre a Renda das Pessoas Jurídicas.",
    technical:
      "A forma de apuração depende do regime tributário, da atividade, do período e das normas de incidência, alíquotas, adicionais e deduções.",
    example:
      "No Lucro Real, a base parte do lucro contábil ajustado; no Lucro Presumido, aplica-se a metodologia legal do regime.",
    relation:
      "A ECF documenta informações de apuração do IRPJ em blocos diferentes conforme o regime.",
    links: [
      { label: "Mapa da ECF", to: "/ecf/blocos" },
      { label: "Simulador de IRPJ e CSLL", to: "/simulador" },
    ],
    sources: [irpjLaw, ecfManual],
  },
  {
    id: "csll",
    term: "CSLL",
    simple: "Contribuição Social sobre o Lucro Líquido.",
    technical:
      "A base e as alíquotas variam conforme o regime e a natureza da pessoa jurídica, de acordo com legislação específica.",
    example:
      "No Lucro Real, os ajustes da base da CSLL são controlados separadamente dos ajustes do IRPJ quando necessário.",
    relation:
      "A ECF apresenta informações de apuração da CSLL, inclusive nos registros próprios do Bloco M e dos blocos de apuração.",
    links: [
      { label: "Bloco M da ECF", to: "/ecf/blocos/M" },
      { label: "Simulador de IRPJ e CSLL", to: "/simulador" },
    ],
    sources: [csllLaw, ecfManual],
  },
  {
    id: "pis",
    term: "PIS/Pasep",
    simple:
      "Contribuição social com incidência e regras próprias, que podem variar conforme a atividade e o regime aplicável.",
    technical:
      "A Contribuição para o PIS/Pasep é disciplinada por legislação específica, incluindo regras de apuração cumulativa e não cumulativa.",
    example:
      "A identificação da receita e do regime é necessária antes de avaliar incidência, alíquota ou créditos.",
    relation:
      "PIS/Pasep não é calculado pelo simulador simplificado de IRPJ/CSLL desta plataforma; receitas e saldos podem aparecer em outras obrigações.",
    links: [{ label: "Fontes oficiais", to: "/fontes" }],
    sources: [pisLaw],
  },
  {
    id: "cofins",
    term: "COFINS",
    simple:
      "Contribuição para o Financiamento da Seguridade Social, com regras próprias de incidência e apuração.",
    technical:
      "A COFINS possui regimes e disposições previstos em legislação específica; a aplicação depende da operação, atividade e situação da pessoa jurídica.",
    example:
      "O tratamento de uma receita deve ser confirmado na legislação pertinente antes de apurar a contribuição.",
    relation:
      "COFINS não é calculada pelo simulador simplificado de IRPJ/CSLL desta plataforma.",
    links: [{ label: "Fontes oficiais", to: "/fontes" }],
    sources: [cofinsLaw],
  },
  {
    id: "parte-a",
    term: "Parte A",
    simple:
      "Conjunto de lançamentos que demonstra adições, exclusões e compensações na apuração fiscal.",
    technical:
      "Na ECF, registros da Parte A demonstram ajustes do lucro líquido ou do resultado ajustado, conforme o tributo e a estrutura do leiaute.",
    example:
      "Um lançamento de adição pode ser registrado com código e histórico na linha correspondente do e-Lalur.",
    relation:
      "A Parte A aparece em registros como M300 (IRPJ) e M350 (CSLL), com detalhamentos relacionados.",
    links: [
      { label: "Registro M300", to: "/ecf/registros/M300" },
      { label: "Registro M350", to: "/ecf/registros/M350" },
    ],
    sources: [ecfManual, incomeTaxRules],
  },
  {
    id: "parte-b",
    term: "Parte B",
    simple:
      "Controle de valores fiscais que podem ter efeitos em períodos diferentes daquele em que surgiram.",
    technical:
      "A ECF mantém contas e saldos da Parte B em registros próprios, de acordo com a natureza do valor e com as regras aplicáveis.",
    example:
      "Uma diferença temporária pode exigir acompanhamento de saldo para controle de sua reversão, quando previsto pela legislação.",
    relation:
      "Registros da Parte A podem se relacionar a contas da Parte B; a relação e o sinal dependem das regras do registro.",
    links: [
      { label: "Registro M010", to: "/ecf/registros/M010" },
      { label: "Registro M305", to: "/ecf/registros/M305" },
    ],
    sources: [ecfManual, incomeTaxRules],
  },
  {
    id: "recuperacao-ecd",
    term: "Recuperação da ECD",
    simple:
      "Importação de dados da ECD para apoiar a composição de informações contábeis na ECF.",
    technical:
      "A recuperação ocorre no programa da ECF conforme leiaute, dados disponíveis, regime e condições de obrigatoriedade descritas no Manual.",
    example:
      "O arquivo da ECD do período pode ser recuperado no processo de preparação da ECF quando as condições aplicáveis forem atendidas.",
    relation:
      "A ECF contém registros do Bloco C relacionados a informações recuperadas da ECD; consistências devem ser conferidas no manual vigente.",
    links: [
      { label: "Bloco C da ECF", to: "/ecf/blocos/C" },
      { label: "Mapa da ECD", to: "/ecd/blocos" },
    ],
    sources: [ecfManual, ecdManual],
  },
  {
    id: "conta-referencial",
    term: "Conta referencial",
    simple:
      "Conta padronizada usada para relacionar contas próprias da empresa a uma estrutura referencial do SPED.",
    technical:
      "O mapeamento depende do plano referencial e das tabelas do leiaute aplicáveis ao período e à atividade.",
    example:
      "Uma conta do plano da empresa pode ser relacionada a uma conta referencial compatível com sua natureza, após análise.",
    relation:
      "Na ECF, o plano e os vínculos são tratados em registros contábeis, especialmente nos blocos J e K.",
    links: [
      { label: "Bloco J da ECF", to: "/ecf/blocos/J" },
      { label: "Bloco K da ECF", to: "/ecf/blocos/K" },
    ],
    sources: [ecfManual],
  },
  {
    id: "mapeamento",
    term: "Mapeamento contábil",
    simple:
      "Associação entre contas e estruturas de referência exigidas pela escrituração.",
    technical:
      "O mapeamento deve preservar a natureza e a correspondência das contas conforme tabelas e regras oficiais; não deve ser escolhido apenas pelo nome semelhante.",
    example:
      "Antes de associar uma conta, confira sua função, natureza, nível e a tabela referencial válida para o período.",
    relation:
      "O mapeamento ECF é relacionado aos dados contábeis da ECD e às informações dos blocos J e K.",
    links: [
      { label: "Bloco J da ECF", to: "/ecf/blocos/J" },
      { label: "Mapa da ECD", to: "/ecd/blocos" },
    ],
    sources: [ecfManual, ecdManual],
  },
  {
    id: "registro",
    term: "Registro",
    simple: "Unidade estruturada de informação dentro de um arquivo digital.",
    technical:
      "Cada registro possui código, campos, tipo, ocorrência, hierarquia e regras definidas no leiaute oficial.",
    example:
      "O Registro 0000 identifica a escrituração; os campos que o compõem devem respeitar o leiaute aplicável.",
    relation:
      "Registros pertencem a blocos e podem possuir relações hierárquicas ou consistências descritas no manual.",
    links: [
      { label: "Registro 0000 da ECF", to: "/ecf/registros/0000" },
      { label: "Registro 0000 da ECD", to: "/ecd/registros/0000" },
    ],
    sources: [ecfManual, ecdManual],
  },
  {
    id: "bloco",
    term: "Bloco",
    simple:
      "Seção do arquivo digital que agrupa registros de um conjunto de informações.",
    technical:
      "A identificação e a sequência dos blocos são definidas no leiaute; obrigatoriedade e conteúdo podem variar conforme regime e situação.",
    example: "O Bloco M da ECF agrupa informações do e-Lalur e e-Lacs.",
    relation:
      "Cada bloco pertence a uma escrituração e seus registros podem se relacionar com outros blocos conforme regras oficiais.",
    links: [
      { label: "Mapa de blocos da ECF", to: "/ecf/blocos" },
      { label: "Mapa de blocos da ECD", to: "/ecd/blocos" },
    ],
    sources: [ecfManual, ecdManual],
  },
  {
    id: "pva",
    term: "PVA",
    simple:
      "Programa oficial usado para importar, validar e preparar a escrituração digital.",
    technical:
      "O Programa Validador e Assinador aplica validações do leiaute e do arquivo e oferece funções de assinatura e transmissão, conforme a escrituração.",
    example:
      "Após gerar o arquivo, a equipe importa a escrituração no PVA correspondente e trata as críticas com base no Manual e nas tabelas do período.",
    relation:
      "Há programas e fluxos próprios para ECF e ECD; uma validação sem erro não substitui a análise da legislação e da documentação.",
    links: [
      { label: "Centro de validações da ECF", to: "/ecf/erros" },
      { label: "Centro de validações da ECD", to: "/ecd/erros" },
    ],
    sources: [ecfManual, ecdManual],
  },
  {
    id: "ajuste-fiscal",
    term: "Ajuste fiscal",
    simple:
      "Adição, exclusão ou compensação realizada na apuração conforme previsão legal.",
    technical:
      "No lucro real e na apuração da CSLL, ajustes conciliam o resultado contábil com a base fiscal nos termos da legislação.",
    example:
      "Uma despesa contabilizada pode exigir adição se a regra fiscal aplicável não admitir sua dedução naquele período.",
    relation:
      "A ECF documenta ajustes nos registros do Bloco M; a ECD fornece os dados contábeis de origem quando aplicável.",
    links: [
      { label: "Bloco M da ECF", to: "/ecf/blocos/M" },
      { label: "Registro M300", to: "/ecf/registros/M300" },
      { label: "Registro M350", to: "/ecf/registros/M350" },
    ],
    sources: [ecfManual, incomeTaxRules],
  },
  {
    id: "adicao",
    term: "Adição",
    simple:
      "Valor somado ao resultado contábil para determinar a base fiscal, quando exigido pela legislação.",
    technical:
      "A adição registra ajuste que aumenta o lucro real ou a base da CSLL em relação ao resultado contábil, segundo a regra aplicável.",
    example:
      "Uma despesa indedutível no período pode ser adicionada na Parte A do e-Lalur/e-Lacs, conforme o tributo e a norma.",
    relation:
      "Adições são documentadas em registros da Parte A do Bloco M e podem ter controle correlato na Parte B.",
    links: [
      { label: "Registro M300", to: "/ecf/registros/M300" },
      { label: "Registro M350", to: "/ecf/registros/M350" },
      { label: "Bloco M", to: "/ecf/blocos/M" },
    ],
    sources: [ecfManual, incomeTaxRules],
  },
  {
    id: "exclusao",
    term: "Exclusão",
    simple:
      "Valor subtraído do resultado contábil na apuração fiscal quando a legislação autoriza ou exige.",
    technical:
      "A exclusão ajusta o lucro líquido para determinar a base fiscal; seu motivo, período e eventual controle devem estar documentados.",
    example:
      "A reversão de um valor controlado na Parte B pode gerar exclusão na Parte A quando ocorrer a condição prevista na norma.",
    relation:
      "A ECF apresenta exclusões nos registros de apuração do Bloco M; o tratamento de IRPJ e CSLL pode divergir.",
    links: [
      { label: "Bloco M da ECF", to: "/ecf/blocos/M" },
      { label: "Registro M300", to: "/ecf/registros/M300" },
      { label: "Registro M350", to: "/ecf/registros/M350" },
    ],
    sources: [ecfManual, incomeTaxRules],
  },
  {
    id: "compensacao",
    term: "Compensação",
    simple:
      "Utilização de saldo fiscal admitido em lei para reduzir base ou valor devido em período posterior.",
    technical:
      "Limites, ordem de utilização, origem e período de formação variam conforme o saldo, o tributo e a legislação.",
    example:
      "A compensação de prejuízo fiscal depende do controle do saldo e da observância do limite legal do período.",
    relation:
      "A ECF possui registros de controle e apuração por tributo; não confunda compensação de base negativa com crédito tributário de outra natureza.",
    links: [
      { label: "Bloco M da ECF", to: "/ecf/blocos/M" },
      { label: "Bloco N da ECF", to: "/ecf/blocos/N" },
    ],
    sources: [ecfManual, incomeTaxRules],
  },
  {
    id: "plano-de-contas",
    term: "Plano de contas",
    simple:
      "Estrutura de contas usada pela entidade para registrar seus fatos contábeis.",
    technical:
      "A ECD informa contas, natureza e saldos; a ECF pode exigir relacionamento com plano referencial e informações recuperadas da ECD.",
    example:
      "Uma conta analítica do plano próprio deve manter código e natureza consistentes nos lançamentos e saldos do período.",
    relation:
      "Na ECD, consulte I050 e registros relacionados; na ECF, os blocos J e K tratam plano e mapeamentos conforme o leiaute.",
    links: [
      { label: "Registro I050 da ECD", to: "/ecd/registros/I050" },
      { label: "Bloco J da ECF", to: "/ecf/blocos/J" },
      { label: "Bloco K da ECF", to: "/ecf/blocos/K" },
    ],
    sources: [ecfManual, ecdManual],
  },
  {
    id: "regime-competencia",
    term: "Regime de competência",
    simple:
      "Reconhecimento de receitas e despesas no período a que se referem, independentemente do recebimento ou pagamento.",
    technical:
      "O reconhecimento contábil deve observar as normas aplicáveis; regras fiscais podem prever ajustes ou momentos próprios.",
    example:
      "Uma despesa incorrida no período pode ser reconhecida antes do pagamento, desde que os critérios contábeis sejam atendidos.",
    relation:
      "A ECD registra lançamentos e demonstrações; a ECF concilia efeitos fiscais quando exigido.",
    links: [
      { label: "Mapa de registros da ECD", to: "/ecd/blocos" },
      { label: "Bloco M da ECF", to: "/ecf/blocos/M" },
    ],
    sources: [ecdManual, ecfManual],
  },
  {
    id: "validacao",
    term: "Validação",
    simple:
      "Verificação de estrutura, preenchimento e consistência do arquivo conforme o leiaute e as regras aplicáveis.",
    technical:
      "As validações do PVA podem abranger campos, ocorrências, hierarquia, tabelas, cálculos e vínculos entre registros.",
    example:
      "Uma regra de ocorrência unitária pode apontar erro se um registro que deve aparecer uma vez estiver duplicado.",
    relation:
      "Os centros de validação da plataforma organizam regras identificadas nos manuais da ECF e da ECD.",
    links: [
      { label: "Centro de validações da ECF", to: "/ecf/erros" },
      { label: "Centro de validações da ECD", to: "/ecd/erros" },
    ],
    sources: [ecfManual, ecdManual],
  },
  {
    id: "lucro-da-exploracao",
    term: "Lucro da exploração",
    category: "Incentivos fiscais",
    simple:
      "Medida fiscal do resultado atribuível a atividades elegíveis, usada em hipóteses legais específicas de incentivo ao IRPJ.",
    technical:
      "A aplicação exige enquadramento do projeto e da atividade, segregação dos resultados e observância dos limites e condições legais vigentes. Não corresponde automaticamente ao lucro contábil nem ao lucro real total.",
    example:
      "Uma pessoa jurídica com atividades incentivada e não incentivada precisa identificar receitas, custos e despesas atribuíveis a cada atividade com critérios documentados antes de avaliar o benefício.",
    relation:
      "A ECF deve demonstrar apenas o tratamento fiscal autorizado e os registros aplicáveis ao período.",
    ecfRelation:
      "A ECF apresenta a apuração fiscal e os efeitos do incentivo quando cabíveis; confirme os registros, limites e condições do período no Manual e no ato concessório.",
    ecdRelation:
      "A ECD registra os fatos contábeis que sustentam a segregação e a memória de cálculo; ela não apura nem concede o incentivo por si só.",
    links: [
      {
        label: "Guia de Lucro da Exploração",
        to: "/temas-fiscais#lucro-exploracao",
      },
      { label: "Incentivos fiscais", to: "/incentivos" },
      { label: "Conceito de IRPJ", to: "/glossario#irpj" },
    ],
    sources: [exploitationLaw, exploitationDecree, incomeTaxRules, ecfManual],
  },
];

export const glossaryRelations: Partial<
  Record<GlossaryTermId, { ecf: string; ecd: string }>
> = {
  ecf: {
    ecf: "É a própria escrituração fiscal, estruturada em leiaute, blocos e registros.",
    ecd: "Pode recuperar dados contábeis da ECD quando as regras e condições do período permitirem.",
  },
  ecd: {
    ecf: "Pode fornecer dados contábeis recuperados pela ECF quando aplicável.",
    ecd: "É a escrituração digital dos livros contábeis, com leiaute e validações próprios.",
  },
  sped: {
    ecf: "A ECF é uma das escriturações digitais integrantes do SPED.",
    ecd: "A ECD é uma das escriturações digitais integrantes do SPED.",
  },
  lalur: {
    ecf: "O e-Lalur integra o Bloco M e documenta ajustes relacionados à apuração do Lucro Real.",
    ecd: "A ECD contém dados contábeis que podem apoiar a apuração; não substitui os controles fiscais do e-Lalur.",
  },
  lacs: {
    ecf: "O e-Lacs integra o Bloco M e trata de ajustes e controles da base da CSLL.",
    ecd: "A ECD fornece escrituração contábil, mas não substitui os controles fiscais do e-Lacs.",
  },
  "lucro-real": {
    ecf: "A ECF demonstra ajustes fiscais e informações de apuração nos registros aplicáveis.",
    ecd: "Os dados contábeis podem ser fonte para a apuração, sem substituir os ajustes fiscais da ECF.",
  },
  "lucro-presumido": {
    ecf: "A ECF informa a apuração conforme o regime, incluindo registros do Bloco P quando aplicável.",
    ecd: "A ECD mantém informações contábeis; não determina, por si só, a base presumida informada na ECF.",
  },
  "lucro-arbitrado": {
    ecf: "A ECF possui registros de apuração próprios para as hipóteses aplicáveis.",
    ecd: "A ECD registra informações contábeis, mas não substitui a apuração exigida na ECF.",
  },
  irpj: {
    ecf: "A escrituração apresenta informações de apuração do IRPJ conforme regime e situação.",
    ecd: "Os dados contábeis podem subsidiar a apuração, mas o IRPJ não é calculado pela ECD.",
  },
  csll: {
    ecf: "A escrituração apresenta ajustes e informações de apuração da CSLL nos registros aplicáveis.",
    ecd: "Os dados contábeis podem subsidiar a apuração, mas a CSLL não é calculada pela ECD.",
  },
  pis: {
    ecf: "A ECF não substitui a obrigação específica de apuração do PIS/Pasep; confirme os reflexos aplicáveis no manual.",
    ecd: "A escrituração contábil pode registrar fatos relacionados, sem substituir a obrigação fiscal própria da contribuição.",
  },
  cofins: {
    ecf: "A ECF não substitui a obrigação específica de apuração da COFINS; confirme os reflexos aplicáveis no manual.",
    ecd: "A escrituração contábil pode registrar fatos relacionados, sem substituir a obrigação fiscal própria da contribuição.",
  },
  "parte-a": {
    ecf: "Registros do Bloco M demonstram lançamentos da Parte A na apuração fiscal.",
    ecd: "A ECD contém os registros contábeis de origem; os ajustes da Parte A são demonstrados na ECF.",
  },
  "parte-b": {
    ecf: "A ECF mantém controles de saldos fiscais da Parte B nos registros aplicáveis.",
    ecd: "A ECD registra a contabilidade, mas não substitui o controle fiscal de saldos da Parte B.",
  },
  "recuperacao-ecd": {
    ecf: "O Bloco C da ECF reúne informações recuperadas da ECD conforme regras do leiaute.",
    ecd: "A escrituração é a fonte dos dados contábeis recuperáveis, quando atendidos os requisitos do manual.",
  },
  "conta-referencial": {
    ecf: "O plano referencial e seus vínculos são informados nos registros previstos no leiaute da ECF.",
    ecd: "O plano de contas e os saldos da ECD podem subsidiar os vínculos contábeis apresentados na ECF.",
  },
  mapeamento: {
    ecf: "A ECF utiliza os mapeamentos exigidos pelo leiaute e pelas tabelas válidas para o período.",
    ecd: "O plano de contas e os saldos da ECD podem ser relacionados às estruturas referenciais na ECF.",
  },
  registro: {
    ecf: "Cada registro da ECF segue campos, ocorrências e regras definidos no leiaute da escrituração.",
    ecd: "Cada registro da ECD segue campos, ocorrências e regras definidos em seu próprio leiaute.",
  },
  bloco: {
    ecf: "Os blocos agrupam registros conforme a estrutura oficial do arquivo ECF.",
    ecd: "Os blocos agrupam registros conforme a estrutura oficial do arquivo ECD.",
  },
  pva: {
    ecf: "O PVA da ECF valida o arquivo conforme o leiaute e as regras aplicáveis.",
    ecd: "O PVA da ECD valida a escrituração contábil conforme seu próprio leiaute.",
  },
  "ajuste-fiscal": {
    ecf: "A ECF documenta ajustes fiscais nos registros aplicáveis do Bloco M.",
    ecd: "A ECD fornece dados contábeis de origem, mas não substitui os ajustes fiscais da ECF.",
  },
  adicao: {
    ecf: "Adições são demonstradas na Parte A do Bloco M quando exigidas pela regra fiscal.",
    ecd: "A ECD registra os fatos contábeis; o ajuste por adição é demonstrado na ECF.",
  },
  exclusao: {
    ecf: "Exclusões são demonstradas na Parte A do Bloco M quando autorizadas ou exigidas.",
    ecd: "A ECD mantém os registros contábeis relacionados, sem substituir a exclusão fiscal na ECF.",
  },
  compensacao: {
    ecf: "A ECF informa compensações e controles fiscais nos registros aplicáveis ao tributo.",
    ecd: "A ECD registra a contabilidade, mas não substitui o controle de saldos fiscais.",
  },
  "plano-de-contas": {
    ecf: "O plano e os mapeamentos exigidos aparecem nos registros contábeis aplicáveis da ECF.",
    ecd: "A ECD apresenta o plano de contas e os saldos nos registros próprios, como o I050.",
  },
  "regime-competencia": {
    ecf: "A ECF pode exigir ajustes fiscais sobre valores reconhecidos contabilmente no período.",
    ecd: "A ECD registra lançamentos e demonstrações contábeis conforme o período escriturado.",
  },
  validacao: {
    ecf: "As regras do leiaute da ECF são aplicadas pelo programa validador e documentadas no Manual.",
    ecd: "As regras do leiaute da ECD são aplicadas pelo programa validador e documentadas no Manual.",
  },
};
