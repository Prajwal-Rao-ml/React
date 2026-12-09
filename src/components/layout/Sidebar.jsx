import {
  ArrowRight,
  ChevronDown,
  CircleHelp,
  Settings2,
  Sparkles,
} from "lucide-react";
import { useTranslation } from "../../context/TranslationContext.jsx";

export default function Sidebar({ activePage, navigation, onNavigate, onNotify }) {
  const { t } = useTranslation();

  return (
    <aside className="sidebar">
      <a className="brand" href="#/dashboard" onClick={(event) => { event.preventDefault(); onNavigate("Dashboard"); }} aria-label="Northstar ERP dashboard">
        <span className="brand-mark"><Sparkles size={18} /></span>
        <span>northstar<span className="brand-light">.erp</span></span>
      </a>
      <div className="workspace-switcher">
        <span className="workspace-avatar">A</span>
        <span className="workspace-copy"><strong>Acme Corporation</strong><small>Business plan</small></span>
        <ChevronDown size={15} />
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map(({ section, items }) => (
          <div className="nav-section" key={section}>
            <div className="nav-caption">{t(section.toLowerCase())}</div>
            {items.map(({ label, icon: Icon }) => (
              <button
                className={`nav-item ${activePage === label ? "active" : ""}`}
                key={label}
                onClick={() => onNavigate(label)}
                aria-current={activePage === label ? "page" : undefined}
                data-testid={`nav-${label.toLowerCase().replaceAll(" ", "-")}`}
              >
                <Icon size={17} strokeWidth={1.8} /><span>{t(`nav.${label}`)}</span>
                {label === "Sales orders" && <span className="nav-count">8</span>}
              </button>
            ))}
          </div>
        ))}
      </nav>
      <button className="nav-item settings-link" onClick={() => onNotify("Workspace settings are ready to configure.")}>
        <Settings2 size={17} strokeWidth={1.8} /><span>Settings</span>
      </button>
      <div className="sidebar-bottom">
        <div className="help-card">
          <span className="help-icon"><CircleHelp size={17} /></span>
          <strong>Need a hand?</strong>
          <p>Visit the help center for workspace guidance.</p>
          <button onClick={() => onNotify("Help center opened.")}>Visit help center <ArrowRight size={13} /></button>
        </div>
        <button className="profile-button" onClick={() => onNotify("Signed in as Alex Morgan.")}>
          <span className="profile-avatar">AM</span>
          <span className="profile-copy"><strong>Alex Morgan</strong><small>Workspace admin</small></span>
          <MoreDots />
        </button>
      </div>
    </aside>
  );
}

function MoreDots() {
  return <span className="more-dots" aria-hidden="true"><i /><i /><i /></span>;
}
