import { useState } from "react";
import { Link } from "react-router-dom";
import { sources } from "./sources";
import { TopicSources } from "./TopicSources";

const regimeExamples: Record<
  string,
  { label: string; blocks: string; caveat: string }
> = {
  real: {
    label: "Lucro Real",
    blocks: "K · L · M · N",
    caveat:
      "Confira a obrigatoriedade de cada bloco conforme período, atividade, parâmetros, situação da pessoa jurídica e regras do Manual.",
  },
  presumed: {
    label: "Lucro Presumido",
    blocks: "P · Q (quando aplicável)",
    caveat:
      "O Bloco P reúne apuração pelo Lucro Presumido; a ocorrência de outros blocos depende das condições do contribuinte e do leiaute.",
  },
  arbitrary: {
    label: "Lucro Arbitrado",
    blocks: "T",
    caveat:
      "A forma de apuração deve decorrer de hipótese legal; a seleção isolada do parâmetro não comprova o cabimento do arbitramento.",
  },
  exempt: {
    label: "Imunes ou isentas",
    blocks: "U (quando aplicável)",
    caveat:
      "Verifique o enquadramento, a obrigatoriedade da escrituração e os parâmetros do leiaute aplicável.",
  },
};

export function DeadlinesTopic() {
  return (
    <details className="critical-topic-card" id="prazos-retificacao" open>
      <summary>
        <span>01</span>
        <strong>Prazos, penalidades e retificação</strong>
      </summary>
      <div className="critical-topic-body">
        <div className="critical-topic-columns">
          <article>
            <h3>ECF</h3>
            <p>
              A regra geral de entrega é o último dia útil de julho do ano
              seguinte ao período, observadas as situações especiais e as
              alterações normativas aplicáveis.
            </p>
            <p>
              A retificação deve ser transmitida como escrituração
              retificadora, identificando o arquivo anterior e respeitando as
              limitações legais e os efeitos de eventual procedimento fiscal.
            </p>
            <p>
              Recuperar uma ECD não substitui a retificação da ECF: avalie a
              origem do dado, a escrituração recuperada e os registros fiscais
              afetados.
            </p>
          </article>
          <article>
            <h3>ECD</h3>
            <p>
              A regra geral de entrega é o último dia útil de junho do ano
              seguinte ao período, com exceções para eventos e situações
              previstos na norma.
            </p>
            <p>
              A substituição da ECD segue requisitos próprios, incluindo
              justificativa e termo de verificação quando exigidos. Não trate
              substituição e retificação como sinônimos.
            </p>
            <p>
              As penalidades dependem da infração e da regra vigente; consulte
              a IN aplicável e a legislação antes de estimar valores.
            </p>
          </article>
        </div>
        <ol className="critical-decision-flow">
          <li>Identifique obrigação e período</li>
          <li>Verifique prazo normal ou situação especial</li>
          <li>Localize a norma vigente e o tipo de correção</li>
          <li>Valide impactos nas escriturações e obrigações relacionadas</li>
          <li>Transmita e arquive recibos e justificativas</li>
        </ol>
        <TopicSources
          items={[
            sources.ecfRule,
            sources.ecdRule,
            sources.ecfManual,
            sources.ecdManual,
          ]}
        />
      </div>
    </details>
  );
}

