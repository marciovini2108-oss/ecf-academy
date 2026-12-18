import { useState } from "react";
import { Link } from "react-router-dom";

type TopicId =
  | "ecf"
  | "ecd"
  | "lucro-real"
  | "lucro-presumido"
  | "lalur"
  | "lacs"
  | "recuperacao-ecd"
  | "irpj"
  | "csll";
type TopicPath = { label: string; to: string };

const learningTopics: {
  id: TopicId;
  label: string;
  introduction: string;
  path: TopicPath[];
}[] = [
  {
    id: "ecf",
    label: "ECF",
    introduction:
      "Explore a finalidade, a estrutura, os registros e as validações da ECF.",
    path: [
      {
        label: "Fundamentos e estrutura da ECF",
        to: "/ecf/trilha/iniciante",
      },
      { label: "Explorador Interativo ECF", to: "/ecf/explorador" },
      { label: "Casos e erros ECF", to: "/ecf/casos" },
    ],
  },
  {
    id: "ecd",
    label: "ECD",
    introduction:
      "Explore a escrituração contábil, seus registros e a integração com a ECF.",
    path: [
      {
        label: "Fundamentos e estrutura da ECD",
        to: "/ecd/trilha/iniciante",
      },
      { label: "Explorador Interativo ECD", to: "/ecd/explorador" },
      { label: "Fluxo ECD → ECF", to: "/integracao-ecd-ecf" },
    ],
  },
  {
    id: "lucro-real",
    label: "Lucro Real",
    introduction:
      "Estude a escrituração fiscal, ajustes e apuração conforme o cenário.",
    path: [
      { label: "Bloco L · lucro real", to: "/ecf/blocos/L" },
      { label: "Bloco M · e-Lalur e e-Lacs", to: "/ecf/blocos/M" },
      { label: "Bloco N · IRPJ e CSLL", to: "/ecf/blocos/N" },
    ],
  },
  {
    id: "lucro-presumido",
    label: "Lucro Presumido",
    introduction:
      "Explore a estrutura e os dados de apuração deste regime na ECF.",
    path: [
      { label: "Bloco P · lucro presumido", to: "/ecf/blocos/P" },
      { label: "Casos práticos ECF", to: "/ecf/casos" },
      { label: "Centro de erros ECF", to: "/ecf/erros" },
    ],
  },
  {
    id: "lalur",
    label: "Lalur",
    introduction:
      "Aprofunde-se nos ajustes do e-Lalur e nos registros relacionados.",
    path: [
      { label: "Bloco M · e-Lalur e e-Lacs", to: "/ecf/blocos/M" },
      { label: "Registro M300", to: "/ecf/registros/M300" },
      { label: "Registro M305", to: "/ecf/registros/M305" },
    ],
  },
  {
    id: "lacs",
    label: "Lacs",
    introduction:
      "Consulte os registros de apuração e controle da CSLL no Bloco M.",
    path: [
      { label: "Bloco M · e-Lalur e e-Lacs", to: "/ecf/blocos/M" },
      {
        label: "Validações e consistência da ECF",
        to: "/ecf/trilha/avancado",
      },
      { label: "Simuladores", to: "/simuladores" },
    ],
  },
  {
    id: "recuperacao-ecd",
    label: "Recuperação da ECD",
    introduction:
      "Entenda as condições de recuperação e os dados que chegam à ECF.",
    path: [
      { label: "Fluxo de integração", to: "/integracao-ecd-ecf" },
      { label: "Bloco C da ECF", to: "/ecf/blocos/C" },
      { label: "Centro de erros ECF", to: "/ecf/erros" },
    ],
  },
  {
    id: "irpj",
    label: "IRPJ",
    introduction:
      "Explore os registros de apuração, casos e ferramentas didáticas.",
    path: [
      { label: "Bloco N · lucro real", to: "/ecf/blocos/N" },
      { label: "Simuladores", to: "/simuladores" },
      { label: "Casos práticos ECF", to: "/ecf/casos" },
    ],
  },
  {
    id: "csll",
    label: "CSLL",
    introduction:
      "Explore os dados fiscais e as ferramentas de estudo relacionadas à CSLL.",
    path: [
      { label: "Bloco N · lucro real", to: "/ecf/blocos/N" },
      { label: "Bloco M · e-Lalur e e-Lacs", to: "/ecf/blocos/M" },
      { label: "Simuladores", to: "/simuladores" },
    ],
  },
];

function readLearningGoal(): { value: TopicId | null; error: string | null } {
  try {
    const savedGoal = window.localStorage.getItem("ecf-academy-guided-goal-v1");
    return {
      value: learningTopics.find((topic) => topic.id === savedGoal)?.id ?? null,
      error: null,
    };
  } catch {
    return {
      value: null,
      error:
        "O navegador bloqueou a leitura da sua trilha guiada; sua escolha ficará disponível nesta visita.",
    };
  }
}

export function GuidedLearning() {
  const [initialGoal] = useState(readLearningGoal);
  const [selectedId, setSelectedId] = useState<TopicId | null>(
    initialGoal.value,
  );
  const [storageMessage, setStorageMessage] = useState(initialGoal.error);
  const selectedTopic = learningTopics.find((topic) => topic.id === selectedId);

  function chooseTopic(topicId: TopicId) {
    setSelectedId(topicId);
    try {
      window.localStorage.setItem("ecf-academy-guided-goal-v1", topicId);
      setStorageMessage(null);
    } catch {
      setStorageMessage(
        "O navegador não conseguiu salvar sua escolha; ela ficará disponível nesta visita.",
      );
    }
  }

  return (
    <section
      className="guided-learning"
      aria-labelledby="guided-learning-title"
    >
      <div>
        <p className="eyebrow">Aprendizagem personalizada</p>
        <h2 id="guided-learning-title">
          {selectedTopic
            ? `Sua jornada: ${selectedTopic.label}`
            : "O que você deseja aprender?"}
        </h2>
        <p>
          {selectedTopic?.introduction ??
            "Escolha um tema para montar um ponto de partida com conteúdos relacionados."}
        </p>
      </div>
      <fieldset className="guided-topic-options">
        <legend className="visually-hidden">Escolha um tema de estudo</legend>
        {learningTopics.map((topic) => (
          <button
            type="button"
            key={topic.id}
            aria-pressed={selectedId === topic.id}
            className={selectedId === topic.id ? "is-selected" : undefined}
            onClick={() => chooseTopic(topic.id)}
          >
            {topic.label}
          </button>
        ))}
      </fieldset>
      {selectedTopic && (
        <ol className="guided-learning-path">
          {selectedTopic.path.map((step, index) => (
            <li key={step.to}>
              <span aria-hidden="true">{index + 1}</span>
              <Link to={step.to}>{step.label}</Link>
            </li>
          ))}
        </ol>
      )}
      {storageMessage && (
        <p className="guided-storage-message" role="status">
          {storageMessage}
        </p>
      )}
    </section>
  );
}
