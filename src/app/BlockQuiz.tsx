import { useEffect, useMemo, useRef, useState } from "react";
import catalog from "../data/recordCatalog.json";
import { useRecordGuidance } from "../data/loadRecordGuidance";
import { type FilingModule } from "../data/recordBlockNames";
import { ExternalLink } from "./ExternalLink";
import { buildBlockQuizQuestions } from "./blockQuizData";
import {
  BlockQuizQuestionPanel,
  BlockQuizResults,
  BlockQuizScopeNotice,
  BlockQuizSetup,
  type QuizResponse,
} from "./BlockQuizParts";
import { blockOrder, type RecordEntry } from "./recordAtlas/recordAtlasData";

const quizLength = 5;

function blocksFor(moduleId: FilingModule): string[] {
  const records = catalog[moduleId].records;
  return blockOrder[moduleId].filter(
    (block) =>
      !(moduleId === "ecf" && block === "S") &&
      records.some((record) => record.block === block),
  );
}

export function BlockQuiz() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const wasCompleted = useRef(false);
  const [moduleId, setModuleId] = useState<FilingModule>("ecf");
  const [block, setBlock] = useState("0");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [completed, setCompleted] = useState(false);
  const blocks = useMemo(() => blocksFor(moduleId), [moduleId]);
  const selectedBlock = blocks.includes(block) ? block : blocks[0] ?? "";
  const guidanceState = useRecordGuidance(moduleId);
  const questions = useMemo(() => {
    if (guidanceState.status !== "loaded") return [];
    return buildBlockQuizQuestions(
      moduleId,
      selectedBlock,
      catalog[moduleId].records as RecordEntry[],
      guidanceState.guidance,
    );
  }, [guidanceState, moduleId, selectedBlock]);
  const currentQuestion = questions[questionIndex];
  const score = responses.filter(
    (response) =>
      response.selectedOptionId === response.question.correctOptionId,
  ).length;
  const currentCatalog = catalog[moduleId];

  useEffect(() => {
    if (wasCompleted.current && !completed) titleRef.current?.focus();
    wasCompleted.current = completed;
  }, [completed]);

  function resetQuiz(nextModule = moduleId, nextBlock?: string) {
    const availableBlocks = blocksFor(nextModule);
    setModuleId(nextModule);
    setBlock(nextBlock ?? availableBlocks[0]);
    setQuestionIndex(0);
    setSelectedOptionId("");
    setSubmitted(false);
    setResponses([]);
    setCompleted(false);
  }

  function confirmAnswer() {
    if (!selectedOptionId || submitted) return;
    setResponses((current) => [
      ...current,
      { question: currentQuestion, selectedOptionId },
    ]);
    setSubmitted(true);
  }

  function continueQuiz() {
    if (!submitted) return;
    if (questionIndex + 1 === quizLength) {
      setCompleted(true);
      return;
    }
    setQuestionIndex((current) => current + 1);
    setSelectedOptionId("");
    setSubmitted(false);
  }

  return (
    <div className="ecd-page registry-page block-quiz-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Aprendizagem guiada · {moduleId.toUpperCase()}</p>
        <h1 ref={titleRef} tabIndex={-1}>
          Quiz por bloco
        </h1>
        <p>
          Responda às questões do bloco selecionado e revise as explicações com
          apoio nos Manuais oficiais.
        </p>
      </header>

      <BlockQuizSetup
        moduleId={moduleId}
        block={selectedBlock}
        blocks={blocks}
        onModuleChange={(value) => resetQuiz(value)}
        onBlockChange={(value) => resetQuiz(moduleId, value)}
      />

      <BlockQuizScopeNotice
        moduleId={moduleId}
        layout={currentCatalog.layout}
        scope={currentCatalog.scope}
      />

      {guidanceState.status === "loading" && (
        <p className="route-loading" role="status">
          Carregando conteúdo de referência do Manual…
        </p>
      )}
      {guidanceState.status === "error" && (
        <p className="registry-notice" role="alert">
          Não foi possível carregar as referências deste leiaute. Tente
          recarregar a página.
        </p>
      )}
      {guidanceState.status === "loaded" &&
        questions.length !== quizLength && (
          <section className="quiz-content-pending" role="status">
            <h2>Questões pendentes de validação</h2>
            <p>
              Não há cinco questões distintas e sustentadas pelos dados
              documentais disponíveis para este bloco. O quiz não completará as
              questões com conteúdo genérico ou inferido.
            </p>
            <p>
              Questões disponíveis: {questions.length} de {quizLength}. Revise o
              Manual da {moduleId.toUpperCase()} antes de ampliar o material.
            </p>
          </section>
        )}

      {guidanceState.status === "loaded" &&
        questions.length === quizLength &&
        completed && (
          <BlockQuizResults
            responses={responses}
            score={score}
            moduleId={moduleId}
            block={selectedBlock}
            onRestart={() => resetQuiz(moduleId, selectedBlock)}
          />
        )}
      {guidanceState.status === "loaded" &&
        questions.length === quizLength &&
        !completed && (
          <BlockQuizQuestionPanel
            question={currentQuestion}
            questionIndex={questionIndex}
            block={selectedBlock}
            totalQuestions={quizLength}
            moduleId={moduleId}
            answeredCount={responses.length}
            selectedOptionId={selectedOptionId}
            submitted={submitted}
            onSelect={setSelectedOptionId}
            onConfirm={confirmAnswer}
            onNext={continueQuiz}
          />
        )}

      <footer className="quiz-footnote">
        <ExternalLink href={currentCatalog.manualUrl}>
          Consultar Manual oficial da {moduleId.toUpperCase()}
        </ExternalLink>
        <span>
          Leiaute {currentCatalog.layout} · {currentCatalog.scope}
        </span>
      </footer>
    </div>
  );
}
