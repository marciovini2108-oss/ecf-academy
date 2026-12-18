import { Link } from "react-router-dom";
import type { TaxRegime } from "./simulatorModel";

function EcfReferences({ regime }: { regime: TaxRegime }) {
  return (
    <article>
      <h3>Para consultar na ECF</h3>
      <p>
        A apuração não é transmitida automaticamente. Os registros a consultar
        variam com o regime e com os fatos; as referências abaixo ajudam a
        estudar o leiaute e não representam dependência automática.
      </p>
      <ul>
        {regime === "real" ? (
          <>
            <li>
              <Link to="/ecf/registros/M300">M300 · ajustes do e-Lalur</Link>
            </li>
            <li>
              <Link to="/ecf/registros/M305">
                M305 · contas contábeis vinculadas
              </Link>
            </li>
            <li>
              <Link to="/ecf/registros/N630">
                N630 · apuração do IRPJ pelo Lucro Real
              </Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/ecf/registros/P200">
                P200 · apuração do Lucro Presumido
              </Link>
            </li>
            <li>
              <Link to="/ecf/registros/P300">
                P300 · cálculo do IRPJ presumido
              </Link>
            </li>
          </>
        )}
        <li>
          <Link to="/ecf/blocos">Consultar o mapa de blocos da ECF</Link>
        </li>
      </ul>
    </article>
  );
}

function EcdReferences() {
  return (
    <article>
      <h3>Relação com a ECD</h3>
      <p>
        Saldos e demonstrações contábeis podem apoiar a análise e a conciliação,
        mas este simulador não lê nem gera lançamentos. Confira a escrituração e
        os critérios de mapeamento aplicáveis.
      </p>
      <ul>
        <li>
          <Link to="/ecd/registros/I050">I050 · plano de contas</Link>
        </li>
        <li>
          <Link to="/ecd/registros/I200">I200 · lançamento contábil</Link>
        </li>
        <li>
          <Link to="/ecd/registros/I250">I250 · partidas do lançamento</Link>
        </li>
        <li>
          <Link to="/ecd/registros/J100">J100 · balanço patrimonial</Link>
        </li>
        <li>
          <Link to="/ecd/registros/J150">J150 · demonstração do resultado</Link>
        </li>
      </ul>
    </article>
  );
}

export function SimulatorEducation({ regime }: { regime: TaxRegime }) {
  return (
    <section
      className="simulator-education"
      aria-labelledby="simulator-education-heading"
    >
      <div>
        <p className="eyebrow">Aprender com o cálculo</p>
        <h2 id="simulator-education-heading">Como interpretar o resultado</h2>
        <ol>
          <li>Confira o exercício e o regime tributário selecionados.</li>
          <li>Revise a formação da base e cada ajuste na memória de cálculo.</li>
          <li>
            Compare o tributo calculado com as retenções informadas e valide o
            tratamento na legislação do caso.
          </li>
        </ol>
      </div>
      <div className="simulator-impact-grid">
        <EcfReferences regime={regime} />
        <EcdReferences />
      </div>
    </section>
  );
}
