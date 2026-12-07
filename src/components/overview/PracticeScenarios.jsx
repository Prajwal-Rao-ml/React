import { ArrowRight, ShoppingBag, Terminal, Users } from "lucide-react";
import Panel from "../ui/Panel.jsx";
import ScenarioCard from "./ScenarioCard.jsx";

export default function PracticeScenarios({ onNavigate }) {
  return (
    <Panel className="scenarios-panel">
      <div className="panel-heading">
        <div><h2>Practice scenarios</h2><p>Pick up where you left off</p></div>
        <button className="text-button" onClick={() => onNavigate("UI playground")}>View all <ArrowRight size={14} /></button>
      </div>
      <div className="scenario-list">
        <ScenarioCard icon={Users} tint="lavender" title="Team directory" description="Search, add, and remove team members" tag="UI" progress={72} onClick={() => onNavigate("UI playground")} />
        <ScenarioCard icon={Terminal} tint="mint" title="API explorer" description="Send requests and inspect responses" tag="API" progress={40} onClick={() => onNavigate("API explorer")} />
        <ScenarioCard icon={ShoppingBag} tint="peach" title="State & interactions" description="Practice Redux and Context-driven UI" tag="STATE" progress={18} onClick={() => onNavigate("State management")} />
      </div>
    </Panel>
  );
}
