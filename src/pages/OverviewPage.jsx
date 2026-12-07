import { useAutomation } from "../context/AutomationContext.jsx";
import PageHeading from "../components/layout/PageHeading.jsx";
import QuickRunCard from "../components/overview/QuickRunCard.jsx";
import PracticeScenarios from "../components/overview/PracticeScenarios.jsx";
import PracticeStats from "../components/overview/PracticeStats.jsx";
import TeamDirectory from "../components/team/TeamDirectory.jsx";

export default function OverviewPage({ onNavigate, onNotify }) {
  const { runs, lastRun, isRunning, runDemo } = useAutomation();
  return (
    <>
      <PageHeading
        title="Good morning, Alex"
        description="Your friendly playground for web and API automation."
        onStart={() => onNavigate("UI playground")}
      />
      <PracticeStats />
      <section className="content-grid">
        <PracticeScenarios onNavigate={onNavigate} />
        <QuickRunCard runs={runs} lastRun={lastRun} isRunning={isRunning} onRun={runDemo} />
      </section>
      <TeamDirectory onNotify={onNotify} />
    </>
  );
}
