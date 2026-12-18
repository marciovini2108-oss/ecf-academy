export type RealTaxInputs = {
  profitBeforeTax: number;
  additions: number;
  exclusions: number;
  priorTaxLoss: number;
  priorCsllLoss: number;
  csllAdditions: number;
  csllExclusions: number;
  incomeTaxWithheld: number;
  csllWithheld: number;
  months: 1 | 2 | 3;
};

export type PresumedTaxInputs = {
  commerceIndustryCargoRevenue: number;
  generalServicesRevenue: number;
  otherTransportRevenue: number;
  fuelResaleRevenue: number;
  financialIncome: number;
  otherIncome: number;
  incomeTaxWithheld: number;
  csllWithheld: number;
  months: 1 | 2 | 3;
};

export type TaxCalculationLine = {
  label: string;
  amount: number;
  formula: string;
};

export type TaxSimulationResult = {
  irpj: number;
  csll: number;
  irpjBaseLines: TaxCalculationLine[];
  csllBaseLines: TaxCalculationLine[];
  irpjTaxLines: TaxCalculationLine[];
  csllTaxLines: TaxCalculationLine[];
  carryForwardLines: TaxCalculationLine[];
};

export type TaxExerciseYear = "2024" | "2025" | "2026";

export type TaxCalculationRules = {
  irpjRate: number;
  irpjAdditionalRate: number;
  irpjAdditionalMonthlyLimitCents: number;
  csllRate: number;
  lossCompensationLimitPercent: number;
  presumedBasePercentages: {
    irpj: {
      commerce: number;
      services: number;
      otherTransport: number;
      fuel: number;
    };
    csll: {
      commerce: number;
      services: number;
      otherTransport: number;
      fuel: number;
    };
  };
};

export type TaxExerciseConfig = {
  year: TaxExerciseYear;
  period: string;
  validity: string;
  scope: string;
  rules: TaxCalculationRules;
  sources: Array<{ label: string; href: string }>;
};

const generalRules: TaxCalculationRules = {
  irpjRate: 15,
  irpjAdditionalRate: 10,
  irpjAdditionalMonthlyLimitCents: 2_000_000,
  csllRate: 9,
  lossCompensationLimitPercent: 30,
  presumedBasePercentages: {
    irpj: { commerce: 8, services: 32, otherTransport: 16, fuel: 1.6 },
    csll: { commerce: 12, services: 32, otherTransport: 12, fuel: 12 },
  },
};

const commonSources = [
  {
    label: "Lei nº 9.249/1995 · IRPJ e lucro presumido",
    href: "https://www.planalto.gov.br/ccivil_03/leis/l9249.htm",
  },
  {
    label: "Lei nº 7.689/1988 · CSLL",
    href: "https://www.planalto.gov.br/ccivil_03/leis/l7689.htm",
  },
  {
    label: "Lei nº 9.065/1995 · compensação",
    href: "https://www.planalto.gov.br/ccivil_03/leis/l9065.htm",
  },
  {
    label: "IN RFB nº 1.700/2017 · normas gerais",
    href: "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/81268",
  },
  {
    label: "Portal SPED · documentos técnicos da ECF",
    href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecf/manuais-e-documentos-tecnicos",
  },
];

function createExercise(year: TaxExerciseYear): TaxExerciseConfig {
  return {
    year,
    period: `Ano-calendário ${year}`,
    validity: `Referência temporal: 01/01/${year} a 31/12/${year}.`,
    scope:
      "O seletor identifica o exercício, mas os períodos disponíveis usam o mesmo conjunto de premissas gerais, sem regras anuais diferenciadas. Não substitui a conferência da legislação vigente, de regimes especiais, incentivos, atividade ou situação da pessoa jurídica.",
    rules: generalRules,
    sources: commonSources,
  };
}

export const taxExercises: Record<TaxExerciseYear, TaxExerciseConfig> = {
  "2024": createExercise("2024"),
  "2025": createExercise("2025"),
  "2026": createExercise("2026"),
};

