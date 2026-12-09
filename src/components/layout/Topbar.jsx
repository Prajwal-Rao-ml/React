import { Bell, ChevronDown, Moon, Search, Sun } from "lucide-react";
import { useTranslation } from "../../context/TranslationContext.jsx";
import DocumentUpload from "./DocumentUpload.jsx";

export default function Topbar({ activePage, language, onChangeLanguage, theme, onToggleTheme, onNotify }) {
  const { t } = useTranslation();

  return (
    <header className="topbar">
      <div className="breadcrumb"><span>Acme Corporation</span><span className="crumb-slash">/</span><strong>{t(`page.${activePage}`)}</strong></div>
      <div className="topbar-actions">
        <label className="global-search">
          <Search size={15} />
          <input aria-label="Search workspace" placeholder={t("searchWorkspace")} onKeyDown={(event) => event.key === "Enter" && onNotify(`Searching for “${event.currentTarget.value}”`)} />
          <kbd>Ctrl K</kbd>
        </label>
        <DocumentUpload onNotify={onNotify} />
        <label className="language-control">
          <span className="visually-hidden">{t("language")}</span>
          <select aria-label={t("language")} data-testid="language-select" value={language} onChange={(event) => onChangeLanguage(event.currentTarget.value)}>
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </label>
        <button className="icon-button theme-toggle" type="button" aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"} data-testid="theme-toggle" onClick={onToggleTheme}>
          {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        <button className="icon-button notification-button" aria-label="Notifications" onClick={() => onNotify("You're all caught up.")}><Bell size={17} /><i /></button>
        <button className="top-profile" onClick={() => onNotify("Account menu opened.")}><span className="profile-avatar">AM</span><span>Alex Morgan</span><ChevronDown size={14} /></button>
      </div>
    </header>
  );
}
