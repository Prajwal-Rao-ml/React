import { Check, Code2, FlaskConical, LoaderCircle, Play } from "lucide-react";
import Panel from "../ui/Panel.jsx";

export default function QuickRunCard({ runs, lastRun, isRunning, onRun }) {
  return (
    <Panel className="activity-panel">
      <div className="panel-heading">
        <div><h2>Quick run</h2><p>Context-powered demo workflow</p></div>
        <span className="live-pill"><span /> READY</span>
      </div>
      <div className="quick-run-card">
        <div className="run-orbit"><div><FlaskConical size={21} /></div><span className="orbit-dot" /></div>
        <div className="run-copy">
          <strong>Smoke test workflow</strong>
          <span>{isRunning ? "Checking the practice environment..." : "3 checks · about 1 second"}</span>
        </div>
        <button className="run-button" onClick={onRun} disabled={isRunning} data-testid="run-smoke-test" aria-label="Run smoke test">
          {isRunning ? <LoaderCircle className="spin" size={16} /> : <Play size={14} fill="currentColor" />}
        </button>
      </div>
      <div className="run-summary">
        <span className="check-mark"><Check size={12} /></span>
        <span>{runs ? `${runs} successful run${runs === 1 ? "" : "s"}` : "No runs yet"}</span>
        <span className="run-time">{lastRun || "Ready when you are"}</span>
      </div>
      <div className="automation-note">
        <Code2 size={15} /><span>Automate these flows with <b>Python + Selenium</b></span>
      </div>
    </Panel>
  );
}
