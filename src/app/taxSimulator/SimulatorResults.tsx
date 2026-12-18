import { useState } from "react";
import type { TaxSimulationResult } from "../../data/taxSimulator";
import { CalculationLines } from "./CalculationLines";
import { formatCents, type TaxRegime } from "./simulatorModel";

function ResultBreakdown({
  regime,
  result,
}: {
  regime: TaxRegime;
  result: TaxSimulationResult;
}) {
  return (
    <>
      <details className="simulator-breakdown" open>
        <summary>
          {regime === "real"
            ? "Base do IRPJ · Lucro Real"
            : "Base do IRPJ · Lucro Presumido"}
        </summary>
        <CalculationLines lines={result.irpjBaseLines} />
      </details>
      {regime === "real" && (
        <details className="simulator-breakdown">
          <summary>Base da CSLL · Lucro Real</summary>
          <CalculationLines lines={result.csllBaseLines} />
        </details>
      )}
      {regime === "presumed" && (
        <details className="simulator-breakdown">
          <summary>Base da CSLL · Lucro Presumido</summary>
          <CalculationLines lines={result.csllBaseLines} />
        </details>
      )}
      <details className="simulator-breakdown">
        <summary>Apuração do IRPJ</summary>
        <CalculationLines lines={result.irpjTaxLines} />
      </details>
      <details className="simulator-breakdown">
        <summary>Apuração da CSLL</summary>
        <CalculationLines lines={result.csllTaxLines} />
      </details>
      {result.carryForwardLines.length > 0 && (
        <details className="simulator-breakdown">
          <summary>Saldos estimados para períodos seguintes</summary>
          <CalculationLines lines={result.carryForwardLines} />
        </details>
      )}
    </>
  );
}

export function SimulatorResults({
  regime,
  result,
}: {
  regime: TaxRegime;
  result: TaxSimulationResult | null;
}) {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyMemory() {
    const memoryElement =
      document.querySelector<HTMLElement>(".simulator-results");
    const memory = memoryElement?.innerText || memoryElement?.textContent;
    if (!memory) {
      setCopyStatus("Memória indisponível para copiar.");
      return;
    }
    try {
      await navigator.clipboard.writeText(memory);
      setCopyStatus("Memória copiada.");
    } catch {
      setCopyStatus("Não foi possível copiar a memória.");
    }
  }

  return (
    <section
      className="simulator-results"
      aria-label="Memória de cálculo"
      aria-live="polite"
    >
      <section className="simulator-summary" aria-label="Resultado do período">
        <h2>Resultado do período</h2>
        <dl>
          <div>
            <dt>IRPJ líquido</dt>
            <dd>{result ? formatCents(result.irpj) : "—"}</dd>
          </div>
          <div>
            <dt>CSLL líquida</dt>
            <dd>{result ? formatCents(result.csll) : "—"}</dd>
          </div>
          <div>
            <dt>Total líquido</dt>
            <dd>{result ? formatCents(result.irpj + result.csll) : "—"}</dd>
          </div>
        </dl>
        <p>
          Valores líquidos podem ficar negativos quando as retenções informadas
          superam o tributo calculado.
        </p>
        {result && (
          <div className="simulator-summary-actions">
            <button type="button" onClick={() => void copyMemory()}>
              Copiar memória
            </button>
            {copyStatus && <span role="status" aria-live="polite">{copyStatus}</span>}
          </div>
        )}
      </section>

      {result && <ResultBreakdown regime={regime} result={result} />}
    </section>
  );
}
