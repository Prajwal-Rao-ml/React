import { ArrowUpRight, Command } from "lucide-react";

export default function Topbar({ activePage, onNotify }) {
  return (
    <header className="topbar">
      <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{activePage}</strong></div>
      <div className="topbar-actions">
        <div className="system-status"><span className="status-dot" /> All systems operational</div>
        <button className="icon-button" aria-label="Keyboard shortcuts" onClick={() => onNotify("Tip: use Tab to move through testable controls.")}><Command size={17} /></button>
        <button className="top-help" onClick={() => onNotify("Welcome to the Orbit QA practice lab.")}>Help <ArrowUpRight size={13} /></button>
      </div>
    </header>
  );
}
