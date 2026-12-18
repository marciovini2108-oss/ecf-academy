export type IncentiveSource = {
  label: string;
  href: string;
  reference: string;
};

export type IncentiveTopic = {
  id: string;
  title: string;
  group: string;
  concept: string;
  objective: string;
  legalBasis: string;
  benefit: string;
  eligibility: string;
  criteria: string;
  taxImpact: string;
  ecfImpact: string;
  ecdImpact: string;
  records: Array<{ label: string; to: string }>;
  example: string;
  risks: string;
  questions: Array<{ question: string; answer: string }>;
  sources: IncentiveSource[];
};

const ecfManual = {
  label: "Portal SPED · Manual da ECF, Leiaute 12",
  href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecf/manuais-e-documentos-tecnicos/manual_ecf_leiaute_12_20_05_2026_ac_2025_sit_esp_2026.pdf/@@display-file/file",
  reference: "ADE Cofis nº 2/2026; AC 2025 e situações especiais de 2026",
};
const ecdManual = {
  label: "Portal SPED · Manual da ECD, Leiaute 9",
  href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecd/manuais-e-documentos-tecnicos/manual_de_orientacao_da_ecd_leiaute_9_janeiro_2026.pdf/@@display-file/file",
  reference: "ADE Cofis nº 1/2026; atualização de janeiro de 2026",
};
const rfbNorms = {
  label: "Receita Federal · Normas e atos normativos",
  href: "https://normas.receita.fazenda.gov.br/",
  reference: "Consultar redação vigente e regras específicas do período",
};
const planalto = (
  label: string,
  href: string,
  reference: string,
): IncentiveSource => ({ label, href, reference });
const ecdRecords = [
  { label: "ECD · I200 — Lançamento Contábil", to: "/ecd/registros/I200" },
  { label: "ECD · I250 — Partidas do Lançamento", to: "/ecd/registros/I250" },
  { label: "ECD · J100 — Balanço Patrimonial", to: "/ecd/registros/J100" },
  {
    label: "ECD · J150 — Demonstração do Resultado",
    to: "/ecd/registros/J150",
  },
];

