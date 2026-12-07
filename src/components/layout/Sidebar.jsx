import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  CircleHelp,
  Settings2,
  Sparkles,
} from "lucide-react";

export default function Sidebar({ activePage, navigation, onNavigate, onNotify }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#" onClick={(event) => event.preventDefault()} aria-label="Orbit QA home">
        <span className="brand-mark"><Sparkles size={18} /></span>
        <span>orbit<span className="brand-light">qa</span></span>
      </a>
      <div className="workspace-switcher">
        <span className="workspace-avatar">O</span>
        <span className="workspace-copy"><strong>Orbit workspace</strong><small>Free plan</small></span>
        <ChevronDown size={15} />
      </div>
      <div className="nav-caption">WORKSPACE</div>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map(({ label, icon: Icon }) => (
          <button
            className={`nav-item ${activePage === label ? "active" : ""}`}
            key={label}
            onClick={() => onNavigate(label)}
            aria-current={activePage === label ? "page" : undefined}
            data-testid={`nav-${label.toLowerCase().replaceAll(" ", "-")}`}
          >
            <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
            {label === "UI playground" && <span className="nav-count">6</span>}
          </button>
        ))}
      </nav>
      <div className="nav-caption tools-caption">TOOLS</div>
      <button className="nav-item" onClick={() => onNotify("Test guides are coming soon.")}>
        <BookOpen size={17} strokeWidth={1.8} /><span>Test guides</span><ArrowUpRight className="nav-end-icon" size={14} />
      </button>
      <button className="nav-item" onClick={() => onNotify("Settings are ready for you to explore.")}>
        <Settings2 size={17} strokeWidth={1.8} /><span>Settings</span>
      </button>
      <div className="sidebar-bottom">
        <div className="help-card">
          <span className="help-icon"><CircleHelp size={17} /></span>
          <strong>Need a hand?</strong>
          <p>Start with a quick guide to the practice lab.</p>
          <button onClick={() => onNotify("Guide opened in a new tab.")}>Explore guides <ArrowRight size={13} /></button>
        </div>
        <button className="profile-button" onClick={() => onNotify("Signed in as Alex Morgan.")}>
          <span className="profile-avatar">AM</span>
          <span className="profile-copy"><strong>Alex Morgan</strong><small>Personal workspace</small></span>
          <MoreDots />
        </button>
      </div>
    </aside>
  );
}

function MoreDots() {
  return <span className="more-dots" aria-hidden="true"><i /><i /><i /></span>;
}