function currency(cents: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents / 100);
}

function percentageOf(cents: number, percent: number) {
  return Math.round((cents * percent) / 100);
}

function nonnegative(cents: number) {
  return Math.max(0, cents);
}

function calculateTaxDue(
  base: number,
  months: number,
  withheld: number,
  rate: number,
  rules: TaxCalculationRules,
  includesAdditional = false,
) {
  const normal = percentageOf(base, rate);
  const additionalLimit = rules.irpjAdditionalMonthlyLimitCents * months;
  const additionalBase = includesAdditional
    ? Math.max(0, base - additionalLimit)
    : 0;
  const additional = percentageOf(additionalBase, rules.irpjAdditionalRate);
  const gross = normal + additional;

  return {
    normal,
    additionalLimit,
    additionalBase,
    additional,
    gross,
    withheld,
    net: gross - withheld,
  };
}

function calculateAdjustedBase(
  bookProfit: number,
  additions: number,
  exclusions: number,
  priorLoss: number,
  compensationLimitPercent: number,
) {
  const beforeCompensation = bookProfit + additions - exclusions;
  const positiveBase = nonnegative(beforeCompensation);
  const compensationLimit = percentageOf(
    positiveBase,
    compensationLimitPercent,
  );
  const lossUsed = Math.min(nonnegative(priorLoss), compensationLimit);
  const taxableBase = nonnegative(beforeCompensation - lossUsed);
  const currentNegativeBase = nonnegative(-beforeCompensation);
  const remainingLoss = nonnegative(priorLoss - lossUsed) + currentNegativeBase;

  return {
    beforeCompensation,
    compensationLimit,
    lossUsed,
    taxableBase,
    remainingLoss,
  };
}