export const incentiveTopics: IncentiveTopic[] = [
  {
    id: "visao-geral",
    title: "Visão geral dos incentivos fiscais",
    group: "Fundamentos",
    concept:
      "Incentivos são tratamentos previstos em normas específicas que podem reduzir, suspender, diferir ou orientar a apuração de tributos. Não há um regime único que reúna todos os benefícios.",
    objective:
      "Identificar o tributo, o período, a pessoa beneficiária, a operação ou projeto e o ato que autoriza cada tratamento.",
    legalBasis:
      "A base legal varia por modalidade. O Manual da ECF reúne regras de apuração e exemplos de incentivos federais para os leiautes e períodos que declara.",
    benefit:
      "Pode haver dedução do imposto, redução ou isenção, suspensão de tributos, crédito fiscal ou tratamento de custo/receita. O efeito depende da norma específica.",
    eligibility:
      "A pessoa jurídica deve cumprir os requisitos do ato instituidor; regime tributário, setor, localização, aprovação do projeto e período podem ser determinantes.",
    criteria:
      "Verifique vigência, período de fruição, habilitação, limites, documentos comprobatórios e condições de manutenção antes de aplicar.",
    taxImpact:
      "Não some benefícios nem aplique limites de uma modalidade a outra. O Manual da ECF registra, por exemplo, restrições de regime para diversas deduções do IRPJ.",
    ecfImpact:
      "A escrituração pode refletir ajustes de base, apuração do imposto, incentivos regionais ou destinações de deduções em registros diferentes, conforme o regime.",
    ecdImpact:
      "A ECD registra os fatos contábeis e seus documentos; o leiaute não substitui a análise fiscal do benefício nem cria um registro universal de incentivos.",
    records: [
      { label: "ECF · mapa de blocos e registros", to: "/ecf/blocos" },
      {
        label: "ECF · N615 — base de cálculo de incentivos",
        to: "/ecf/registros/N615",
      },
      {
        label: "ECF · Y730 — destinatários de deduções do IRPJ/CSLL",
        to: "/ecf/registros/Y730",
      },
      { label: "ECD · mapa de blocos e registros", to: "/ecd/blocos" },
      ...ecdRecords,
    ],
    example:
      "Uma empresa identifica uma doação incentivada. Antes de deduzir qualquer valor, valida a norma, a aprovação do projeto, o regime, o limite do período e a informação exigida na ECF.",
    risks:
      "Confundir benefício contábil com benefício fiscal, aplicar regra revogada, usar limite de outro incentivo ou tratar o leiaute como prova de elegibilidade.",
    questions: [
      {
        question:
          "O cadastro de um benefício no leiaute comprova que ele está vigente?",
        answer:
          "Não. A existência de um campo ou código demonstra que o leiaute prevê a informação; vigência e elegibilidade dependem da legislação aplicável ao período.",
      },
      {
        question: "A ECD calcula o incentivo?",
        answer:
          "Não. A ECD registra a contabilidade. A análise e a apuração fiscal devem seguir a norma do incentivo e a ECF aplicável.",
      },
    ],
    sources: [ecfManual, ecdManual, rfbNorms],
  },
  {
    id: "conceitos-basicos",
    title: "Conceitos básicos",
    group: "Fundamentos",
    concept:
      "Benefícios fiscais são tratamentos legais que alteram a incidência ou o montante tributário; a modalidade, os requisitos e o alcance são definidos por cada norma.",
    objective:
      "Organizar a consulta por tributo, período de apuração, beneficiário, operação e fundamento legal.",
    legalBasis:
      "Constituição Federal, CTN e legislação específica de cada tributo e programa. A referência normativa deve ser confirmada na redação vigente.",
    benefit:
      "O tratamento pode ser redução de base, alíquota, imposto devido, suspensão, isenção, crédito ou diferimento, conforme o texto legal.",
    eligibility:
      "Depende da norma instituidora; não se presume apenas pela atividade econômica ou pelo preenchimento de um campo da ECF.",
    criteria:
      "Registre o ato concessivo, o período, as condições, a memória de cálculo e os documentos de suporte.",
    taxImpact:
      "Identifique se o efeito alcança IRPJ, CSLL, contribuições, imposto aduaneiro ou tributo estadual/municipal; os efeitos não são intercambiáveis.",
    ecfImpact:
      "A ECF separa dados de apuração e informações complementares. O bloco e o registro dependem do regime e do benefício.",
    ecdImpact:
      "Reconheça a transação segundo a natureza contábil e mantenha conciliação entre saldos contábeis, documentos e controles fiscais.",
    records: [
      { label: "ECF · mapa de blocos e registros", to: "/ecf/blocos" },
      { label: "ECD · mapa de blocos e registros", to: "/ecd/blocos" },
      ...ecdRecords,
    ],
    example:
      "Uma suspensão de contribuição em importação e uma dedução de IRPJ por doação têm tributos, documentos e campos distintos; cada qual exige sua própria base legal.",
    risks:
      "Usar a expressão “incentivo fiscal” como se designasse uma regra única ou um direito automático.",
    questions: [
      {
        question: "Todo incentivo reduz o imposto devido?",
        answer:
          "Não. Há modalidades de suspensão, diferimento, crédito ou tratamento de base, e cada uma produz efeitos próprios.",
      },
      {
        question: "Uma empresa pode usar qualquer incentivo disponível?",
        answer:
          "Não. É necessário cumprir os critérios legais e operacionais da modalidade específica.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · legislação federal",
        "https://www.planalto.gov.br/legislacao/",
        "Pesquisar o ato instituidor aplicável",
      ),
      rfbNorms,
    ],
  },
  {
    id: "beneficio-x-incentivo",
    title: "Benefício fiscal x incentivo fiscal",
    group: "Fundamentos",
    concept:
      "No uso profissional, “benefício fiscal” costuma designar o tratamento tributário favorecido e “incentivo” a medida vinculada a uma finalidade pública. A distinção jurídica depende da lei que institui cada mecanismo.",
    objective:
      "Evitar classificar uma operação somente pelo nome usado em material comercial ou contábil.",
    legalBasis:
      "Não há uma definição geral que substitua a lei específica. O CTN e as normas de cada tributo delimitam os efeitos jurídicos.",
    benefit:
      "A consequência pode ser uma desoneração, crédito, suspensão ou outra forma prevista expressamente na norma.",
    eligibility:
      "A nomenclatura, isoladamente, não define quem pode utilizar o mecanismo.",
    criteria:
      "Leia o dispositivo instituidor, a regulamentação, o ato de habilitação e as regras de escrituração pertinentes.",
    taxImpact:
      "Classificação errada pode alterar a base, o momento do reconhecimento e a apuração de tributos distintos.",
    ecfImpact:
      "A ECF exige informar o efeito conforme o tipo de apuração e o leiaute; não converte uma classificação contábil em benefício fiscal.",
    ecdImpact:
      "A ECD registra fatos e saldos contábeis; o rótulo adotado deve ser coerente com a documentação e a política contábil aplicável.",
    records: [
      { label: "ECF · mapa de blocos e registros", to: "/ecf/blocos" },
      ...ecdRecords,
    ],
    example:
      "Uma subvenção contabilizada como receita não se torna automaticamente isenta de IRPJ ou CSLL: é preciso identificar o regime legal correspondente ao período.",
    risks:
      "Tratar “incentivo” e “benefício” como categorias legais uniformes, sem analisar o ato concreto.",
    questions: [
      {
        question: "A classificação contábil define o tratamento fiscal?",
        answer:
          "Não por si só. O tratamento fiscal depende da legislação e deve ser conciliado com a contabilidade.",
      },
      {
        question: "Um benefício gera sempre um incentivo à atividade?",
        answer:
          "A finalidade e o efeito variam conforme o ato instituidor; a classificação deve seguir a norma concreta.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · CTN (Lei nº 5.172/1966)",
        "https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm",
        "Consultar o texto consolidado e os dispositivos pertinentes",
      ),
    ],
  },
  {
    id: "subvencoes",
    title: "Subvenções para investimento",
    group: "Federais",
    concept:
      "Transferências ou apoios concedidos pelo poder público podem ter tratamento contábil e tributário distinto conforme sua natureza e a legislação vigente.",
    objective:
      "Separar o reconhecimento contábil da análise do tratamento fiscal e documentar os requisitos legais.",
    legalBasis:
      "Lei nº 14.789/2023 e normas regulamentares aplicáveis ao período; consulte a redação vigente e as regras de transição.",
    benefit:
      "O tratamento atual não deve ser presumido a partir de normas anteriores. A Lei nº 14.789/2023 instituiu disciplina própria para crédito fiscal relacionado a subvenções para implantação ou expansão de empreendimento econômico.",
    eligibility:
      "Depende da concessão, do projeto e dos requisitos previstos na legislação atual; o simples recebimento de recurso público não basta.",
    criteria:
      "Mantenha o ato concessivo, os documentos de recebimento, a finalidade do projeto, os custos associados e a memória de apuração fiscal.",
    taxImpact:
      "Analise reconhecimento, adições/exclusões e eventual crédito fiscal conforme o período. Não aplique automaticamente o tratamento anterior a 2024.",
    ecfImpact:
      "O Manual da ECF Leiaute 12 lista “Subvenção para Investimento” como tipo de benefício em atividade incentivada; confirme os campos e a hipótese concreta antes de preencher.",
    ecdImpact:
      "Registre recebimento, aplicação e saldos conforme a natureza econômica; concilie os lançamentos com o ato concessivo e os controles fiscais.",
    records: [
      {
        label: "ECF · X280 — atividades incentivadas",
        to: "/ecf/registros/X280",
      },
      { label: "ECF · M300 — ajustes do e-Lalur", to: "/ecf/registros/M300" },
      ...ecdRecords,
    ],
    example:
      "Uma empresa recebe apoio vinculado à expansão de unidade. Ela registra os fatos contábeis e documenta o projeto, mas só reconhece efeito fiscal após confirmar o regime da Lei nº 14.789/2023.",
    risks:
      "Usar o regime revogado de subvenções, classificar qualquer transferência como investimento ou omitir requisitos e documentação.",
    questions: [
      {
        question: "Toda subvenção é excluída do lucro tributável?",
        answer:
          "Não. O efeito depende da legislação vigente, da natureza da subvenção e dos requisitos legais aplicáveis.",
      },
      {
        question: "O código da ECF confirma o direito ao crédito?",
        answer:
          "Não. O campo do leiaute apenas organiza a informação; o direito depende da lei e da comprovação dos requisitos.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · Lei nº 14.789/2023",
        "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14789.htm",
        "Arts. 1º e seguintes; conferir redação vigente",
      ),
      rfbNorms,
    ],
  },
  {
    id: "lei-do-bem",
    title: "Lei do Bem",
    group: "Federais",
    concept:
      "A Lei nº 11.196/2005 prevê incentivos à pesquisa tecnológica e ao desenvolvimento de inovação tecnológica, regulamentados para fins tributários.",
    objective:
      "Estimular atividades de pesquisa e inovação realizadas pelas pessoas jurídicas que atendam aos requisitos legais.",
    legalBasis:
      "Lei nº 11.196/2005, Decreto nº 5.798/2006 e IN RFB nº 1.187/2011, além das alterações posteriores.",
    benefit:
      "O Manual da ECF descreve dedução de dispêndios, exclusões adicionais e hipóteses de depreciação/amortização acelerada; percentuais e limites dependem da modalidade e das condições legais.",
    eligibility:
      "A aplicação exige examinar regime, natureza das atividades, despesas elegíveis, documentação técnica e demais requisitos da legislação.",
    criteria:
      "Separe projetos, dispêndios, pesquisadores, bens e documentos; observe limites, controles na Parte B e regras específicas para CSLL.",
    taxImpact:
      "O Manual da ECF Leiaute 12 dedica os subitens V.10.1 a V.10.5 às modalidades e ressalvas. Não trate os percentuais de uma modalidade como regra universal.",
    ecfImpact:
      "Ajustes de base podem ser registrados no e-Lalur/e-Lacs conforme o caso. O efeito exige conciliação entre dispêndios, contabilidade, controle fiscal e tributo.",
    ecdImpact:
      "Os custos, despesas, ativos e depreciações são registrados na escrituração contábil conforme sua natureza; a ECD não determina se o dispêndio atende à Lei do Bem.",
    records: [
      {
        label: "ECF · M300 — lançamentos da Parte A do e-Lalur",
        to: "/ecf/registros/M300",
      },
      {
        label: "ECF · M350 — lançamentos da Parte A do e-Lacs",
        to: "/ecf/registros/M350",
      },
      ...ecdRecords,
    ],
    example:
      "Uma equipe registra horas e despesas de um projeto de desenvolvimento. A empresa mantém evidências técnicas e contábeis e avalia cada despesa frente aos subitens e limites aplicáveis do Manual.",
    risks:
      "Incluir despesas sem vínculo demonstrado com atividade elegível, misturar regras de IRPJ e CSLL ou ignorar as condições de controle.",
    questions: [
      {
        question: "Toda despesa de tecnologia é elegível?",
        answer:
          "Não. A norma exige que a despesa e a atividade se enquadrem nos requisitos do incentivo.",
      },
      {
        question: "Os benefícios são iguais para IRPJ e CSLL?",
        answer:
          "Não necessariamente. O Manual apresenta ressalvas expressas para algumas formas de depreciação e amortização.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · Lei nº 11.196/2005",
        "https://www.planalto.gov.br/ccivil_03/leis/2005/l11196.htm",
        "Arts. 17 a 26; consultar alterações",
      ),
      planalto(
        "Planalto · Decreto nº 5.798/2006",
        "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/decreto/d5798.htm",
        "Regulamentação da Lei do Bem",
      ),
      rfbNorms,
    ],
  },
  {
    id: "pat",
    title: "Programa de Alimentação do Trabalhador (PAT)",
    group: "Federais",
    concept:
      "Programa federal que disciplina a alimentação dos trabalhadores e prevê incentivo fiscal para pessoa jurídica que atenda às condições legais.",
    objective:
      "Apoiar programas de alimentação do trabalhador nos termos da legislação específica.",
    legalBasis:
      "Lei nº 6.321/1976, Lei nº 9.532/1997, Decreto nº 9.580/2018 e regulamentação vigente do PAT.",
    benefit:
      "No Manual da ECF Leiaute 12, a dedução indicada corresponde a 15% das despesas de custeio, limitada isoladamente a 4% do IRPJ devido antes do adicional; o excesso pode ser transferido aos dois anos-calendário subsequentes, observadas as condições da fonte.",
    eligibility:
      "O Manual condiciona o incentivo a programas aprovados e ao cumprimento dos limites legais. Confirme as regras atuais do PAT e o regime da pessoa jurídica.",
    criteria:
      "Concilie despesas de custeio, aprovação/inscrição, destinatário, limite individual, imposto devido e controle de eventual excesso.",
    taxImpact:
      "A dedução não reduz a base de cálculo: afeta o IRPJ devido conforme os limites e a forma de apuração descritos no Manual.",
    ecfImpact:
      "O Manual trata o PAT no item V.2 e exige o Registro Y730 para a pessoa jurídica no lucro real que utilize deduções relacionadas; a apuração depende dos registros do IRPJ.",
    ecdImpact:
      "Registre despesas e pagamentos com suporte documental; a ECD não apura a dedução do PAT.",
    records: [
      {
        label: "ECF · Y730 — destinatários de deduções do IRPJ/CSLL",
        to: "/ecf/registros/Y730",
      },
      {
        label: "ECF · N630 — apuração do IRPJ pelo lucro real",
        to: "/ecf/registros/N630",
      },
      ...ecdRecords,
    ],
    example:
      "A pessoa jurídica concilia as despesas do programa e o imposto antes do adicional, calcula o limite aplicável e identifica no Y730 o próprio CNPJ ou a entidade contratada, conforme a forma de prestação indicada no Manual.",
    risks:
      "Aplicar o incentivo sem programa elegível, exceder o limite, informar destinatário incorreto ou transportar excesso fora do prazo.",
    questions: [
      {
        question: "O percentual de 15% é o limite total da dedução?",
        answer:
          "Não. O Manual também estabelece limite individual de 4% do imposto devido antes do adicional; ambos devem ser observados.",
      },
      {
        question: "Quem deve aparecer como destinatário no Y730?",
        answer:
          "O Manual orienta informar o CNPJ próprio no serviço próprio/distribuição de alimentos ou o CNPJ da entidade contratada, conforme o caso.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · Lei nº 6.321/1976",
        "https://www.planalto.gov.br/ccivil_03/leis/l6321.htm",
        "Programa de Alimentação do Trabalhador",
      ),
      planalto(
        "Planalto · Lei nº 9.532/1997",
        "https://www.planalto.gov.br/ccivil_03/leis/l9532.htm",
        "Limites e condições de deduções",
      ),
      rfbNorms,
    ],
  },
  {
    id: "perse",
    title: "PERSE · histórico e contextualização",
    group: "Federais",
    concept:
      "O Programa Emergencial de Retomada do Setor de Eventos foi instituído pela Lei nº 14.148/2021 e teve regras alteradas ao longo do tempo.",
    objective:
      "Compreender a evolução normativa do programa e verificar se a empresa e o período estão abrangidos.",
    legalBasis:
      "Lei nº 14.148/2021, alterações posteriores e IN RFB nº 2.114/2022, com conferência da redação vigente.",
    benefit:
      "A existência histórica de alíquota zero ou de código no leiaute não comprova benefício ativo para qualquer contribuinte ou período.",
    eligibility:
      "Depende do período, da atividade habilitada, das condições cadastrais e das alterações legais aplicáveis.",
    criteria:
      "Confirme o enquadramento, a data, a habilitação e os atos posteriores antes de calcular ou declarar qualquer efeito.",
    taxImpact:
      "O tratamento pode alcançar tributos definidos em lei; não extrapole o benefício para tributos ou períodos não cobertos.",
    ecfImpact:
      "O Manual da ECF Leiaute 12 lista “PERSE” como código de benefício em atividade incentivada; use o registro conforme as instruções e o período efetivamente abrangido.",
    ecdImpact:
      "A ECD registra receitas, custos e tributos conforme os fatos e a política contábil; não confirma a habilitação ao programa.",
    records: [
      {
        label: "ECF · X280 — atividades incentivadas",
        to: "/ecf/registros/X280",
      },
      ...ecdRecords,
    ],
    example:
      "Uma empresa do setor de eventos identifica receita de 2025 e consulta a legislação vigente para aquela competência, sem concluir que o tratamento histórico continuou automaticamente.",
    risks:
      "Usar períodos encerrados, cadastros ou atividades que não atendem às regras atualizadas; confundir o código do Manual com autorização de uso.",
    questions: [
      {
        question:
          "O PERSE está automaticamente disponível para todo o setor de eventos?",
        answer:
          "Não. Atividade, habilitação, período e alterações legais precisam ser verificados.",
      },
      {
        question: "O código PERSE no X280 prova o direito ao benefício?",
        answer:
          "Não. O código é uma opção de leiaute; o direito depende da lei e das condições do período.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · Lei nº 14.148/2021",
        "https://www.planalto.gov.br/ccivil_03/leis/l14148.htm",
        "Texto legal e alterações posteriores",
      ),
      rfbNorms,
    ],
  },
  {
    id: "reidi",
    title: "REIDI",
    group: "Federais",
    concept:
      "O Regime Especial de Incentivos para o Desenvolvimento da Infraestrutura disciplina suspensão de contribuições em aquisições e operações qualificadas.",
    objective:
      "Reduzir o custo tributário de projetos de infraestrutura que obtenham enquadramento e habilitação previstos em lei.",
    legalBasis:
      "Lei nº 11.488/2007, Decreto nº 6.144/2007 e regulamentação aplicável.",
    benefit:
      "O efeito é condicionado ao regime, ao projeto, aos bens/serviços e à habilitação; não equivale a uma isenção geral de tributos.",
    eligibility:
      "Titulares de projetos e operações que atendam aos critérios e atos de habilitação definidos pela legislação.",
    criteria:
      "Mantenha ato de habilitação, identificação do projeto, fornecedores, documentos fiscais e controle dos bens/serviços vinculados.",
    taxImpact:
      "A suspensão e eventual conversão em alíquota zero dependem dos eventos e condições descritos na norma.",
    ecfImpact:
      "O Registro 0021 possui o campo IND_REIDI para indicar a condição correspondente; o campo não substitui a habilitação nem demonstra por si só cada operação beneficiada.",
    ecdImpact:
      "Contabilize aquisições, ativos, fornecedores e tributos conforme a natureza da operação e os documentos; concilie projeto e controles do regime.",
    records: [
      {
        label: "ECF · 0021 — parâmetros de identificação dos tipos de programa",
        to: "/ecf/registros/0021",
      },
      ...ecdRecords,
    ],
    example:
      "Uma sociedade habilitada para projeto de infraestrutura concilia uma aquisição vinculada ao projeto com a nota fiscal e o ato de habilitação antes de reconhecer a suspensão.",
    risks:
      "Aplicar suspensão a bem/serviço não vinculado, ignorar habilitação ou registrar o indicador sem comprovação do projeto.",
    questions: [
      {
        question: "Marcar IND_REIDI é suficiente para usufruir do regime?",
        answer:
          "Não. O campo é uma informação da ECF; os requisitos materiais e documentais continuam necessários.",
      },
      {
        question: "O REIDI é um benefício de IRPJ?",
        answer:
          "A disciplina do REIDI se refere a operações e contribuições definidas na lei; não o trate como dedução universal de IRPJ.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · Lei nº 11.488/2007",
        "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/l11488.htm",
        "Dispositivos do REIDI",
      ),
      planalto(
        "Planalto · Decreto nº 6.144/2007",
        "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6144.htm",
        "Regulamentação do REIDI",
      ),
      rfbNorms,
    ],
  },
  {
    id: "drawback",
    title: "Drawback",
    group: "Federais",
    concept:
      "Regime aduaneiro que pode suspender, isentar ou restituir tributos incidentes sobre insumos relacionados a produtos exportados, nas modalidades autorizadas.",
    objective:
      "Apoiar a produção destinada à exportação, vinculando insumos, atos concessórios e comprovação das exportações.",
    legalBasis:
      "Regulamento Aduaneiro (Decreto nº 6.759/2009), legislação complementar e atos do Siscomex aplicáveis à modalidade.",
    benefit:
      "O tratamento depende da modalidade e do cumprimento do compromisso de exportação; modalidades distintas não devem ser tratadas como equivalentes.",
    eligibility:
      "Empresas habilitadas e operações incluídas em ato concessório válido, sujeitas aos requisitos aduaneiros.",
    criteria:
      "Controle quantitativo e documental de insumos, produção, exportações, prazos, perdas e encerramento do ato concessório.",
    taxImpact:
      "A consequência varia conforme a modalidade, o tributo e o cumprimento das condições de exportação.",
    ecfImpact:
      "O Manual da ECF não define um registro universal de drawback. Avalie reflexos fiscais no custo, no estoque e na apuração conforme a operação e a legislação.",
    ecdImpact:
      "Registre importações, estoques, custos e exportações na escrituração contábil com suporte do ato concessório e dos documentos aduaneiros.",
    records: [
      { label: "ECF · mapa de blocos e registros", to: "/ecf/blocos" },
      ...ecdRecords,
    ],
    example:
      "A empresa importa insumo sob ato concessório, vincula o consumo ao produto exportado e acompanha o prazo até comprovar a exportação e encerrar o regime.",
    risks:
      "Perder prazo, não comprovar exportação, divergir quantidades ou misturar insumos de atos concessórios distintos.",
    questions: [
      {
        question: "Todo insumo importado para exportação recebe drawback?",
        answer:
          "Não. A operação precisa estar autorizada e atender à modalidade e às condições do ato concessório.",
      },
      {
        question: "A ECF substitui o controle do Siscomex?",
        answer:
          "Não. Os controles aduaneiros e documentos do regime permanecem necessários.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · Decreto nº 6.759/2009",
        "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/decreto/d6759.htm",
        "Regulamento Aduaneiro",
      ),
      {
        label: "Siscomex · regimes aduaneiros",
        href: "https://www.gov.br/siscomex/pt-br/servicos/regimes-aduaneiros",
        reference: "Consultar Drawback e atos concessórios vigentes",
      },
    ],
  },
  {
    id: "incentivos-regionais",
    title: "Incentivos regionais",
    group: "Regionais",
    concept:
      "Regimes regionais podem conceder redução, isenção ou reinvestimento de IRPJ a projetos elegíveis localizados em áreas e setores definidos em lei.",
    objective:
      "Promover desenvolvimento regional por meio de projetos aprovados e sujeitos a condições de implantação e operação.",
    legalBasis:
      "Leis e atos específicos da Sudam, Sudene e demais programas; o Manual da ECF remete à legislação regional citada em cada subitem.",
    benefit:
      "No escopo do Manual da ECF Leiaute 12, há hipóteses descritas de redução de 75% do IRPJ calculado sobre o lucro da exploração para projetos aprovados até 31/12/2023, sob condições específicas.",
    eligibility:
      "Localização, setor prioritário, aprovação e protocolo do projeto, laudo e data de entrada em operação são elementos destacados pelo Manual.",
    criteria:
      "Confirme o prazo do projeto, a área, o setor prioritário, a capacidade instalada, o laudo e o período de fruição.",
    taxImpact:
      "A redução regional incide sobre o imposto e a parcela do lucro da exploração definida na norma; não generalize para todo o lucro ou outros tributos.",
    ecfImpact:
      "Os registros N600/N605/N610/N615 documentam lucro da exploração, contas, cálculo de redução/isenção e base de incentivos conforme o caso.",
    ecdImpact:
      "A ECD registra a atividade e os saldos contábeis usados na apuração; a elegibilidade regional é comprovada por atos externos à ECD.",
    records: [
      {
        label: "ECF · N610 — cálculo da isenção e redução do IRPJ",
        to: "/ecf/registros/N610",
      },
      {
        label: "ECF · N615 — base de cálculo dos incentivos",
        to: "/ecf/registros/N615",
      },
      { label: "ECF · N600 — lucro da exploração", to: "/ecf/registros/N600" },
      ...ecdRecords,
    ],
    example:
      "Um projeto regional aprovado confronta sua data de protocolo, setor, município, laudo e início de operação com o texto do Manual antes de calcular qualquer redução.",
    risks:
      "Usar aprovação fora do prazo, classificar setor não prioritário, aplicar o percentual a uma base incorreta ou ignorar mudanças de vigência.",
    questions: [
      {
        question:
          "A redução regional vale para qualquer empresa instalada na região?",
        answer:
          "Não. Projeto, setor prioritário, aprovação, laudo e demais requisitos precisam ser demonstrados.",
      },
      {
        question: "O Manual Leiaute 12 cobre todos os períodos futuros?",
        answer:
          "Não. O próprio Manual delimita seu escopo; consulte a legislação e o leiaute do período declarado.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · MP nº 2.199-14/2001",
        "https://www.planalto.gov.br/ccivil_03/mpv/2199-14.htm",
        "Incentivos regionais; conferir alterações e vigência",
      ),
      rfbNorms,
    ],
  },
  {
    id: "sudam",
    title: "SUDAM",
    group: "Regionais",
    concept:
      "A SUDAM administra instrumentos de desenvolvimento regional para projetos situados em sua área de atuação e enquadrados nas condições legais.",
    objective:
      "Promover implantação, ampliação, modernização ou diversificação de empreendimentos em setores prioritários.",
    legalBasis:
      "MP nº 2.199-14/2001, Lei nº 8.167/1991 e atos de regulamentação e aprovação do projeto.",
    benefit:
      "O Manual da ECF Leiaute 12 descreve, em seu escopo, redução de 75% do IRPJ sobre o lucro da exploração para certos projetos protocolizados e aprovados até 31/12/2023; há hipóteses e condições específicas.",
    eligibility:
      "A área da SUDAM, setor prioritário, projeto aprovado, laudo constitutivo e condições de capacidade produtiva devem ser examinados.",
    criteria:
      "Verifique data de aprovação e início da fruição, laudo, metas de capacidade e vigência legal para o período.",
    taxImpact:
      "O cálculo se vincula ao lucro da exploração e aos limites legais, não à totalidade automática do lucro contábil.",
    ecfImpact:
      "A apuração e informações de base relacionam-se aos registros N600, N605, N610 e N615, conforme o caso e o Manual.",
    ecdImpact:
      "A ECD documenta saldos contábeis e resultados do empreendimento; aprovação regional e cálculo do benefício são controles externos.",
    records: [
      {
        label: "ECF · N610 — cálculo da isenção e redução do IRPJ",
        to: "/ecf/registros/N610",
      },
      {
        label: "ECF · N615 — base de cálculo dos incentivos",
        to: "/ecf/registros/N615",
      },
      ...ecdRecords,
    ],
    example:
      "Uma indústria na área de atuação da SUDAM valida se o projeto aprovado e o laudo atendem ao período do incentivo antes de determinar lucro da exploração e redução.",
    risks:
      "Pressupor que localização basta, ignorar data limite ou aplicar redução fora da parcela e do prazo aprovados.",
    questions: [
      {
        question: "Toda empresa na Amazônia Legal tem redução de IRPJ?",
        answer:
          "Não. Área, atividade prioritária, aprovação e demais requisitos legais são determinantes.",
      },
      {
        question: "A redução de 75% é aplicável indefinidamente?",
        answer:
          "Não. O Manual delimita projetos e condições; valide a legislação vigente e o período de fruição.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · MP nº 2.199-14/2001",
        "https://www.planalto.gov.br/ccivil_03/mpv/2199-14.htm",
        "Incentivos regionais",
      ),
      planalto(
        "Planalto · Lei nº 8.167/1991",
        "https://www.planalto.gov.br/ccivil_03/leis/l8167.htm",
        "Fundos de desenvolvimento regional",
      ),
    ],
  },
  {
    id: "sudene",
    title: "SUDENE",
    group: "Regionais",
    concept:
      "A SUDENE administra instrumentos de desenvolvimento regional para projetos situados em sua área de atuação e enquadrados nas condições legais.",
    objective:
      "Promover implantação, ampliação, modernização ou diversificação de empreendimentos em setores prioritários.",
    legalBasis:
      "MP nº 2.199-14/2001, Lei nº 8.167/1991 e atos de regulamentação e aprovação do projeto.",
    benefit:
      "O Manual da ECF Leiaute 12 descreve, em seu escopo, redução de 75% do IRPJ sobre o lucro da exploração para certos projetos protocolizados e aprovados até 31/12/2023; há hipóteses e condições específicas.",
    eligibility:
      "A área da SUDENE, setor prioritário, projeto aprovado, laudo constitutivo e condições de capacidade produtiva devem ser examinados.",
    criteria:
      "Verifique data de aprovação e início da fruição, laudo, metas de capacidade e vigência legal para o período.",
    taxImpact:
      "O cálculo se vincula ao lucro da exploração e aos limites legais, não à totalidade automática do lucro contábil.",
    ecfImpact:
      "A apuração e informações de base relacionam-se aos registros N600, N605, N610 e N615, conforme o caso e o Manual.",
    ecdImpact:
      "A ECD documenta saldos contábeis e resultados do empreendimento; aprovação regional e cálculo do benefício são controles externos.",
    records: [
      {
        label: "ECF · N610 — cálculo da isenção e redução do IRPJ",
        to: "/ecf/registros/N610",
      },
      {
        label: "ECF · N615 — base de cálculo dos incentivos",
        to: "/ecf/registros/N615",
      },
      ...ecdRecords,
    ],
    example:
      "Uma unidade no Nordeste confere município, setor, ato de aprovação e laudo da SUDENE antes de incluir cálculo de redução na apuração do IRPJ.",
    risks:
      "Confundir área de atuação da agência com direito automático, usar projeto fora dos prazos ou não comprovar o lucro da exploração.",
    questions: [
      {
        question: "Toda empresa no Nordeste está habilitada?",
        answer:
          "Não. A elegibilidade depende do projeto, do setor, do local e dos requisitos legais e administrativos.",
      },
      {
        question: "Qual bloco da ECF contém o cálculo regional?",
        answer:
          "O Manual descreve registros de lucro da exploração e de cálculo de redução/isenção, incluindo N610 e N615, conforme aplicabilidade.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · MP nº 2.199-14/2001",
        "https://www.planalto.gov.br/ccivil_03/mpv/2199-14.htm",
        "Incentivos regionais",
      ),
      planalto(
        "Planalto · Lei nº 8.167/1991",
        "https://www.planalto.gov.br/ccivil_03/leis/l8167.htm",
        "Fundos de desenvolvimento regional",
      ),
    ],
  },
  {
    id: "lucro-presumido",
    title: "Lucro presumido e deduções de incentivos",
    group: "Outros temas",
    concept:
      "Regime de apuração do IRPJ e da CSLL com bases determinadas segundo regras e percentuais legais aplicáveis às receitas e atividades.",
    objective:
      "Distinguir a apuração pelo lucro presumido da apuração pelo lucro real e verificar quais deduções são legalmente permitidas.",
    legalBasis:
      "Legislação do IRPJ/CSLL, incluindo Lei nº 9.249/1995, Lei nº 9.430/1996 e IN RFB nº 1.700/2017, com alterações.",
    benefit:
      "A opção pelo regime não representa, por si, um incentivo fiscal. O tratamento depende das regras próprias do lucro presumido.",
    eligibility:
      "A opção depende dos limites e condições legais da pessoa jurídica no período.",
    criteria:
      "Verifique receitas, atividade, opção, limites, vedações e normas supervenientes antes da apuração.",
    taxImpact:
      "O Manual da ECF consultado informa que não são permitidas deduções a título de incentivo fiscal para o lucro presumido, citando a Lei nº 9.532/1997, art. 10; confirme a legislação vigente para o ano declarado.",
    ecfImpact:
      "A escrituração apresenta a apuração no Bloco P; não importe automaticamente deduções e controles próprios do lucro real.",
    ecdImpact:
      "A ECD mantém os livros contábeis e demonstrações; o regime presumido não altera a natureza do registro contábil.",
    records: [
      { label: "ECF · mapa do Bloco P", to: "/ecf/blocos/P" },
      { label: "ECF · simulador IRPJ e CSLL", to: "/simulador" },
      ...ecdRecords,
    ],
    example:
      "A empresa seleciona o regime presumido e confere a base legal antes de tentar deduzir valor de PAT ou outro incentivo do IRPJ.",
    risks:
      "Aplicar regras do lucro real à apuração presumida ou ignorar mudanças legislativas posteriores ao Manual consultado.",
    questions: [
      {
        question: "Lucro presumido é sinônimo de incentivo fiscal?",
        answer: "Não. É um regime de apuração com regras próprias.",
      },
      {
        question: "A ECF permite deduzir todo incentivo no Bloco P?",
        answer:
          "Não. Consulte a norma vigente e o Manual; a referência consultada registra restrição geral a deduções de incentivos no lucro presumido.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      rfbNorms,
      planalto(
        "Planalto · Lei nº 9.532/1997",
        "https://www.planalto.gov.br/ccivil_03/leis/l9532.htm",
        "Art. 10; verificar alterações",
      ),
    ],
  },
  {
    id: "programas-estaduais-icms",
    title: "Programas estaduais de ICMS",
    group: "Estaduais e municipais",
    concept:
      "Programas estaduais podem conceder tratamentos de ICMS segundo legislação de cada unidade federativa e regras nacionais de coordenação.",
    objective:
      "Identificar o ato estadual, o tipo de benefício e a compatibilidade com as regras aplicáveis.",
    legalBasis:
      "Constituição Federal, LC nº 87/1996, LC nº 24/1975, LC nº 160/2017 e legislação estadual específica.",
    benefit:
      "Pode assumir formas distintas, como crédito presumido, redução de base ou diferimento; não há benefício uniforme nacional.",
    eligibility:
      "Depende do estado, setor, estabelecimento, produto, operação, regime e cumprimento das condições do programa.",
    criteria:
      "Consulte a Sefaz e a legislação do estado; registre ato concessivo, período, escrituração estadual e documentos fiscais.",
    taxImpact:
      "O efeito primário é estadual. Reflexos em IRPJ/CSLL exigem análise separada conforme a legislação federal vigente.",
    ecfImpact:
      "Não há registro universal de programa estadual na ECF. Informe efeitos federais somente quando exigidos pela norma e pelo leiaute.",
    ecdImpact:
      "Registre o ICMS e seus créditos conforme os fatos, normas contábeis e documentos; reconcilie com EFD-ICMS/IPI e controles estaduais.",
    records: [
      { label: "ECF · mapa de blocos e registros", to: "/ecf/blocos" },
      ...ecdRecords,
    ],
    example:
      "Uma indústria recebe crédito presumido em um estado e documenta separadamente a apuração estadual e a avaliação de eventual reflexo federal.",
    risks:
      "Tratar regras de um estado como regra nacional ou transportar automaticamente o efeito do ICMS para a base do IRPJ.",
    questions: [
      {
        question: "A ECF substitui a EFD-ICMS/IPI?",
        answer:
          "Não. São escriturações distintas, com finalidades e regras próprias.",
      },
      {
        question: "O crédito de ICMS reduz automaticamente IRPJ/CSLL?",
        answer:
          "Não. O reflexo federal depende da legislação vigente e da situação concreta.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · LC nº 87/1996",
        "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp87.htm",
        "Normas gerais do ICMS",
      ),
      planalto(
        "Planalto · LC nº 24/1975",
        "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp24.htm",
        "Convênios de benefícios fiscais de ICMS",
      ),
    ],
  },
  {
    id: "creditos-presumidos",
    title: "Créditos presumidos",
    group: "Estaduais e municipais",
    concept:
      "Crédito presumido é técnica de apuração definida por legislação específica; o tributo, a base, o contribuinte e o efeito variam conforme a norma.",
    objective:
      "Identificar a origem e a natureza do crédito antes de reconhecer ou utilizar o valor.",
    legalBasis:
      "Não há base legal única. Consulte a lei e o regulamento do tributo e do ente competente.",
    benefit:
      "Pode reduzir o tributo a pagar ou substituir créditos calculados de outra forma, conforme a legislação.",
    eligibility:
      "Depende da operação, atividade, regime, documentação e condições do ato instituidor.",
    criteria:
      "Confirme vedação de cumulação, método de cálculo, estornos, prazo e escrituração fiscal própria.",
    taxImpact:
      "O crédito de ICMS não deve ser confundido com créditos de PIS/COFINS ou com benefício de IRPJ/CSLL.",
    ecfImpact:
      "A ECF não possui um registro universal de créditos presumidos; os efeitos federais devem ser demonstrados quando a norma aplicável assim exigir.",
    ecdImpact:
      "A ECD registra os valores contábeis e sua contrapartida; mantenha conciliação com a escrituração fiscal do tributo de origem.",
    records: [
      { label: "ECF · mapa de blocos e registros", to: "/ecf/blocos" },
      ...ecdRecords,
    ],
    example:
      "A empresa compara o crédito presumido previsto no regulamento estadual com os créditos ordinários e verifica se a norma permite acumulação.",
    risks:
      "Aplicar crédito de tributo ou jurisdição diferente, calcular sobre base errada ou usar benefício sem cumprir condições.",
    questions: [
      {
        question:
          "Todos os créditos presumidos recebem o mesmo tratamento contábil?",
        answer:
          "Não. O registro depende da substância da operação e das normas contábeis aplicáveis.",
      },
      {
        question: "Crédito presumido é sempre incentivo de IRPJ?",
        answer:
          "Não. A origem pode ser ICMS, PIS/COFINS ou outro tributo; o reflexo federal é uma análise própria.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · legislação federal",
        "https://www.planalto.gov.br/legislacao/",
        "A norma depende do tributo e do ente competente",
      ),
      rfbNorms,
    ],
  },
  {
    id: "incentivos-municipais",
    title: "Incentivos municipais",
    group: "Estaduais e municipais",
    concept:
      "Municípios podem instituir tratamentos relativos a tributos de sua competência, respeitados os limites constitucionais e legais.",
    objective:
      "Avaliar o incentivo local no município e estabelecimento corretos, sem presumir sua aplicação a outros entes.",
    legalBasis:
      "Constituição Federal, CTN, LC nº 116/2003 e lei municipal específica.",
    benefit:
      "Pode envolver ISS, IPTU ou outro tratamento municipal autorizado; forma e alcance variam localmente.",
    eligibility:
      "Depende da lei municipal, atividade, imóvel, cadastro, período e cumprimento das condições estabelecidas.",
    criteria:
      "Obtenha lei e ato concessivo, consulte a Fazenda municipal e confirme vigência e obrigações acessórias.",
    taxImpact:
      "O impacto primário é municipal; não se presume efeito sobre IRPJ/CSLL.",
    ecfImpact:
      "Não há campo universal da ECF para incentivos municipais. Declare eventual efeito federal somente quando exigido pela norma aplicável.",
    ecdImpact:
      "Registre tributos, créditos e efeitos contábeis conforme documentação, competência e política contábil.",
    records: [
      { label: "ECF · mapa de blocos e registros", to: "/ecf/blocos" },
      ...ecdRecords,
    ],
    example:
      "Uma prestadora de serviços recebe redução de ISS local e verifica separadamente a regra municipal e o tratamento contábil, sem presumir redução de IRPJ.",
    risks:
      "Usar regra de outro município, ignorar condições locais ou atribuir efeito federal sem fundamento legal.",
    questions: [
      {
        question:
          "Existe um cadastro nacional completo de incentivos municipais?",
        answer:
          "Não há uma regra única nesta plataforma; consulte o município e o ato específico.",
      },
      {
        question: "A redução de ISS muda automaticamente a ECF?",
        answer:
          "Não. A ECF só recebe informações exigidas pela legislação federal e pelo leiaute aplicável.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      planalto(
        "Planalto · LC nº 116/2003",
        "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm",
        "Normas gerais do ISS",
      ),
      planalto(
        "Planalto · CTN (Lei nº 5.172/1966)",
        "https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm",
        "Disposições gerais tributárias",
      ),
    ],
  },
  {
    id: "outras-modalidades",
    title: "Outras modalidades relevantes",
    group: "Outros temas",
    concept:
      "A ECF lista incentivos federais de diferentes naturezas, incluindo cultura, audiovisual, esporte, fundos de direitos, saúde e reciclagem.",
    objective:
      "Localizar a modalidade aplicável e seguir seus requisitos, limites e registros próprios.",
    legalBasis:
      "Cada modalidade tem legislação específica; o Manual da ECF apresenta remissões legais e orientações por item.",
    benefit:
      "Pode haver dedução do IRPJ devido, redução/isenção ou outro efeito, sempre sujeito a limites e condições da modalidade.",
    eligibility:
      "Depende da aprovação de projeto, entidade, destinatário, pagamento, período e regime tributário.",
    criteria:
      "Confirme autorização, comprovantes, limites individuais e coletivos, destinatário e preenchimento no leiaute vigente.",
    taxImpact:
      "O Manual alerta que diversas deduções são restritas ao lucro real e que limites não podem ser aplicados ao adicional do IRPJ.",
    ecfImpact:
      "O Registro Y730 identifica destinatários de deduções do IRPJ/CSLL para modalidades enumeradas pelo Manual, conforme sua hipótese.",
    ecdImpact:
      "Registre doações, patrocínios, contribuições ou custos conforme documentos e natureza contábil; a ECD não substitui a comprovação do projeto.",
    records: [
      {
        label: "ECF · Y730 — destinatários de deduções",
        to: "/ecf/registros/Y730",
      },
      { label: "ECF · N630 — apuração do IRPJ", to: "/ecf/registros/N630" },
      ...ecdRecords,
    ],
    example:
      "Uma empresa identifica uma doação a projeto aprovado e valida a modalidade, o recibo, o limite do imposto e a informação exigida no Y730.",
    risks:
      "Combinar limites incompatíveis, deduzir valor não utilizado, informar destinatário incorreto ou presumir que toda modalidade está vigente.",
    questions: [
      {
        question: "Todas as modalidades usam o mesmo percentual e limite?",
        answer:
          "Não. O Manual apresenta limites e condições distintos por modalidade.",
      },
      {
        question: "Todo pagamento a entidade pode ser deduzido do IRPJ?",
        answer:
          "Não. A dedução depende da lei, aprovação, documentação, regime e limites aplicáveis.",
      },
    ],
    sources: [
      ecfManual,
      ecdManual,
      rfbNorms,
      planalto(
        "Planalto · legislação federal",
        "https://www.planalto.gov.br/legislacao/",
        "Consultar o ato específico da modalidade",
      ),
    ],
  },
];
