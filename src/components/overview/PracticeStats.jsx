import { Beaker, Gauge, Globe2, Sparkles } from "lucide-react";
import { useAutomation } from "../../context/AutomationContext.jsx";
import StatCard from "./StatCard.jsx";

export default function PracticeStats() {
  const { runs, lastRun } = useAutomation();
  return (
    <section className="stat-grid" aria-label="Practice lab overview">
      <StatCard label="UI scenarios" value="12" change="+3 this week" icon={Beaker} tint="lavender" trend="up" />
      <StatCard label="API endpoints" value="8" change="Ready to test" icon={Globe2} tint="mint" />
      <StatCard label="Automation runs" value={String(runs).padStart(2, "0")} change={lastRun ? `Last run ${lastRun}` : "No runs yet"} icon={Gauge} tint="peach" />
      <StatCard label="Practice streak" value="4 days" change="You're on a roll" icon={Sparkles} tint="blue" />
    </section>
  );
}