export function calculateRealRegime(
  inputs: RealTaxInputs,
  rules: TaxCalculationRules = generalRules,
): TaxSimulationResult {
  const irpjBase = calculateAdjustedBase(
    inputs.profitBeforeTax,
    inputs.additions,
    inputs.exclusions,
    inputs.priorTaxLoss,
    rules.lossCompensationLimitPercent,
  );
  const csllBase = calculateAdjustedBase(
    inputs.profitBeforeTax,
    inputs.csllAdditions,
    inputs.csllExclusions,
    inputs.priorCsllLoss,
    rules.lossCompensationLimitPercent,
  );
  const irpjTax = calculateTaxDue(
    irpjBase.taxableBase,
    inputs.months,
    inputs.incomeTaxWithheld,
    rules.irpjRate,
    rules,
    true,
  );
  const csllTax = calculateTaxDue(
    csllBase.taxableBase,
    inputs.months,
    inputs.csllWithheld,
    rules.csllRate,
    rules,
  );

  return {
    irpj: irpjTax.net,
    csll: csllTax.net,
    irpjBaseLines: [
      {
        label: "Lucro real antes da compensação",
        amount: irpjBase.beforeCompensation,
        formula: `${currency(inputs.profitBeforeTax)} + ${currency(inputs.additions)} - ${currency(inputs.exclusions)}`,
      },
      {
        label: "Limite de compensação do período",
        amount: irpjBase.compensationLimit,
        formula: `${rules.lossCompensationLimitPercent}% de ${currency(nonnegative(irpjBase.beforeCompensation))}`,
      },
      {
        label: "Prejuízo fiscal compensado",
        amount: irpjBase.lossUsed,
        formula: `menor entre saldo de ${currency(inputs.priorTaxLoss)} e limite de ${currency(irpjBase.compensationLimit)}`,
      },
      {
        label: "Base do IRPJ após compensação",
        amount: irpjBase.taxableBase,
        formula: `${currency(nonnegative(irpjBase.beforeCompensation))} - ${currency(irpjBase.lossUsed)}`,
      },
    ],
    csllBaseLines: [
      {
        label: "Base da CSLL antes da compensação",
        amount: csllBase.beforeCompensation,
        formula: `${currency(inputs.profitBeforeTax)} + ${currency(inputs.csllAdditions)} - ${currency(inputs.csllExclusions)}`,
      },
      {
        label: "Limite de compensação da base negativa",
        amount: csllBase.compensationLimit,
        formula: `${rules.lossCompensationLimitPercent}% de ${currency(nonnegative(csllBase.beforeCompensation))}`,
      },
      {
        label: "Base negativa compensada",
        amount: csllBase.lossUsed,
        formula: `menor entre saldo de ${currency(inputs.priorCsllLoss)} e limite de ${currency(csllBase.compensationLimit)}`,
      },
      {
        label: "Base da CSLL após compensação",
        amount: csllBase.taxableBase,
        formula: `${currency(nonnegative(csllBase.beforeCompensation))} - ${currency(csllBase.lossUsed)}`,
      },
    ],
    irpjTaxLines: [
      {
        label: "IRPJ à alíquota normal",
        amount: irpjTax.normal,
        formula: `${currency(irpjBase.taxableBase)} × ${rules.irpjRate}%`,
      },
      {
        label: "Limite do adicional no período",
        amount: irpjTax.additionalLimit,
        formula: `R$ ${(rules.irpjAdditionalMonthlyLimitCents / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2 })} × ${inputs.months} mês(es)`,
      },
      {
        label: "Adicional do IRPJ",
        amount: irpjTax.additional,
        formula: `${rules.irpjAdditionalRate}% de ${currency(irpjTax.additionalBase)}`,
      },
      {
        label: "IRPJ calculado",
        amount: irpjTax.gross,
        formula: `${currency(irpjTax.normal)} + ${currency(irpjTax.additional)}`,
      },
      {
        label: "IRPJ retido informado",
        amount: irpjTax.withheld,
        formula: "Valor informado",
      },
      {
        label: "IRPJ líquido após retenções",
        amount: irpjTax.net,
        formula: `${currency(irpjTax.gross)} - ${currency(irpjTax.withheld)}`,
      },
    ],
    csllTaxLines: [
      {
        label: "CSLL do período",
        amount: csllTax.normal,
        formula: `${currency(csllBase.taxableBase)} × ${rules.csllRate}%`,
      },
      {
        label: "CSLL retida informada",
        amount: csllTax.withheld,
        formula: "Valor informado",
      },
      {
        label: "CSLL líquida após retenções",
        amount: csllTax.net,
        formula: `${currency(csllTax.gross)} - ${currency(csllTax.withheld)}`,
      },
    ],
    carryForwardLines: [
      {
        label: "Saldo estimado de prejuízo fiscal",
        amount: irpjBase.remainingLoss,
        formula:
          "Saldo anterior não utilizado + base negativa do período, se houver",
      },
      {
        label: "Saldo estimado de base negativa da CSLL",
        amount: csllBase.remainingLoss,
        formula:
          "Saldo anterior não utilizado + base negativa do período, se houver",
      },
    ],
  };
}

function presumedBase(
  inputs: PresumedTaxInputs,
  kind: "irpj" | "csll",
  rules: TaxCalculationRules,
) {
  const rates = rules.presumedBasePercentages[kind];
  const commerce = percentageOf(
    inputs.commerceIndustryCargoRevenue,
    rates.commerce,
  );
  const services = percentageOf(inputs.generalServicesRevenue, rates.services);
  const otherTransport = percentageOf(
    inputs.otherTransportRevenue,
    rates.otherTransport,
  );
  const fuel = percentageOf(inputs.fuelResaleRevenue, rates.fuel);
  const base =
    commerce +
    services +
    otherTransport +
    fuel +
    inputs.financialIncome +
    inputs.otherIncome;

  return {
    commerce,
    services,
    otherTransport,
    fuel,
    extra: inputs.financialIncome + inputs.otherIncome,
    base,
    rates,
  };
}

