import type { ChangeEvent, FormEvent } from "react";
import {
  taxExercises,
  type TaxExerciseYear,
} from "../../data/taxSimulator";
import type {
  FormValues,
  InputField,
  ParsedField,
  SimulatorMonths,
  TaxRegime,
} from "./simulatorModel";

type SimulatorFormProps = {
  regime: TaxRegime;
  exerciseYear: TaxExerciseYear;
  months: SimulatorMonths;
  sameAdjustments: boolean;
  fields: InputField[];
  values: FormValues;
  parsedFields: ParsedField[];
  hasInvalidFields: boolean;
  onSelectRegime: (regime: TaxRegime) => void;
  onExerciseYearChange: (year: TaxExerciseYear) => void;
  onMonthsChange: (months: SimulatorMonths) => void;
  onSameAdjustmentsChange: (checked: boolean) => void;
  onFieldChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onUseExample: () => void;
  onClear: () => void;
};

export function SimulatorForm({
  regime,
  exerciseYear,
  months,
  sameAdjustments,
  fields,
  values,
  parsedFields,
  hasInvalidFields,
  onSelectRegime,
  onExerciseYearChange,
  onMonthsChange,
  onSameAdjustmentsChange,
  onFieldChange,
  onUseExample,
  onClear,
}: SimulatorFormProps) {
  return (
    <section className="simulator-form-panel" aria-label="Dados para cálculo">
      <form
        onSubmit={(event: FormEvent<HTMLFormElement>) => event.preventDefault()}
      >
        <fieldset className="simulator-regime">
          <legend>1. Regime tributário</legend>
          <label>
            <input
              type="radio"
              name="regime"
              checked={regime === "real"}
              onChange={() => onSelectRegime("real")}
            />
            Lucro Real
          </label>
          <label>
            <input
              type="radio"
              name="regime"
              checked={regime === "presumed"}
              onChange={() => onSelectRegime("presumed")}
            />
            Lucro Presumido
          </label>
        </fieldset>

        <fieldset className="simulator-context-fields">
          <legend>2. Período de referência</legend>
          <label className="simulator-field">
            <span>Exercício</span>
            <select
              value={exerciseYear}
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (value === "2024" || value === "2025" || value === "2026")
                  onExerciseYearChange(value);
              }}
            >
              {Object.values(taxExercises).map((item) => (
                <option key={item.year} value={item.year}>
                  {item.year}
                </option>
              ))}
            </select>
          </label>

          <label className="simulator-field">
            <span>Meses do período</span>
            <select
              value={months}
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (value === "1" || value === "2" || value === "3")
                  onMonthsChange(value);
              }}
            >
              <option value="1">1 mês</option>
              <option value="2">2 meses</option>
              <option value="3">3 meses</option>
            </select>
          </label>
        </fieldset>

        {regime === "real" && (
          <label className="simulator-checkbox">
            <input
              type="checkbox"
              checked={sameAdjustments}
              onChange={(event) => onSameAdjustmentsChange(event.target.checked)}
            />
            Usar as mesmas adições e exclusões para CSLL
          </label>
        )}

        <fieldset className="simulator-values">
          <legend>3. Informações para o cálculo</legend>
          <div className="simulator-input-grid">
            {fields.map((field) => (
              <label className="simulator-field" key={field.name}>
                <span>{field.label}</span>
                <input
                  type="text"
                  name={field.name}
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="0,00"
                  value={values[field.name] ?? ""}
                  onChange={onFieldChange}
                  aria-invalid={
                    parsedFields.find((item) => item.field.name === field.name)
                      ?.value === null
                  }
                />
                {field.hint && <small>{field.hint}</small>}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="simulator-actions">
          <button type="submit" disabled={hasInvalidFields}>
            Atualizar resultado
          </button>
          <button type="button" className="secondary" onClick={onUseExample}>
            Usar exemplo
          </button>
          <button type="button" className="secondary" onClick={onClear}>
            Limpar
          </button>
        </div>
        {hasInvalidFields && (
          <p className="simulator-input-error" role="alert">
            Confira os campos destacados. Use valores numéricos com até duas casas
            decimais e limite de R$ 100 bilhões por campo.
          </p>
        )}
      </form>
    </section>
  );
}
