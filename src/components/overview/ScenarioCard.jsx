import { ArrowRight } from "lucide-react";

export default function ScenarioCard({ icon: Icon, tint, title, description, tag, progress, onClick }) {
  return (
    <button className="scenario-item" onClick={onClick}>
      <span className={`scenario-icon ${tint}`}><Icon size={17} /></span>
      <span className="scenario-copy"><strong>{title}</strong><small>{description}</small></span>
      <span className="scenario-progress">
        <span className="progress-track"><i style={{ width: `${progress}%` }} /></span><small>{progress}%</small>
      </span>
      <span className="scenario-tag">{tag}</span><ArrowRight className="scenario-arrow" size={15} />
    </button>
  );
}
