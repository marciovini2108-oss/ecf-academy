import {
  calculatePresumedRegime,
  calculateRealRegime,
  type PresumedTaxInputs,
  type RealTaxInputs,
  type TaxExerciseConfig,
  type TaxSimulationResult,
} from "../../data/taxSimulator";

export type TaxRegime = "real" | "presumed";
export type FormValues = Record<string, string>;
export type SimulatorMonths = "1" | "2" | "3";

export type InputField = {
  name: keyof FormValues;
  label: string;
  hint?: string;
};

export type ParsedField = { field: InputField; value: number | null };

export const realFields: InputField[] = [
  {
    name: "profitBeforeTax",
    label: "Lucro antes do IRPJ e da CSLL (R$)",
    hint: "Use sinal negativo se o resultado contábil for prejuízo.",
  },
  { name: "additions", label: "Adições para o IRPJ (R$)" },
  { name: "exclusions", label: "Exclusões para o IRPJ (R$)" },
  {
    name: "priorTaxLoss",
    label: "Saldo de prejuízo fiscal de períodos anteriores (R$)",
  },
  {
    name: "priorCsllLoss",
    label: "Saldo de base negativa da CSLL de períodos anteriores (R$)",
  },
  { name: "incomeTaxWithheld", label: "IRPJ retido informado (R$)" },
  { name: "csllWithheld", label: "CSLL retida informada (R$)" },
];

export const csllAdjustmentFields: InputField[] = [
  { name: "csllAdditions", label: "Adições próprias da CSLL (R$)" },
  { name: "csllExclusions", label: "Exclusões próprias da CSLL (R$)" },
];

export const presumedFields: InputField[] = [
  {
    name: "commerceIndustryCargoRevenue",
    label: "Receita de comércio, indústria ou transporte de carga (R$)",
  },
  {
    name: "generalServicesRevenue",
    label: "Receita de serviços em geral (R$)",
  },
  {
    name: "otherTransportRevenue",
    label: "Receita de transporte, exceto de carga (R$)",
  },
  {
    name: "fuelResaleRevenue",
    label: "Receita de revenda de combustíveis (R$)",
  },
  {
    name: "financialIncome",
    label: "Rendimentos de aplicações financeiras (R$)",
  },
  { name: "otherIncome", label: "Demais receitas e ganhos de capital (R$)" },
  { name: "incomeTaxWithheld", label: "IRPJ retido informado (R$)" },
  { name: "csllWithheld", label: "CSLL retida informada (R$)" },
];

export const realExample: FormValues = {
  profitBeforeTax: "189.000,00",
  additions: "0,00",
  exclusions: "5.000,00",
  priorTaxLoss: "66.000,00",
  priorCsllLoss: "66.000,00",
  csllAdditions: "0,00",
  csllExclusions: "5.000,00",
  incomeTaxWithheld: "0,00",
  csllWithheld: "0,00",
};

export const presumedExample: FormValues = {
  commerceIndustryCargoRevenue: "400.000,00",
  generalServicesRevenue: "70.000,00",
  otherTransportRevenue: "0,00",
  fuelResaleRevenue: "0,00",
  financialIncome: "8.000,00",
  otherIncome: "0,00",
  incomeTaxWithheld: "1.200,00",
  csllWithheld: "0,00",
  profitBeforeTax: "0,00",
  additions: "0,00",
  exclusions: "0,00",
  priorTaxLoss: "0,00",
  priorCsllLoss: "0,00",
  csllAdditions: "0,00",
  csllExclusions: "0,00",
};

export const initialValues: FormValues = Object.fromEntries(
  Object.keys({ ...realExample, ...presumedExample }).map((key) => [
    key,
    "0,00",
  ]),
);

const moneyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatCents(cents: number) {
  return moneyFormatter.format(cents / 100);
}

export function parseBrazilianMoney(value: string): number | null {
  const trimmed = value.trim().replace(/\s/g, "");
  if (!trimmed) return 0;

  let normalized = trimmed;
  if (trimmed.includes(",")) {
    normalized = trimmed.replace(/\./g, "").replace(",", ".");
  } else if (trimmed.includes(".")) {
    const groups = trimmed.split(".");
    const lastGroup = groups[groups.length - 1] ?? "";
    normalized = lastGroup.length === 3 ? trimmed.replace(/\./g, "") : trimmed;
  }

  if (!/^-?\d+(?:\.\d{0,2})?$/.test(normalized)) return null;
  const amount = Number(normalized);
  if (!Number.isFinite(amount)) return null;
  const cents = Math.round(amount * 100);
  return Number.isSafeInteger(cents) && Math.abs(cents) <= 10_000_000_000_000
    ? cents
    : null;
}

export function calculateSimulation({
  regime,
  parsedFields,
  months,
  sameAdjustments,
  exercise,
}: {
  regime: TaxRegime;
  parsedFields: ParsedField[];
  months: SimulatorMonths;
  sameAdjustments: boolean;
  exercise: TaxExerciseConfig;
}): TaxSimulationResult | null {
  if (parsedFields.some((item) => item.value === null)) return null;
  const parsed = parsedFields.reduce<Record<string, number>>(
    (accumulator, { field, value }) => {
      if (value !== null) accumulator[field.name] = value;
      return accumulator;
    },
    {},
  );
  const selectedMonths = Number(months) as 1 | 2 | 3;

  if (regime === "real") {
    const inputs: RealTaxInputs = {
      profitBeforeTax: parsed.profitBeforeTax,
      additions: parsed.additions,
      exclusions: parsed.exclusions,
      priorTaxLoss: parsed.priorTaxLoss,
      priorCsllLoss: parsed.priorCsllLoss,
      csllAdditions: sameAdjustments ? parsed.additions : parsed.csllAdditions,
      csllExclusions: sameAdjustments
        ? parsed.exclusions
        : parsed.csllExclusions,
      incomeTaxWithheld: parsed.incomeTaxWithheld,
      csllWithheld: parsed.csllWithheld,
      months: selectedMonths,
    };
    return calculateRealRegime(inputs, exercise.rules);
  }

  const inputs: PresumedTaxInputs = {
    commerceIndustryCargoRevenue: parsed.commerceIndustryCargoRevenue,
    generalServicesRevenue: parsed.generalServicesRevenue,
    otherTransportRevenue: parsed.otherTransportRevenue,
    fuelResaleRevenue: parsed.fuelResaleRevenue,
    financialIncome: parsed.financialIncome,
    otherIncome: parsed.otherIncome,
    incomeTaxWithheld: parsed.incomeTaxWithheld,
    csllWithheld: parsed.csllWithheld,
    months: selectedMonths,
  };
  return calculatePresumedRegime(inputs, exercise.rules);
}