export function ParametersTopic() {
  const [regime, setRegime] = useState("real");
  const activeRegime = regimeExamples[regime];

  return (
    <details className="critical-topic-card" id="parametros-0010-0020">
      <summary>
        <span>02</span>
        <strong>Parametrizações dos registros 0010 e 0020</strong>
      </summary>
      <div className="critical-topic-body">
        <p>
          O registro 0010 informa parâmetros gerais da escrituração, incluindo
          forma de tributação e de apuração. O 0020 contém indicadores que
          complementam o enquadramento. As opções podem condicionar a estrutura
          e as validações esperadas nos demais blocos.
        </p>
        <label className="critical-regime-label" htmlFor="critical-regime">
          Visualizar blocos que merecem conferência
        </label>
        <select
          id="critical-regime"
          value={regime}
          onChange={(event) => setRegime(event.currentTarget.value)}
        >
          {Object.entries(regimeExamples).map(([key, item]) => (
            <option key={key} value={key}>
              {item.label}
            </option>
          ))}
        </select>
        <div className="critical-block-result" aria-live="polite">
          <strong>
            {activeRegime.label} → {activeRegime.blocks}
          </strong>
          <p>{activeRegime.caveat}</p>
        </div>
        <p>
          Para cada indicador do 0020, compare a resposta com a realidade do
          período e com os registros que o Manual condiciona a essa opção. Uma
          opção selecionada não substitui a verificação de obrigatoriedade.
        </p>
        <ul className="critical-related-links">
          <li>
            <Link to="/ecf/registros/0010">Registro ECF 0010</Link>
          </li>
          <li>
            <Link to="/ecf/registros/0020">Registro ECF 0020</Link>
          </li>
          <li>
            <Link to="/ecf/blocos">Mapa de blocos da ECF</Link>
          </li>
        </ul>
        <TopicSources items={[sources.ecfManual, sources.ecfRule]} />
      </div>
    </details>
  );
}

export function EstimatesTopic() {
  return (
    <details className="critical-topic-card" id="estimativas-suspensao">
      <summary>
        <span>03</span>
        <strong>Estimativas mensais e balanço de suspensão ou redução</strong>
      </summary>
      <div className="critical-topic-body">
        <p>
          No Lucro Real anual, os recolhimentos mensais por estimativa e a
          possibilidade de suspender ou reduzir pagamentos exigem controle
          acumulado e documentação compatível com a legislação. O balanço ou
          balancete deve cobrir o período necessário e suportar a apuração
          demonstrada.
        </p>
        <div className="critical-example-box">
          <h3>Exemplo didático</h3>
          <p>
            Se os cálculos acumulados apontarem imposto devido de R$ 80.000 e
            os recolhimentos/valores dedutíveis comprovados somarem R$ 68.000,
            o saldo indicativo seria R$ 12.000. Um balanço de suspensão/redução
            precisa ser completo, conciliado e suficiente para demonstrar o
            resultado acumulado; este exemplo não calcula base, alíquota ou
            valor legal de estimativa.
          </p>
        </div>
        <p>
          Na ECF, confira os registros de apuração do Bloco N e os
          demonstrativos associados ao regime e ao período. Preserve memória,
          balancetes, composição das bases e comprovantes.
        </p>
        <TopicSources
          items={[sources.estimateLaw, sources.incomeTaxRule, sources.ecfManual]}
        />
      </div>
    </details>
  );
}

export function NegativeBalanceTopic() {
  return (
    <details className="critical-topic-card" id="saldo-negativo">
      <summary>
        <span>04</span>
        <strong>Saldo negativo de IRPJ e CSLL</strong>
      </summary>
      <div className="critical-topic-body">
        <p>
          O saldo negativo pode decorrer da diferença entre o tributo apurado ao
          final do período e antecipações, retenções ou outros valores
          admitidos pela legislação. A origem, titularidade, período e
          documentação precisam ser conciliados antes de pedir restituição ou
          declarar compensação.
        </p>
        <ol className="critical-decision-flow">
          <li>Reconcilie a apuração na ECF com pagamentos e retenções</li>
          <li>Valide os valores declarados nas obrigações do período</li>
          <li>Documente a formação e a disponibilidade do crédito</li>
          <li>Consulte regras e restrições atuais do PER/DCOMP</li>
        </ol>
        <p>
          A ECD dá suporte contábil aos fatos; a ECF demonstra a apuração
          fiscal. DCTF e DCTFWeb podem conter informações declaradas relevantes,
          mas não são intercambiáveis em todos os períodos ou situações.
        </p>
        <TopicSources
          items={[
            sources.compensation,
            sources.dctf,
            sources.ecfRule,
            sources.ecfManual,
          ]}
        />
      </div>
    </details>
  );
}