export function calculatePresumedRegime(
  inputs: PresumedTaxInputs,
  rules: TaxCalculationRules = generalRules,
): TaxSimulationResult {
  const irpjBase = presumedBase(inputs, "irpj", rules);
  const csllBase = presumedBase(inputs, "csll", rules);
  const irpjTax = calculateTaxDue(
    irpjBase.base,
    inputs.months,
    inputs.incomeTaxWithheld,
    rules.irpjRate,
    rules,
    true,
  );
  const csllTax = calculateTaxDue(
    csllBase.base,
    inputs.months,
    inputs.csllWithheld,
    rules.csllRate,
    rules,
  );

  function baseLines(
    base: ReturnType<typeof presumedBase>,
    taxName: string,
  ): TaxCalculationLine[] {
    return [
      {
        label: "Receita de comércio, indústria e transporte de carga",
        amount: base.commerce,
        formula: `${currency(inputs.commerceIndustryCargoRevenue)} × ${base.rates.commerce}%`,
      },
      {
        label: "Receita de serviços em geral",
        amount: base.services,
        formula: `${currency(inputs.generalServicesRevenue)} × ${base.rates.services}%`,
      },
      {
        label: "Receita de transporte, exceto de carga",
        amount: base.otherTransport,
        formula: `${currency(inputs.otherTransportRevenue)} × ${base.rates.otherTransport}%`,
      },
      {
        label: "Receita de revenda de combustíveis",
        amount: base.fuel,
        formula: `${currency(inputs.fuelResaleRevenue)} × ${base.rates.fuel}%`,
      },
      {
        label: "Demais receitas e rendimentos informados",
        amount: base.extra,
        formula: `${currency(inputs.financialIncome)} + ${currency(inputs.otherIncome)}`,
      },
      {
        label: `Base de cálculo do ${taxName}`,
        amount: base.base,
        formula: "Soma das parcelas acima",
      },
    ];
  }

  return {
    irpj: irpjTax.net,
    csll: csllTax.net,
    irpjBaseLines: baseLines(irpjBase, "IRPJ"),
    csllBaseLines: baseLines(csllBase, "CSLL"),
    irpjTaxLines: [
      {
        label: "IRPJ à alíquota normal",
        amount: irpjTax.normal,
        formula: `${currency(irpjBase.base)} × ${rules.irpjRate}%`,
      },
      {
        label: "Limite do adicional no período",
        amount: irpjTax.additionalLimit,
        formula: `R$ ${(rules.irpjAdditionalMonthlyLimitCents / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2 })} × ${inputs.months} mês(es)`,
      },
      {
        label: "Adicional do IRPJ",
        amount: irpjTax.additional,
        formula: `${rules.irpjAdditionalRate}% de ${currency(irpjTax.additionalBase)}`,
      },
      {
        label: "IRPJ calculado",
        amount: irpjTax.gross,
        formula: `${currency(irpjTax.normal)} + ${currency(irpjTax.additional)}`,
      },
      {
        label: "IRPJ retido informado",
        amount: irpjTax.withheld,
        formula: "Valor informado",
      },
      {
        label: "IRPJ líquido após retenções",
        amount: irpjTax.net,
        formula: `${currency(irpjTax.gross)} - ${currency(irpjTax.withheld)}`,
      },
    ],
    csllTaxLines: [
      {
        label: "CSLL do período",
        amount: csllTax.normal,
        formula: `${currency(csllBase.base)} × ${rules.csllRate}%`,
      },
      {
        label: "CSLL retida informada",
        amount: csllTax.withheld,
        formula: "Valor informado",
      },
      {
        label: "CSLL líquida após retenções",
        amount: csllTax.net,
        formula: `${currency(csllTax.gross)} - ${currency(csllTax.withheld)}`,
      },
    ],
    carryForwardLines: [],
  };
}
