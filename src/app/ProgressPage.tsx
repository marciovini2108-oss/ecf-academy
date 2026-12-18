import { useState } from "react";
import { Link } from "react-router-dom";
import type { EcdProgress, EcfProgress } from "../data/learningLevels";
import { buildTracks, summarizeTracks } from "./progressTracks";
import { ProgressTransfer } from "./ProgressTransfer";

export function ProgressPage({
  ecfProgress,
  ecdProgress,
  onReset,
  onImport,
}: {
  ecfProgress: EcfProgress;
  ecdProgress: EcdProgress;
  onReset: () => void;
  onImport: (ecf: EcfProgress, ecd: EcdProgress) => void;
}) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [resetComplete, setResetComplete] = useState(false);
  const tracks = buildTracks(ecfProgress, ecdProgress);
  const { completedStages, allStages } = summarizeTracks(tracks);

  return (
    <div className="ecd-page progress-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Aprendizado</p>
        <h1>Progresso das trilhas</h1>
        <p>
          Seu progresso é salvo neste navegador e pode ser retomado nas próximas
          visitas.
        </p>
      </header>
      <section className="progress-overview" aria-label="Resumo de progresso">
        <div>
          <strong>
            {completedStages} de {allStages}
          </strong>
          <span>etapas concluídas</span>
        </div>
        <progress
          value={completedStages}
          max={allStages}
          aria-label="Progresso total das trilhas"
        />
        <button
          className="reset-progress-button"
          type="button"
          disabled={completedStages === 0}
          onClick={() => {
            setConfirmingReset(true);
            setResetComplete(false);
          }}
        >
          Redefinir progresso
        </button>
      </section>
      {confirmingReset && (
        <section
          className="reset-progress-confirmation"
          aria-label="Confirmar redefinição do progresso"
        >
          <p>Isso apagará as etapas concluídas salvas neste navegador.</p>
          <button
            type="button"
            onClick={() => {
              onReset();
              setConfirmingReset(false);
              setResetComplete(true);
            }}
          >
            Confirmar redefinição
          </button>
          <button type="button" onClick={() => setConfirmingReset(false)}>
            Cancelar
          </button>
        </section>
      )}
      {resetComplete && (
        <p className="progress-reset-status" role="status">
          O progresso salvo foi redefinido.
        </p>
      )}
      <ProgressTransfer
        ecfProgress={ecfProgress}
        ecdProgress={ecdProgress}
        onImport={(ecf, ecd) => {
          setResetComplete(false);
          onImport(ecf, ecd);
        }}
      />
      <section
        className="progress-track-list"
        aria-label="Progresso por trilha"
      >
        {tracks.map((track) => (
          <article
            className="progress-track-card"
            key={`${track.module}-${track.name}`}
          >
            <div>
              <p className="eyebrow">{track.module}</p>
              <h2>{track.name}</h2>
              <p>
                {track.complete} de {track.total} etapas concluídas
              </p>
            </div>
            <progress
              value={track.complete}
              max={track.total}
              aria-label={`Progresso ${track.module} ${track.name}`}
            />
            <Link to={track.href}>
              Continuar trilha <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
