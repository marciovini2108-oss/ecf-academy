import { Link } from "react-router-dom";
import { sources } from "./sources";
import { TopicSources } from "./TopicSources";

export function CrossChecksTopic() {
  return (
    <details className="critical-topic-card" id="cruzamentos">
      <summary>
        <span>05</span>
        <strong>Cruzamentos ECD × ECF × DCTF × DCTFWeb</strong>
      </summary>
      <div className="critical-topic-body">
        <ol className="critical-decision-flow">
          <li>ECD: saldos, lançamentos, plano e demonstrações contábeis</li>
          <li>ECF: recuperação contábil, ajustes fiscais e apuração</li>
          <li>
            DCTF/DCTFWeb: débitos e créditos declarados conforme obrigação e
            período
          </li>
          <li>
            Conciliação: explique diferenças de competência, classificação,
            ajuste e evento
          </li>
        </ol>
        <h3>Pontos de auditoria</h3>
        <ul>
          <li>
            Saldo final da ECD versus saldo recuperado e utilizado na ECF,
            considerando diferenças de escopo e mapeamento.
          </li>
          <li>
            Lucro contábil versus lucro/base fiscal após adições, exclusões,
            compensações e demais ajustes documentados.
          </li>
          <li>
            IRPJ/CSLL apurados versus valores declarados, pagos, retidos ou
            compensados nas obrigações correspondentes.
          </li>
          <li>
            Período, código de receita, situação especial e versão dos
            programas usados.
          </li>
        </ul>
        <p>
          Uma diferença não caracteriza automaticamente erro: registre a ponte
          de conciliação e confira a regra aplicável antes de retificar.
        </p>
        <TopicSources
          items={[
            sources.ecdManual,
            sources.ecfManual,
            sources.dctf,
            sources.ecdRule,
            sources.ecfRule,
          ]}
        />
      </div>
    </details>
  );
}

export function LayoutChangesTopic() {
  return (
    <details className="critical-topic-card" id="mudancas-leiaute">
      <summary>
        <span>06</span>
        <strong>Comparação de exercícios 2024, 2025 e 2026</strong>
      </summary>
      <div className="critical-topic-body">
        <p>
          Mudanças de leiaute, tabelas, validações e legislação são publicadas
          por exercício. Não presuma que uma diferença de versão é apenas
          visual nem aplique automaticamente uma regra de um ano a outro.
        </p>
        <div className="critical-topic-columns">
          {["2024", "2025", "2026"].map((year) => (
            <article key={year}>
              <h3>Exercício {year}</h3>
              <p>
                Confirme o Manual, o leiaute, as tabelas dinâmicas, o programa
                validador e os atos normativos publicados para o período.
              </p>
              <p>
                Registre alteração, vigência, registros afetados e
                procedimento operacional antes de atualizar o processo.
              </p>
            </article>
          ))}
        </div>
        <TopicSources items={[sources.ecfManual, sources.ecdManual]} />
      </div>
    </details>
  );
}

export function ReferentialMappingTopic() {
  return (
    <details className="critical-topic-card" id="mapeamento-referencial">
      <summary>
        <span>07</span>
        <strong>Erros de mapeamento referencial</strong>
      </summary>
      <div className="critical-topic-body">
        <p>
          O plano de contas da entidade e o plano referencial têm finalidades e
          estruturas distintas. O vínculo deve refletir a natureza e o saldo
          das contas, respeitando o leiaute e as tabelas do período; uma conta
          sem vínculo ou ligada a conta incompatível pode distorcer
          demonstrações recuperadas e validações da ECF.
        </p>
        <ol className="critical-decision-flow">
          <li>Revise contas contábeis e natureza dos saldos na ECD</li>
          <li>Confirme o código referencial e a vigência da tabela</li>
          <li>
            Inspecione contas sem vínculo, vínculos múltiplos e sinal invertido
          </li>
          <li>Concilie saldos e demonstrações depois da recuperação na ECF</li>
        </ol>
        <p>
          O mapeamento não deve ser escolhido apenas para eliminar uma
          advertência: documente a análise contábil e fiscal e revalide os
          demonstrativos afetados.
        </p>
        <ul className="critical-related-links">
          <li>
            <Link to="/ecd/registros/I050">ECD · Registro I050</Link>
          </li>
          <li>
            <Link to="/ecf/registros/J050">ECF · Registro J050</Link>
          </li>
          <li>
            <Link to="/plano-contas">Plano de contas e mapeamento</Link>
          </li>
        </ul>
        <TopicSources items={[sources.ecdManual, sources.ecfManual]} />
      </div>
    </details>
  );
}

export function ExploitationProfitTopic() {
  return (
    <details className="critical-topic-card" id="lucro-exploracao">
      <summary>
        <span>08</span>
        <strong>Lucro da exploração</strong>
      </summary>
      <div className="critical-topic-body">
        <p>
          Lucro da exploração é um conceito fiscal associado à mensuração do
          resultado de atividades incentivadas em hipóteses legais específicas.
          Ele não equivale automaticamente ao lucro contábil nem ao lucro real
          total da pessoa jurídica.
        </p>
        <h3>Como estruturar a análise</h3>
        <ol className="critical-decision-flow">
          <li>
            Confirme se há projeto, atividade e estabelecimento abrangidos pelo
            incentivo e pelo ato concessório
          </li>
          <li>
            Segregue receitas, custos e despesas atribuíveis à atividade
            incentivada, com critérios documentados
          </li>
          <li>
            Calcule a parcela conforme legislação, regulamento e condições do
            benefício vigentes
          </li>
          <li>
            Concilie a memória de cálculo com a apuração do IRPJ e os registros
            fiscais da ECF
          </li>
        </ol>
        <div className="critical-example-box">
          <h3>Exemplo ilustrativo</h3>
          <p>
            Uma empresa com atividade incentivada e atividade não incentivada
            precisa separar os resultados elegíveis antes de aplicar qualquer
            redução. Sem segregação, enquadramento e validação dos limites
            legais, não é possível determinar o benefício. Não aplique
            percentual genérico sobre o lucro total.
          </p>
        </div>
        <p>
          Na ECF, reflita somente o tratamento autorizado e os registros
          previstos para o período. Na ECD, mantenha a escrituração contábil e a
          documentação que sustentam a segregação dos resultados; a ECD não
          apura nem concede o incentivo por si só.
        </p>
        <TopicSources
          items={[
            sources.exploitationLaw,
            sources.exploitationDecree,
            sources.incomeTaxRule,
            sources.ecfManual,
          ]}
        />
      </div>
    </details>
  );
}
