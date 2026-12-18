import { useState } from "react";
import { Link } from "react-router-dom";

const timelineSteps = [
  {
    title: "Organize a escrituração contábil",
    scope: "ECD",
    description:
      "Revise plano de contas, saldos, lançamentos e demonstrações que compõem a escrituração do período.",
    links: [
      { label: "ECD · Blocos e registros", to: "/ecd/blocos" },
      { label: "Plano de contas I050", to: "/ecd/registros/I050" },
    ],
  },
  {
    title: "Gere e valide a ECD",
    scope: "ECD",
    description:
      "Confira o arquivo no PVA, investigue as mensagens de validação e observe o leiaute aplicável.",
    links: [
      { label: "Centro de erros ECD", to: "/ecd/erros" },
      { label: "Exercícios ECD", to: "/ecd/casos" },
    ],
  },
  {
    title: "Recupere dados na ECF, quando aplicável",
    scope: "ECD → ECF",
    description:
      "Confirme se a escrituração e o período podem ser recuperados; verifique os saldos e mapeamentos apresentados no arquivo fiscal.",
    links: [
      { label: "Fluxo de integração ECD → ECF", to: "/integracao-ecd-ecf" },
      { label: "Bloco C da ECF", to: "/ecf/blocos/C" },
    ],
  },
  {
    title: "Complete os dados da ECF",
    scope: "ECF",
    description:
      "Revise parâmetros, registros recuperados, informações contábeis e dados próprios da escrituração fiscal.",
    links: [
      { label: "Explorador Interativo ECF", to: "/ecf/explorador" },
      { label: "Mapa de blocos ECF", to: "/ecf/blocos" },
    ],
  },
  {
    title: "Revise a apuração e os reflexos",
    scope: "ECF",
    description:
      "Analise os ajustes e a apuração de IRPJ/CSLL conforme o regime e as condições da pessoa jurídica.",
    links: [
      { label: "Bloco M · e-Lalur e e-Lacs", to: "/ecf/blocos/M" },
      { label: "Simuladores", to: "/simuladores" },
    ],
  },
  {
    title: "Valide, assine e transmita",
    scope: "ECF",
    description:
      "Resolva as críticas, revise o arquivo final e siga as orientações oficiais de assinatura e transmissão.",
    links: [
      { label: "Centro de erros ECF", to: "/ecf/erros" },
      { label: "Fontes oficiais", to: "/fontes" },
    ],
  },
];

function TimelineStepCards({
  selectedStep,
  onSelect,
}: {
  selectedStep: number;
  onSelect: (index: number) => void;
}) {
  return (
    <ol className="filing-timeline" aria-label="Etapas do roteiro didático">
      {timelineSteps.map((step, index) => {
        const scopeClass =
          step.scope === "ECD"
            ? "ecd"
            : step.scope === "ECD → ECF"
              ? "bridge"
              : "ecf";
        return (
          <li
            className={selectedStep === index ? "is-selected" : ""}
            data-scope={scopeClass}
            key={step.title}
          >
            <button
              type="button"
              className="filing-timeline-card"
              aria-pressed={selectedStep === index}
              aria-controls="filing-timeline-detail"
              onClick={() => onSelect(index)}
            >
              <span className="filing-timeline-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="filing-timeline-title">{step.title}</span>
              <span className="filing-timeline-scope">{step.scope}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function TimelineStepDetail({
  selectedStep,
  onSelect,
}: {
  selectedStep: number;
  onSelect: (index: number) => void;
}) {
  const activeStep = timelineSteps[selectedStep];
  return (
    <section
      className="filing-timeline-detail"
      id="filing-timeline-detail"
      aria-live="polite"
      aria-labelledby="filing-timeline-detail-title"
    >
      <div className="filing-timeline-progress">
        <p className="registry-kicker">
          Etapa {selectedStep + 1} de {timelineSteps.length} ·{" "}
          {activeStep.scope}
        </p>
        <progress
          value={selectedStep + 1}
          max={timelineSteps.length}
          aria-label={`Progresso do roteiro: etapa ${selectedStep + 1} de ${timelineSteps.length}`}
        />
      </div>
      <h2 id="filing-timeline-detail-title">{activeStep.title}</h2>
      <p>{activeStep.description}</p>
      <div className="filing-timeline-neighbors">
        <div>
          <span>Etapa anterior</span>
          {selectedStep > 0 ? (
            <button
              type="button"
              onClick={() => onSelect(selectedStep - 1)}
            >
              {timelineSteps[selectedStep - 1].title}
            </button>
          ) : (
            <span>Início do roteiro</span>
          )}
        </div>
        <div>
          <span>Etapa seguinte</span>
          {selectedStep < timelineSteps.length - 1 ? (
            <button
              type="button"
              onClick={() => onSelect(selectedStep + 1)}
            >
              {timelineSteps[selectedStep + 1].title}
            </button>
          ) : (
            <span>Fim do roteiro</span>
          )}
        </div>
      </div>
      <ul className="registry-related-links">
        {activeStep.links.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
      <nav className="filing-timeline-navigation" aria-label="Navegar etapas">
        <button
          type="button"
          disabled={selectedStep === 0}
          onClick={() => onSelect(selectedStep - 1)}
        >
          Etapa anterior
        </button>
        <button
          type="button"
          disabled={selectedStep === timelineSteps.length - 1}
          onClick={() => onSelect(selectedStep + 1)}
        >
          Próxima etapa
        </button>
      </nav>
    </section>
  );
}

export function FilingTimeline() {
  const [selectedStep, setSelectedStep] = useState(0);
  return (
    <div className="ecd-page learning-hub-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Roteiro de preparação</p>
        <h1>Linha do tempo ECD → ECF</h1>
        <p>
          Um roteiro visual para organizar o estudo e a revisão das
          escriturações do período.
        </p>
      </header>
      <section className="registry-notice" aria-label="Escopo do roteiro">
        <strong>Roteiro conceitual — não é calendário de prazos</strong>
        <p>
          Datas de entrega, obrigatoriedade, recuperação e sequência dependem da
          legislação vigente, do período e da situação da pessoa jurídica.
          Consulte os manuais oficiais antes de aplicar o fluxo.
        </p>
      </section>
      <TimelineStepCards selectedStep={selectedStep} onSelect={setSelectedStep} />
      <TimelineStepDetail
        selectedStep={selectedStep}
        onSelect={setSelectedStep}
      />
      <section className="ecd-section">
        <h2>Continuar a jornada</h2>
        <div className="explorer-next-grid">
          <Link to="/ecd/explorador">Explorar a estrutura da ECD</Link>
          <Link to="/ecf/explorador">Explorar a estrutura da ECF</Link>
          <Link to="/central-de-erros">Pesquisar erros e validações</Link>
        </div>
      </section>
    </div>
  );
}
