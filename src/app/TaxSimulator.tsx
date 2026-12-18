import { useMemo, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { taxExercises, type TaxExerciseYear } from "../data/taxSimulator";
import { ReviewStatusBadge } from "./ReviewStatusBadge";
import { ExerciseContext } from "./taxSimulator/ExerciseContext";
import { SimulatorEducation } from "./taxSimulator/SimulatorEducation";
import { SimulatorForm } from "./taxSimulator/SimulatorForm";
import { SimulatorResults } from "./taxSimulator/SimulatorResults";
import {
  calculateSimulation,
  csllAdjustmentFields,
  initialValues,
  parseBrazilianMoney,
  presumedExample,
  presumedFields,
  realExample,
  realFields,
  type FormValues,
  type SimulatorMonths,
  type TaxRegime,
} from "./taxSimulator/simulatorModel";

export function SimulatorsPage() {
  return (
    <div className="ecd-page simulator-catalog-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Consulta e ferramentas</p>
        <h1>Simuladores</h1>
        <p>
          Ferramentas didáticas para cálculo e conferência de campos.
        </p>
        <div className="ecd-statuses">
          <ReviewStatusBadge status="in_review" />
        </div>
      </header>
      <div className="simulator-catalog-heading">
        <h2>Escolha uma ferramenta</h2>
        <span>2 simuladores disponíveis</span>
      </div>
      <section
        className="simulator-catalog"
        aria-label="Catálogo de simuladores disponíveis"
      >
        <article className="simulator-catalog-card">
          <div>
            <p className="eyebrow">ECF · IRPJ e CSLL</p>
            <h2>Simulador de IRPJ e CSLL</h2>
            <p>
              Estimativa didática para cenários simplificados de Lucro Real e
              Lucro Presumido, com memória de cálculo.
            </p>
          </div>
          <dl>
            <div>
              <dt>Objetivo</dt>
              <dd>
                Demonstrar bases e tributos estimados a partir dos dados
                informados.
              </dd>
            </div>
            <div>
              <dt>Relação com a ECF</dt>
              <dd>
                Conecta os conceitos de apuração fiscal aos registros
                pertinentes; não gera nem valida uma escrituração.
              </dd>
            </div>
            <div>
              <dt>Relação com a ECD</dt>
              <dd>
                Os dados contábeis podem subsidiar a análise, mas a ferramenta
                não importa nem valida arquivos ECD.
              </dd>
            </div>
            <div>
              <dt>Escopo</dt>
              <dd>
                Exercícios de referência de 2024 a 2026; o cálculo usa premissas
                gerais e informa suas limitações.
              </dd>
            </div>
          </dl>
          <Link className="ecd-text-link" to="/simulador">
            Abrir simulador e memória de cálculo{" "}
            <span aria-hidden="true">→</span>
          </Link>
        </article>
        <article className="simulator-catalog-card">
          <div>
            <p className="eyebrow">ECF + ECD · leiaute</p>
            <h2>Simulador didático de preenchimento</h2>
            <p>
              Exercício interativo para conferir a presença de campos marcados
              como obrigatórios no Manual.
            </p>
          </div>
          <dl>
            <div>
              <dt>Objetivo</dt>
              <dd>
                Identificar campos sem valor em um exemplo local, usando os
                indicadores extraídos do registro selecionado.
              </dd>
            </div>
            <div>
              <dt>Relação com a ECF</dt>
              <dd>
                Consulta os campos do registro da ECF escolhido e aponta somente
                valores vazios.
              </dd>
            </div>
            <div>
              <dt>Relação com a ECD</dt>
              <dd>
                Permite repetir o exercício com os registros catalogados da ECD.
              </dd>
            </div>
            <div>
              <dt>Escopo</dt>
              <dd>
                Não interpreta regras condicionais nem substitui o PVA; os dados
                digitados não são salvos.
              </dd>
            </div>
          </dl>
          <Link className="ecd-text-link" to="/simulador-registro">
            Abrir exercício de preenchimento <span aria-hidden="true">→</span>
          </Link>
        </article>
      </section>
      <p className="registry-source-note">
        Os resultados são educacionais e não substituem a legislação vigente, os
        manuais oficiais ou a revisão de um profissional habilitado.
      </p>
    </div>
  );
}

export function TaxSimulator() {
  const [regime, setRegime] = useState<TaxRegime>("real");
  const [exerciseYear, setExerciseYear] = useState<TaxExerciseYear>("2025");
  const [sameAdjustments, setSameAdjustments] = useState(true);
  const [months, setMonths] = useState<SimulatorMonths>("3");
  const [values, setValues] = useState<FormValues>(realExample);
  const fields = useMemo(
    () =>
      regime === "real"
        ? [...realFields, ...(!sameAdjustments ? csllAdjustmentFields : [])]
        : presumedFields,
    [regime, sameAdjustments],
  );

  const parsedFields = useMemo(
    () =>
      fields.map((field) => ({
        field,
        value: parseBrazilianMoney(values[field.name] ?? ""),
      })),
    [fields, values],
  );
  const hasInvalidFields = parsedFields.some((item) => item.value === null);
  const exercise = taxExercises[exerciseYear];
  const result = useMemo(
    () =>
      calculateSimulation({
        regime,
        parsedFields,
        months,
        sameAdjustments,
        exercise,
      }),
    [exercise, months, parsedFields, regime, sameAdjustments],
  );

  function updateField(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.currentTarget;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function selectRegime(nextRegime: TaxRegime) {
    setRegime(nextRegime);
    setValues(nextRegime === "real" ? realExample : presumedExample);
  }

  function useExample() {
    setValues(regime === "real" ? realExample : presumedExample);
    setMonths("3");
    setSameAdjustments(true);
  }

  function clearForm() {
    setValues(initialValues);
    setMonths("3");
    setSameAdjustments(true);
  }

  return (
    <div className="ecd-page simulator-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Aplicação prática</p>
        <h1>Simulador de IRPJ e CSLL</h1>
        <p>
          Compare a memória de cálculo de cenários didáticos por exercício de
          referência.
        </p>
        <div className="ecd-statuses" aria-label="Escopo do simulador">
          <ReviewStatusBadge status="in_review" />
          <span className="ecd-status">
            Simulação didática · exercício selecionável
          </span>
          <span className="ecd-status">
            Confirme parâmetros e legislação aplicáveis
          </span>
        </div>
      </header>

      <div className="registry-notice">
        <strong>Limites do cálculo</strong>
        <p>
          Ferramenta didática. Não cobre estimativas mensais, incentivos,
          atividade rural, regimes especiais, instituições financeiras,
          adicional de CSLL ou regras específicas da atividade e do período.
          Confirme a apuração e as tabelas aplicáveis antes de usar em uma
          escrituração.
        </p>
      </div>

      <ExerciseContext exercise={exercise} />

      <div className="simulator-layout">
        <SimulatorForm
          regime={regime}
          exerciseYear={exerciseYear}
          months={months}
          sameAdjustments={sameAdjustments}
          fields={fields}
          values={values}
          parsedFields={parsedFields}
          hasInvalidFields={hasInvalidFields}
          onSelectRegime={selectRegime}
          onExerciseYearChange={setExerciseYear}
          onMonthsChange={setMonths}
          onSameAdjustmentsChange={setSameAdjustments}
          onFieldChange={updateField}
          onUseExample={useExample}
          onClear={clearForm}
        />
        <SimulatorResults regime={regime} result={result} />
      </div>

      <SimulatorEducation regime={regime} />

      <details className="simulator-legal">
        <summary>Limites de uso e validação</summary>
        <p>
          As fórmulas reproduzem apenas cenários simples e gerais. Não
          substituem a legislação consolidada vigente, as regras do PVA, a
          validação da escrituração nem a revisão por profissional habilitado.
        </p>
      </details>
    </div>
  );
}
