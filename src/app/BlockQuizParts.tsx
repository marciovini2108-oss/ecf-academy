import { useEffect, useRef, type RefObject } from "react";
import { Link } from "react-router-dom";
import type { FilingModule } from "../data/recordBlockNames";
import type { BlockQuizQuestion } from "./blockQuizData";

const moduleLabels: Record<FilingModule, string> = { ecf: "ECF", ecd: "ECD" };

export type QuizResponse = {
  question: BlockQuizQuestion;
  selectedOptionId: string;
};

export function BlockQuizSetup({
  moduleId,
  block,
  blocks,
  onModuleChange,
  onBlockChange,
}: {
  moduleId: FilingModule;
  block: string;
  blocks: string[];
  onModuleChange: (moduleId: FilingModule) => void;
  onBlockChange: (block: string) => void;
}) {
  return (
    <section className="quiz-setup" aria-label="Configuração do quiz">
      <h2 className="quiz-setup-title">Configure sua atividade</h2>
      <div className="quiz-setup-controls">
        <label>
          Escrituração
          <select
            value={moduleId}
            onChange={(event) => {
              const value = event.currentTarget.value;
              if (value === "ecf" || value === "ecd") onModuleChange(value);
            }}
          >
            <option value="ecf">ECF</option>
            <option value="ecd">ECD</option>
          </select>
        </label>
        <label>
          Bloco
          <select
            value={block}
            onChange={(event) => onBlockChange(event.currentTarget.value)}
          >
            {blocks.map((code) => (
              <option value={code} key={code}>
                Bloco {code}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}

export function BlockQuizScopeNotice({
  moduleId,
  layout,
  scope,
}: {
  moduleId: FilingModule;
  layout: string;
  scope: string;
}) {
  return (
    <>
      <p className="quiz-review-notice">
        As perguntas usam dados indexados do Leiaute {layout} · {scope}. A
        extração documental ainda requer validação técnica humana; confirme cada
        resposta no Manual aplicável ao período.
      </p>
      {moduleId === "ecf" && (
        <p className="quiz-review-notice">
          O Bloco S permanece fora das atividades conforme o escopo vigente do
          projeto.
        </p>
      )}
    </>
  );
}

export function BlockQuizQuestionPanel({
  moduleId,
  question,
  questionIndex,
  block,
  totalQuestions,
  answeredCount,
  selectedOptionId,
  submitted,
  onSelect,
  onConfirm,
  onNext,
}: {
  moduleId: FilingModule;
  question: BlockQuizQuestion;
  questionIndex: number;
  block: string;
  totalQuestions: number;
  answeredCount: number;
  selectedOptionId: string;
  submitted: boolean;
  onSelect: (optionId: string) => void;
  onConfirm: () => void;
  onNext: () => void;
}) {
  const questionHeadingRef = useRef<HTMLHeadingElement>(null);
  const feedbackHeadingRef = useRef<HTMLHeadingElement>(null);
  const previousQuestionId = useRef(question.id);
  const correctOption = question.options.find(
    (option) => option.id === question.correctOptionId,
  );
  const selectedOption = question.options.find(
    (option) => option.id === selectedOptionId,
  );
  const isCorrect = selectedOptionId === question.correctOptionId;
  const completedQuestions = Math.min(answeredCount, totalQuestions);

  useEffect(() => {
    if (submitted) {
      feedbackHeadingRef.current?.focus();
    } else if (previousQuestionId.current !== question.id) {
      questionHeadingRef.current?.focus();
    }
    previousQuestionId.current = question.id;
  }, [question.id, submitted]);

  return (
    <section
      className="quiz-question"
      aria-labelledby="block-quiz-question"
    >
      <header className="quiz-question-meta">
        <span>
          {moduleLabels[moduleId]} · Bloco {block}
        </span>
        <span>
          Questão {Math.min(questionIndex + 1, 4)}
        </span>
      </header>
      <div className="quiz-progress-copy">
        <div className="quiz-progress-label">
          <span>
            Pergunta {questionIndex + 1} de {totalQuestions}
          </span>
          <span>
            {completedQuestions} de {totalQuestions} respondidas
          </span>
        </div>
        <progress
          value={completedQuestions}
          max={totalQuestions}
          aria-label={`Progresso: ${completedQuestions} de ${totalQuestions}`}
        />
      </div>
      <div className="quiz-prompt-card">
        <h2 id="block-quiz-question" ref={questionHeadingRef} tabIndex={-1}>
          {question.prompt}
        </h2>
      </div>
      <fieldset className="quiz-options">
        <legend className="visually-hidden">Escolha uma resposta</legend>
        {question.options.map((option) => {
          const optionCorrect = option.id === question.correctOptionId;
          const optionSelected = option.id === selectedOptionId;
          const stateClass = submitted
            ? optionCorrect
              ? "is-correct"
              : optionSelected
                ? "is-incorrect"
                : ""
            : "";
          return (
            <label
              className={`quiz-option-card${stateClass ? ` ${stateClass}` : ""}${optionSelected ? " is-selected" : ""}`}
              key={option.id}
            >
              <input
                type="radio"
                name="block-quiz-answer"
                value={option.id}
                checked={optionSelected}
                disabled={submitted}
                onChange={() => onSelect(option.id)}
              />
              <span className="quiz-option-label">{option.label}</span>
              {submitted && optionCorrect && (
                <span className="quiz-option-state is-correct">
                  Resposta correta
                </span>
              )}
              {submitted && optionSelected && !optionCorrect && (
                <span className="quiz-option-state is-incorrect">
                  Sua seleção
                </span>
              )}
            </label>
          );
        })}
      </fieldset>
      {!submitted ? (
        <button
          className="quiz-primary-action"
          type="button"
          disabled={!selectedOptionId}
          onClick={onConfirm}
        >
          Confirmar resposta
        </button>
      ) : (
        <BlockQuizAnswerFeedback
          moduleId={moduleId}
          question={question}
          questionIndex={questionIndex}
          totalQuestions={totalQuestions}
          isCorrect={isCorrect}
          correctOption={correctOption}
          selectedOption={selectedOption}
          headingRef={feedbackHeadingRef}
          onNext={onNext}
        />
      )}
    </section>
  );
}

function BlockQuizAnswerFeedback({
  moduleId,
  question,
  questionIndex,
  totalQuestions,
  isCorrect,
  correctOption,
  selectedOption,
  headingRef,
  onNext,
}: {
  moduleId: FilingModule;
  question: BlockQuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  isCorrect: boolean;
  correctOption: BlockQuizQuestion["options"][number] | undefined;
  selectedOption: BlockQuizQuestion["options"][number] | undefined;
  headingRef: RefObject<HTMLHeadingElement>;
  onNext: () => void;
}) {
  return (
    <div
      className={`quiz-explanation ${isCorrect ? "is-correct" : "is-review"}`}
    >
      <h3 ref={headingRef} tabIndex={-1}>
        {isCorrect ? "Resposta correta!" : "Vamos entender essa questão."}
      </h3>
      {selectedOption && !isCorrect && (
        <p>
          <strong>Sobre sua escolha:</strong>{" "}
          {selectedOption.sourceRecordCode !== question.recordCode
            ? `esta alternativa está associada ao Registro ${selectedOption.sourceRecordCode}, enquanto a pergunta trata do Registro ${question.recordCode}.`
            : `esta alternativa não corresponde à informação solicitada para o Registro ${question.recordCode}.`}
        </p>
      )}
      {!isCorrect && correctOption && (
        <p>
          <strong>Resposta correta:</strong> {correctOption.label}
        </p>
      )}
      <p>
        <strong>Por que esta resposta?</strong> {question.explanation}
      </p>
      <p className="quiz-source">
        Fonte: Manual da {moduleLabels[moduleId]}, Registro {question.recordCode}
        {question.manualPage ? `, p. ${question.manualPage}` : ""}. Conteúdo
        extraído; validação técnica humana pendente.
      </p>
      <div className="quiz-feedback-links">
        <Link
          className="quiz-review-link"
          to={`/${moduleId}/registros/${question.recordCode}`}
        >
          Revisar Registro {question.recordCode}
        </Link>
        {!isCorrect &&
          selectedOption &&
          selectedOption.sourceRecordCode !== question.recordCode && (
            <Link
              className="quiz-review-link"
              to={`/${moduleId}/registros/${selectedOption.sourceRecordCode}`}
            >
              Revisar Registro {selectedOption.sourceRecordCode} da alternativa
            </Link>
          )}
      </div>
      <button type="button" className="quiz-primary-action" onClick={onNext}>
        {questionIndex + 1 === totalQuestions
          ? "Ver resultado"
          : "Próxima questão"}
      </button>
    </div>
  );
}

export function BlockQuizResults({
  responses,
  score,
  moduleId,
  block,
  onRestart,
}: {
  responses: QuizResponse[];
  score: number;
  moduleId: FilingModule;
  block: string;
  onRestart: () => void;
}) {
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const percentage = Math.round((score / responses.length) * 100);
  const misses = responses.filter(
    (response) =>
      response.selectedOptionId !== response.question.correctOptionId,
  );
  const incorrectCount = misses.length;

  useEffect(() => {
    resultHeadingRef.current?.focus();
  }, []);

  return (
    <section className="quiz-result" aria-labelledby="quiz-result-title">
      <p className="eyebrow">
        Atividade concluída · {moduleLabels[moduleId]} · Bloco {block}
      </p>
      <h2 id="quiz-result-title" ref={resultHeadingRef} tabIndex={-1}>
        Quiz concluído
      </h2>
      <div
        className="quiz-result-overview"
        role="group"
        aria-label="Desempenho no quiz"
      >
        <div className="quiz-result-metrics">
          <div>
            <span>Respostas corretas</span>
            <strong>{score}</strong>
          </div>
          <div>
            <span>Respostas incorretas</span>
            <strong>{incorrectCount}</strong>
          </div>
          <div>
            <span>Aproveitamento</span>
            <strong>{percentage}%</strong>
          </div>
        </div>
        <progress
          value={score}
          max={responses.length}
          aria-label={`Desempenho: ${score} de ${responses.length} respostas corretas`}
        />
      </div>
      <h3 id="quiz-result-review-title">Revisão das respostas</h3>
      <ol id="quiz-result-review">
        {responses.map(({ question, selectedOptionId }, index) => {
          const correct = selectedOptionId === question.correctOptionId;
          const correctAnswer = question.options.find(
            (option) => option.id === question.correctOptionId,
          );
          const selectedAnswer = question.options.find(
            (option) => option.id === selectedOptionId,
          );
          return (
            <li
              className={correct ? "is-correct" : "is-incorrect"}
              key={question.id}
            >
              <div className="quiz-result-item-heading">
                <strong>
                  Questão {index + 1} · Registro {question.recordCode}
                </strong>
                <span className={correct ? "is-correct" : "is-incorrect"}>
                  {correct ? "Correta" : "Revisar"}
                </span>
              </div>
              <p className="quiz-result-prompt">{question.prompt}</p>
              {selectedAnswer && (
                <p>
                  <strong>Sua resposta:</strong> {selectedAnswer.label}
                </p>
              )}
              {!correct && correctAnswer && (
                <p>
                  <strong>Resposta correta:</strong> {correctAnswer.label}
                </p>
              )}
              <p>
                <strong>Justificativa:</strong> {question.explanation}
              </p>
              <Link to={`/${moduleId}/registros/${question.recordCode}`}>
                Estudar Registro {question.recordCode}
              </Link>
            </li>
          );
        })}
      </ol>
      <div className="quiz-result-actions">
        <button type="button" className="quiz-primary-action" onClick={onRestart}>
          Refazer quiz
        </button>
        <Link className="quiz-review-link" to="#quiz-result-review">
          Rever respostas
        </Link>
        <Link className="quiz-review-link" to={`/${moduleId}/blocos/${block}`}>
          Voltar ao Bloco {block}
        </Link>
      </div>
    </section>
  );
}
