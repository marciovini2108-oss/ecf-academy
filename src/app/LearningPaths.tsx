import { useState } from "react";
import { Link } from "react-router-dom";
import { GuidedLearning } from "./LearningHubs";

type ProfileId = "iniciante" | "tributario" | "especialista";

const profiles: Record<
  ProfileId,
  {
    title: string;
    subtitle: string;
    recommended: { title: string; description: string; to: string }[];
  }
> = {
  iniciante: {
    title: "Fundamentos e estrutura",
    subtitle:
      "Explore conceitos do SPED e a organização inicial dos arquivos ECD e ECF.",
    recommended: [
      {
        title: "1. Fundamentos do SPED",
        description: "Entenda o ecossistema das escriturações digitais.",
        to: "/glossario#sped",
      },
      {
        title: "2. Estrutura da ECD",
        description: "Conheça blocos, plano de contas e demonstrações.",
        to: "/ecd/trilha/iniciante",
      },
      {
        title: "3. Estrutura da ECF",
        description: "Veja finalidade, obrigatoriedade e parametrização.",
        to: "/ecf/trilha/iniciante",
      },
      {
        title: "4. Relação ECD × ECF",
        description: "Entenda recuperação contábil e reflexos fiscais.",
        to: "/integracao-ecd-ecf",
      },
      {
        title: "5. Caso de aplicação",
        description: "Aplique a sequência em um exemplo progressivo.",
        to: "/ecf/casos",
      },
    ],
  },
  tributario: {
    title: "Registros e validações",
    subtitle:
      "Consulte registros, mapeamentos, apurações e validações conforme seu objetivo.",
    recommended: [
      {
        title: "1. Recuperação da ECD",
        description: "Localize dados contábeis recuperados pela ECF.",
        to: "/integracao-ecd-ecf",
      },
      {
        title: "2. Mapeamento referencial",
        description: "Conecte contas próprias ao plano referencial.",
        to: "/temas-fiscais#mapeamento-referencial",
      },
      {
        title: "3. Blocos K, L, M e N",
        description: "Estude saldos, lucro real, Lalur/Lacs e apuração.",
        to: "/ecf/blocos/K",
      },
      {
        title: "4. Estimativas e cruzamentos",
        description: "Confira apurações acumuladas e conciliações.",
        to: "/temas-fiscais#estimativas-suspensao",
      },
      {
        title: "5. Erros mais comuns",
        description: "Pesquise critérios e registros associados às críticas.",
        to: "/central-de-erros",
      },
    ],
  },
  especialista: {
    title: "Relações e aplicação prática",
    subtitle:
      "Investigue relações entre obrigações e aplique conceitos em situações didáticas.",
    recommended: [
      {
        title: "1. Saldo negativo IRPJ/CSLL",
        description: "Analise formação e utilização do saldo tributário.",
        to: "/temas-fiscais#saldo-negativo",
      },
      {
        title: "2. PER/DCOMP",
        description: "Conecte compensação, DCTF e evidências de crédito.",
        to: "/central-de-erros?q=PER/DCOMP",
      },
      {
        title: "3. Lucro da exploração",
        description: "Estruture conceitos, cálculo e reflexos fiscais.",
        to: "/temas-fiscais#lucro-exploracao",
      },
      {
        title: "4. Cruzamentos ECF × DCTF",
        description: "Audite divergências entre escrituração e declarações.",
        to: "/temas-fiscais#cruzamentos",
      },
      {
        title: "5. Estudo de relações",
        description: "Resolva cenários com múltiplos registros e dependências.",
        to: "/ecf/casos",
      },
    ],
  },
};

export function LearningPathsPage() {
  const [profile, setProfile] = useState<ProfileId>(() => {
    const saved = window.localStorage.getItem("ecf-academy-profile-v1");
    return saved === "tributario" ||
      saved === "especialista" ||
      saved === "iniciante"
      ? saved
      : "iniciante";
  });
  const [completedSteps, setCompletedSteps] = useState<string[]>(() => {
    try {
      const saved: unknown = JSON.parse(
        window.localStorage.getItem("ecf-academy-profile-progress-v1") ?? "[]",
      );
      return Array.isArray(saved)
        ? saved.filter((item): item is string => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  });
  const selected = profiles[profile];
  const profileSteps = selected.recommended.map((step) => step.to);
  const completedInProfile = profileSteps.filter((step) =>
    completedSteps.includes(`${profile}:${step}`),
  ).length;

  function chooseProfile(id: ProfileId) {
    setProfile(id);
    window.localStorage.setItem("ecf-academy-profile-v1", id);
  }

  function completeStep(to: string) {
    const key = `${profile}:${to}`;
    setCompletedSteps((previous) => {
      const next = previous.includes(key) ? previous : [...previous, key];
      window.localStorage.setItem(
        "ecf-academy-profile-progress-v1",
        JSON.stringify(next),
      );
      return next;
    });
  }

  return (
    <div className="ecd-page learning-paths-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Jornadas de aprendizagem</p>
        <h1>Explore por tema e objetivo</h1>
        <p>
          Escolha um tema de interesse e navegue livremente pelos conteúdos.
          As etapas marcadas acompanham seu estudo, não avaliam conhecimento.
        </p>
      </header>

      <ol className="learning-path-method" aria-label="Como usar uma jornada temática">
        <li>
          <span>1</span>
          <strong>Escolha o tema</strong>
          <p>Defina o assunto que precisa compreender ou consultar.</p>
        </li>
        <li>
          <span>2</span>
          <strong>Explore em sequência</strong>
          <p>Abra conteúdos e práticas sem barreiras de conhecimento.</p>
        </li>
        <li>
          <span>3</span>
          <strong>Retome o progresso</strong>
          <p>Marque etapas concluídas e continue de onde parou.</p>
        </li>
      </ol>

      <section
        className="learning-profile-selector"
        aria-label="Temas de aprendizagem"
      >
        {(Object.keys(profiles) as ProfileId[]).map((id) => (
          <button
            type="button"
            key={id}
            aria-pressed={profile === id}
            onClick={() => chooseProfile(id)}
          >
            {profiles[id].title}
          </button>
        ))}
      </section>

      <section className="learning-profile-result" aria-live="polite">
        <p className="registry-kicker">{selected.title}</p>
        <h2>{selected.subtitle}</h2>
        <div className="learning-profile-progress">
          <span>
            {completedInProfile} de {selected.recommended.length} etapas
            concluídas
          </span>
          <span>Etapas marcadas por você; não é avaliação de domínio.</span>
          <progress
            value={completedInProfile}
            max={selected.recommended.length}
            aria-label={`Progresso da jornada ${selected.title}`}
          />
        </div>
        <ol className="learning-profile-path">
          {selected.recommended.map((step) => (
            <li key={step.to}>
              <Link to={step.to}>
                <strong>{step.title}</strong>
                <span>{step.description}</span>
              </Link>
              <button
                type="button"
                className="learning-step-complete"
                aria-pressed={completedSteps.includes(`${profile}:${step.to}`)}
                onClick={() => completeStep(step.to)}
              >
                {completedSteps.includes(`${profile}:${step.to}`)
                  ? "Registrada"
                  : "Marcar concluída"}
              </button>
            </li>
          ))}
        </ol>
      </section>

      <details className="dashboard-guided-discovery">
        <summary>Ver outros temas de aprendizagem</summary>
        <GuidedLearning />
      </details>
    </div>
  );
}
