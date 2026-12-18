import { lazy, type Dispatch, type SetStateAction } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import {
  EcdCases,
  EcdErrorCenter,
  EcdJourney,
  EcdLanding,
  EcdLibrary,
} from "./EcdModule";
import {
  EcfCases,
  EcfErrorCenter,
  EcfJourney,
  EcfLanding,
  EcfLibrary,
} from "./EcfModule";
import type {
  EcdLevelId,
  EcdProgress,
  EcfLevelId,
  EcfProgress,
} from "../data/learningLevels";
import { IncentiveTopicPage, IncentivesPage } from "./IncentivesModule";
import { GlossaryPage } from "./GlossaryModule";
import { SimulatorsPage } from "./TaxSimulator";
import { BlockQuiz } from "./BlockQuiz";
import { IntegrationFlowPage } from "./IntegrationFlowPage";
import { ErrorHub } from "./ErrorHub";
import { FilingTimeline } from "./FilingTimeline";
import { InteractiveExplorer } from "./LearningHubs";
import { CriticalTopicsPage } from "./CriticalTopics";
import { LearningPathsPage } from "./LearningPaths";
import { SeoTopicPage } from "./SeoTopics";
import { Dashboard } from "./Dashboard";
import { ProgressPage } from "./ProgressPage";
import {
  ChartOfAccountsPage,
  NotFoundPage,
  OfficialSourcesPage,
  OfficialTablesPage,
  SavedPagesPage,
} from "./StaticPages";
import type { SavedPage } from "./savedPages";

const RecordPage = lazy(async () => ({
  default: (await import("./RecordAtlas")).RecordPage,
}));
const RecordsBlockPage = lazy(async () => ({
  default: (await import("./RecordAtlas")).RecordsBlockPage,
}));
const RecordsIndex = lazy(async () => ({
  default: (await import("./RecordAtlas")).RecordsIndex,
}));
const TaxSimulator = lazy(async () => ({
  default: (await import("./TaxSimulator")).TaxSimulator,
}));
const ValidationPractice = lazy(async () => ({
  default: (await import("./ValidationPractice")).ValidationPractice,
}));

type AppRoutesProps = {
  ecfProgress: EcfProgress;
  ecdProgress: EcdProgress;
  setEcfProgress: Dispatch<SetStateAction<EcfProgress>>;
  setEcdProgress: Dispatch<SetStateAction<EcdProgress>>;
  recentPages: SavedPage[];
  favoritePages: SavedPage[];
  onRemoveFavorite: (href: string) => void;
};

function renderGeneralRoutes({
  ecfProgress,
  ecdProgress,
  setEcfProgress,
  setEcdProgress,
  recentPages,
  favoritePages,
  onRemoveFavorite,
}: AppRoutesProps) {
  return (
    <>
      <Route
        path="/"
        element={
          <Dashboard
            ecfProgress={ecfProgress}
            ecdProgress={ecdProgress}
            recentPages={recentPages}
            favoritePages={favoritePages}
          />
        }
      />
      <Route
        path="/favoritos"
        element={
          <SavedPagesPage pages={favoritePages} onRemove={onRemoveFavorite} />
        }
      />
      <Route path="/blocos" element={<Navigate to="/ecf/blocos" replace />} />
      <Route path="/trilha" element={<Navigate to="/ecf/trilha" replace />} />
      <Route path="/visao-geral" element={<Navigate to="/ecf" replace />} />
      <Route path="/simular" element={<Navigate to="/simulador" replace />} />
      <Route path="/simulador" element={<TaxSimulator />} />
      <Route path="/simulador-registro" element={<ValidationPractice />} />
      <Route path="/simuladores" element={<SimulatorsPage />} />
      <Route path="/exercicios/blocos" element={<BlockQuiz />} />
      <Route path="/integracao-ecd-ecf" element={<IntegrationFlowPage />} />
      <Route path="/linha-do-tempo" element={<FilingTimeline />} />
      <Route path="/central-de-erros" element={<ErrorHub />} />
      <Route path="/temas-fiscais" element={<CriticalTopicsPage />} />
      <Route path="/jornadas" element={<LearningPathsPage />} />
      <Route path="/guias/:topicId" element={<SeoTopicPage />} />
      <Route
        path="/exercicios"
        element={<Navigate to="/ecf/casos" replace />}
      />
      <Route path="/tabelas" element={<OfficialTablesPage />} />
      <Route path="/plano-contas" element={<ChartOfAccountsPage />} />
      <Route path="/glossario" element={<GlossaryPage />} />
      <Route path="/fontes" element={<OfficialSourcesPage />} />
      <Route path="/incentivos" element={<IncentivesPage />} />
      <Route path="/incentivos/:topicId" element={<IncentiveTopicPage />} />
      <Route
        path="/progresso"
        element={
          <ProgressPage
            ecfProgress={ecfProgress}
            ecdProgress={ecdProgress}
            onReset={() => {
              setEcfProgress({});
              setEcdProgress({});
            }}
            onImport={(ecf, ecd) => {
              setEcfProgress(ecf);
              setEcdProgress(ecd);
            }}
          />
        }
      />
      <Route path="/configuracoes" element={<Navigate to="/" replace />} />
    </>
  );
}

