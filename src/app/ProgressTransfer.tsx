import { useState, type ChangeEvent } from "react";
import {
  ecdLevels,
  ecfLevels,
  type EcdProgress,
  type EcfProgress,
} from "../data/learningLevels";
import { Icon } from "./icons";
import { isProgressMap } from "./usePersistentProgress";

function downloadProgress(ecf: EcfProgress, ecd: EcdProgress) {
  const blob = new Blob(
    [JSON.stringify({ app: "ecf-academy", version: 1, ecf, ecd }, null, 2)],
    { type: "application/json" },
  );
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "ecf-academy-progresso.json";
  link.click();
  URL.revokeObjectURL(url);
}

function readFileText(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === "string"
        ? resolve(reader.result)
        : reject(new Error("read"));
    reader.onerror = () => reject(new Error("read"));
    reader.readAsText(file);
  });
}

async function readProgressFile(file: File) {
  const parsed: unknown = JSON.parse(await readFileText(file));
  const data = parsed as { app?: unknown; ecf?: unknown; ecd?: unknown } | null;
  if (
    !data ||
    data.app !== "ecf-academy" ||
    !isProgressMap<EcfProgress>(data.ecf, ecfLevels) ||
    !isProgressMap<EcdProgress>(data.ecd, ecdLevels)
  ) {
    throw new Error("invalid");
  }
  return { ecf: data.ecf, ecd: data.ecd };
}

// Backup local em JSON: leva o progresso a outro navegador sem exigir conta.
export function ProgressTransfer({
  ecfProgress,
  ecdProgress,
  onImport,
}: {
  ecfProgress: EcfProgress;
  ecdProgress: EcdProgress;
  onImport: (ecf: EcfProgress, ecd: EcdProgress) => void;
}) {
  const [message, setMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  async function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const imported = await readProgressFile(file);
      onImport(imported.ecf, imported.ecd);
      setMessage({ text: "Progresso importado com sucesso.", isError: false });
    } catch {
      setMessage({
        text: "O arquivo não é um backup de progresso válido da ECF/ECD Academy.",
        isError: true,
      });
    }
    input.value = "";
  }

  return (
    <section className="progress-transfer" aria-label="Backup do progresso">
      <p>
        Sem conta ou servidor: leve seu progresso para outro navegador por um
        arquivo de backup.
      </p>
      <div className="progress-transfer-actions">
        <button
          type="button"
          onClick={() => downloadProgress(ecfProgress, ecdProgress)}
        >
          <Icon name="download" size={16} />
          Exportar progresso
        </button>
        <label className="progress-import-label">
          <Icon name="upload" size={16} />
          Importar progresso
          <input
            className="visually-hidden"
            type="file"
            accept="application/json,.json"
            onChange={(event) => void handleImport(event)}
          />
        </label>
      </div>
      {message && (
        <p
          className={message.isError ? "progress-transfer-error" : ""}
          role={message.isError ? "alert" : "status"}
        >
          {message.text}
        </p>
      )}
    </section>
  );
}
