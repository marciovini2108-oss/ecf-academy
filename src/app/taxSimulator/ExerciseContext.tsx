import type { TaxExerciseConfig } from "../../data/taxSimulator";
import { ExternalLink } from "../ExternalLink";

export function ExerciseContext({ exercise }: { exercise: TaxExerciseConfig }) {
  return (
    <section
      className="simulator-exercise-context"
      aria-labelledby="simulator-exercise-heading"
    >
      <div>
        <p className="eyebrow">Exercício de referência</p>
        <h2 id="simulator-exercise-heading">{exercise.period}</h2>
        <p>{exercise.validity}</p>
        <p>{exercise.scope}</p>
      </div>
      <div>
        <h3>Premissas gerais do modelo</h3>
        <ul>
          <li>
            IRPJ: {exercise.rules.irpjRate}% e adicional de{" "}
            {exercise.rules.irpjAdditionalRate}% sobre a parcela acima de R${" "}
            {(exercise.rules.irpjAdditionalMonthlyLimitCents / 100).toLocaleString(
              "pt-BR",
              { minimumFractionDigits: 2 },
            )}{" "}
            por mês.
          </li>
          <li>CSLL: alíquota geral de {exercise.rules.csllRate}%.</li>
          <li>
            Compensação limitada a {exercise.rules.lossCompensationLimitPercent}
            % da base positiva no exemplo de Lucro Real.
          </li>
          <li>
            Percentuais do Lucro Presumido variam por categoria de receita e
            estão demonstrados na memória de cálculo.
          </li>
        </ul>
      </div>
      <details className="simulator-legal">
        <summary>Fontes oficiais consultadas para as premissas gerais</summary>
        <ul>
          {exercise.sources.map((source) => (
            <li key={source.href}>
              <ExternalLink href={source.href}>{source.label}</ExternalLink>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