function renderEcdRoutes({ ecdProgress, setEcdProgress }: AppRoutesProps) {
  return (
    <>
      <Route path="/ecd" element={<EcdLanding />} />
      <Route
        path="/ecd/explorador"
        element={<InteractiveExplorer moduleId="ecd" />}
      />
      <Route path="/ecd/blocos" element={<RecordsIndex moduleId="ecd" />} />
      <Route
        path="/ecd/blocos/:blockCode"
        element={<RecordsBlockPage moduleId="ecd" />}
      />
      <Route
        path="/ecd/registros"
        element={<Navigate to="/ecd/blocos" replace />}
      />
      <Route
        path="/ecd/registros/:code"
        element={<RecordPage moduleId="ecd" />}
      />
      <Route
        path="/ecd/trilha"
        element={<Navigate to="/ecd/trilha/iniciante" replace />}
      />
      <Route
        path="/ecd/trilha/:level"
        element={
          <EcdJourney
            completedByLevel={ecdProgress}
            onCompleteStage={(levelId: EcdLevelId, stageId: string) => {
              setEcdProgress((previous) => {
                const completed = previous[levelId] ?? [];
                if (completed.includes(stageId)) return previous;
                return {
                  ...previous,
                  [levelId]: [...completed, stageId],
                };
              });
            }}
          />
        }
      />
    </>
  );
}

function renderEcfRoutes({ ecfProgress, setEcfProgress }: AppRoutesProps) {
  return (
    <>
      <Route path="/ecf" element={<EcfLanding />} />
      <Route
        path="/ecf/explorador"
        element={<InteractiveExplorer moduleId="ecf" />}
      />
      <Route path="/ecf/blocos" element={<RecordsIndex moduleId="ecf" />} />
      <Route
        path="/ecf/blocos/:blockCode"
        element={<RecordsBlockPage moduleId="ecf" />}
      />
      <Route
        path="/ecf/registros"
        element={<Navigate to="/ecf/blocos" replace />}
      />
      <Route
        path="/ecf/registros/:code"
        element={<RecordPage moduleId="ecf" />}
      />
      <Route
        path="/ecf/trilha"
        element={<Navigate to="/ecf/trilha/iniciante" replace />}
      />
      <Route
        path="/ecf/trilha/:level"
        element={
          <EcfJourney
            completedByLevel={ecfProgress}
            onCompleteStage={(levelId: EcfLevelId, stageId: string) => {
              setEcfProgress((previous) => {
                const completed = previous[levelId] ?? [];
                if (completed.includes(stageId)) return previous;
                return {
                  ...previous,
                  [levelId]: [...completed, stageId],
                };
              });
            }}
          />
        }
      />
    </>
  );
}

export function AppRoutes(props: AppRoutesProps) {
  return (
    <Routes>
      {renderGeneralRoutes(props)}
      {renderEcdRoutes(props)}
      {renderEcfRoutes(props)}
      <Route path="/ecf/casos" element={<EcfCases />} />
      <Route path="/ecf/erros" element={<EcfErrorCenter />} />
      <Route path="/ecf/biblioteca" element={<EcfLibrary />} />
      <Route path="/ecd/casos" element={<EcdCases />} />
      <Route path="/ecd/erros" element={<EcdErrorCenter />} />
      <Route path="/ecd/biblioteca" element={<EcdLibrary />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
