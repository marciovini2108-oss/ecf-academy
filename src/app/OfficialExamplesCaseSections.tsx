import { useState } from "react";
import { Link } from "react-router-dom";
import type { FilingModule } from "../data/recordBlockNames";
import { ExternalLink } from "./ExternalLink";

type CaseDecision = "fields" | "relations" | "validation";

const caseSteps: { id: CaseDecision; label: string }[] = [
  { id: "fields", label: "1 · Delimitar cenário" },
  { id: "relations", label: "2 · Conferir origem e vínculos" },
  { id: "validation", label: "3 · Validar no leiaute" },
];

export function CaseStudyWorkbench({ moduleId }: { moduleId: FilingModule }) {
  const [activeDecision, setActiveDecision] =
    useState<CaseDecision>("fields");
  const isEcf = moduleId === "ecf";
  const guidance: Record<CaseDecision, string> = {
    fields: isEcf
      ? "Registre o período, a mensagem integral do PVA e o campo ou registro indicado, quando informado. Não determine a causa a partir de um resumo."
      : "Registre o período, a conta envolvida e a diferença observada. Compare o arquivo com a informação contábil de origem antes de propor uma correção.",
    relations: isEcf
      ? "Consulte o M300 e os registros citados no Manual para verificar o contexto aplicável ao período; não presuma que toda crítica tem a mesma causa."
      : "Confira o plano de contas e os vínculos descritos no Manual para o registro em análise. A sequência dos registros, isoladamente, não prova dependência.",
    validation:
      "Confronte a situação com o leiaute e o Manual do período e, quando aplicável, reproduza a validação no PVA. Uma hipótese didática não substitui a análise da mensagem real.",
  };

  return (
    <section
      className="case-study-workbench"
      aria-labelledby={`${moduleId}-case-workbench-title`}
    >
      <h2 id={`${moduleId}-case-workbench-title`}>Roteiro de análise</h2>
      <p>
        Examine o contexto, a origem dos dados e a referência técnica antes de
        decidir qualquer alteração.
      </p>
      <div
        className="case-study-steps"
        role="group"
        aria-label="Etapas do caso prático"
      >
        {caseSteps.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeDecision === id}
            onClick={() => setActiveDecision(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="case-study-feedback" role="region" aria-live="polite">
        <p>{guidance[activeDecision]}</p>
      </div>
    </section>
  );
}

type CaseOption = {
  id: string;
  label: string;
  useful: boolean;
  rationale: string;
};

const ecfOptions: CaseOption[] = [
  {
    id: "message",
    label: "Ler a mensagem integral do PVA e identificar o campo e o período",
    useful: true,
    rationale:
      "A mensagem completa delimita o ponto a investigar antes de qualquer ajuste.",
  },
  {
    id: "delete",
    label: "Excluir o M300 sem investigar a origem da crítica",
    useful: false,
    rationale:
      "Excluir o registro sem diagnóstico pode omitir informação e não esclarece a crítica.",
  },
  {
    id: "alter",
    label: "Alterar diretamente o valor no arquivo gerado",
    useful: false,
    rationale:
      "A alteração sem conferir a origem, o leiaute e a regra aplicável pode mascarar a divergência.",
  },
];

const ecdOptions: CaseOption[] = [
  {
    id: "account",
    label: "Conferir os dados do plano de contas no registro I050 e no leiaute aplicável",
    useful: true,
    rationale:
      "O registro I050 é a referência do plano de contas; confirme os dados conforme o Manual do período.",
  },
  {
    id: "source",
    label: "Comparar saldos e movimentações com os relatórios contábeis da mesma origem e período",
    useful: true,
    rationale:
      "A comparação com a origem ajuda a localizar a diferença sem presumir sua causa.",
  },
  {
    id: "pva",
    label: "Ler a crítica integral do PVA e localizar o registro ou campo indicado, se houver",
    useful: true,
    rationale:
      "A crítica completa orienta a consulta ao ponto do arquivo, sem substituir a análise do Manual.",
  },
  {
    id: "replace",
    label: "Substituir todo o plano contábil sem conciliar os dados de origem",
    useful: false,
    rationale:
      "Uma substituição ampla sem conciliação pode criar inconsistências adicionais.",
  },
  {
    id: "ignore",
    label: "Ignorar a diferença e prosseguir sem documentar a análise",
    useful: false,
    rationale:
      "Ignorar uma divergência impede identificar sua origem e avaliar sua relevância.",
  },
];

function CaseContextGrid({ isEcf }: { isEcf: boolean }) {
  return (
    <div className="case-study-context-grid">
      <article>
        <h3>Contexto</h3>
        <p>
          {isEcf
            ? "Em uma simulação, o PVA apresenta uma crítica associada ao registro M300. A causa ainda não foi determinada."
            : "Em uma simulação de conferência da ECD, uma conta apresenta diferença entre o arquivo preparado e o relatório contábil de origem."}
        </p>
      </article>
      <article>
        <h3>Informações disponíveis</h3>
        <p>
          {isEcf
            ? "Mensagem do PVA, período, campo ou registro indicado e informações usadas na apuração."
            : "Registro I050, dados do plano de contas, relatórios de origem e mensagem do PVA, se houver."}
        </p>
      </article>
      <article>
        <h3>Desafio</h3>
        <p>
          {isEcf
            ? "Definir a primeira ação de diagnóstico antes de alterar o arquivo."
            : "Selecionar evidências úteis para investigar a diferença antes de propor uma correção."}
        </p>
      </article>
    </div>
  );
}

export function InteractiveCase({
  moduleId,
  manualUrl,
  manualLabel,
}: {
  moduleId: FilingModule;
  manualUrl: string;
  manualLabel: string;
}) {
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const isEcf = moduleId === "ecf";
  const options = isEcf ? ecfOptions : ecdOptions;
  const selectedOptions = options.filter((option) =>
    selectedAnswers.includes(option.id),
  );
  const usefulOptions = options.filter((option) => option.useful);
  const isCorrect =
    selectedOptions.length === usefulOptions.length &&
    usefulOptions.every((option) => selectedAnswers.includes(option.id));

  function toggleAnswer(id: string) {
    setSubmitted(false);
    setSelectedAnswers((current) =>
      isEcf
        ? [id]
        : current.includes(id)
          ? current.filter((answer) => answer !== id)
          : [...current, id],
    );
  }

  return (
    <section
      className="interactive-case"
      aria-labelledby={`${moduleId}-interactive-case-title`}
    >
      <p className="registry-kicker">Caso hipotético para fins educacionais</p>
      <h2 id={`${moduleId}-interactive-case-title`}>
        {isEcf
          ? "Analisar uma crítica associada ao M300"
          : "Investigar uma diferença no plano de contas"}
      </h2>
      <p className="case-study-disclaimer">
        Cenário didático, não relato de caso real nem indicação de regra fiscal.
        Consulte a documentação aplicável antes de concluir uma análise.
      </p>
      <CaseContextGrid isEcf={isEcf} />
      <fieldset className="interactive-case-options">
        <legend>
          {isEcf
            ? "Qual ação deve ser feita primeiro?"
            : "Quais itens devem ser conferidos?"}
        </legend>
        {options.map((option) => (
          <label key={option.id}>
            <input
              type={isEcf ? "radio" : "checkbox"}
              name={`${moduleId}-case-choice`}
              checked={selectedAnswers.includes(option.id)}
              onChange={() => toggleAnswer(option.id)}
            />
            {option.label}
          </label>
        ))}
      </fieldset>
      <div className="interactive-case-actions">
        <button
          type="button"
          className="case-study-submit"
          disabled={selectedAnswers.length === 0}
          onClick={() => setSubmitted(true)}
        >
          Conferir análise
        </button>
        {submitted && (
          <button
            type="button"
            className="case-study-review"
            onClick={() => setSubmitted(false)}
          >
            Revisar resposta
          </button>
        )}
      </div>
      {submitted && (
        <div
          className={`interactive-case-feedback ${isCorrect ? "is-correct" : "is-review"}`}
          role="status"
          aria-live="polite"
        >
          <h3>{isCorrect ? "Análise adequada" : "Revise a análise"}</h3>
          <p>
            {isCorrect
              ? "Os itens selecionados ajudam a investigar a origem sem presumir uma correção. A regra aplicável depende do leiaute, do período e dos dados do caso."
              : "A seleção está incompleta ou inclui uma ação sem diagnóstico suficiente. Releia as evidências disponíveis e consulte a documentação do período."}
          </p>
          <ul>
            {options.map((option) => (
              <li key={option.id}>
                <strong>
                  {selectedAnswers.includes(option.id)
                    ? "Selecionado"
                    : "Não selecionado"}
                  : {option.label}
                </strong>{" "}
                — {option.rationale}
              </li>
            ))}
          </ul>
          <p>
            <strong>Conclusão:</strong>{" "}
            {isEcf
              ? "identifique a crítica e o contexto antes de alterar qualquer informação do M300."
              : "concilie o arquivo, o plano de contas e a origem antes de decidir o tratamento da diferença."}
          </p>
          <nav aria-label="Referências do caso">
            <Link
              to={
                isEcf
                  ? "/ecf/registros/M300"
                  : "/ecd/registros/I050"
              }
            >
              {isEcf
                ? "Consultar registro M300"
                : "Consultar registro I050 · Plano de contas"}
            </Link>
            <ExternalLink href={manualUrl}>{manualLabel}</ExternalLink>
          </nav>
        </div>
      )}
    </section>
  );
}
