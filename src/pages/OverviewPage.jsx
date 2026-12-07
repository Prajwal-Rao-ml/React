import { Beaker, Gauge, Globe2, Sparkles } from "lucide-react";
import { useAutomation } from "../context/AutomationContext.jsx";
import PageHeading from "../components/layout/PageHeading.jsx";
import QuickRunCard from "../components/overview/QuickRunCard.jsx";
import PracticeScenarios from "../components/overview/PracticeScenarios.jsx";
import StatCard from "../components/overview/StatCard.jsx";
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
      <section className="stat-grid" aria-label="Practice lab overview">
        <StatCard label="UI scenarios" value="12" change="+3 this week" icon={Beaker} tint="lavender" trend="up" />
        <StatCard label="API endpoints" value="8" change="Ready to test" icon={Globe2} tint="mint" />
        <StatCard label="Automation runs" value={String(runs).padStart(2, "0")} change={lastRun ? `Last run ${lastRun}` : "No runs yet"} icon={Gauge} tint="peach" />
        <StatCard label="Practice streak" value="4 days" change="You're on a roll" icon={Sparkles} tint="blue" />
      </section>
      <section className="content-grid">
        <PracticeScenarios onNavigate={onNavigate} />
        <QuickRunCard runs={runs} lastRun={lastRun} isRunning={isRunning} onRun={runDemo} />
      </section>
      <TeamDirectory onNotify={onNotify} />
    </>
  );
}
