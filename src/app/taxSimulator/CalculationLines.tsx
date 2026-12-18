import type { TaxCalculationLine } from "../../data/taxSimulator";
import { formatCents } from "./simulatorModel";

export function CalculationLines({ lines }: { lines: TaxCalculationLine[] }) {
  return (
    <ol className="simulator-calculations">
      {lines.map((line) => (
        <li key={line.label}>
          <div className="simulator-line-heading">
            <strong>{line.label}</strong>
            <strong>{formatCents(line.amount)}</strong>
          </div>
          <p>{line.formula}</p>
        </li>
      ))}
    </ol>
  );
}
