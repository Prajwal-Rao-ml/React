import { Play } from "lucide-react";

export default function PageHeading({ title, description, onStart }) {
  return (
    <section className="welcome-row">
      <div>
        <div className="eyebrow"><span className="eyebrow-dot" /> SELENIUM PRACTICE ENVIRONMENT</div>
        <h1>{title}</h1>
        <p className="welcome-subtitle">{description}</p>
      </div>
      {onStart && (
        <button className="primary-button" onClick={onStart} data-testid="start-practicing">
          <Play size={15} fill="currentColor" /> Start practicing
        </button>
      )}
    </section>
  );
}
