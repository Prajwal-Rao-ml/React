import { Bell, ChevronDown, Search } from "lucide-react";

export default function Topbar({ activePage, onNotify }) {
  return (
    <header className="topbar">
      <div className="breadcrumb"><span>Acme Corporation</span><span className="crumb-slash">/</span><strong>{activePage}</strong></div>
      <div className="topbar-actions">
        <label className="global-search">
          <Search size={15} />
          <input aria-label="Search workspace" placeholder="Search anything..." onKeyDown={(event) => event.key === "Enter" && onNotify(`Searching for “${event.currentTarget.value}”`)} />
          <kbd>Ctrl K</kbd>
        </label>
        <button className="icon-button notification-button" aria-label="Notifications" onClick={() => onNotify("You're all caught up.")}><Bell size={17} /><i /></button>
        <button className="top-profile" onClick={() => onNotify("Account menu opened.")}><span className="profile-avatar">AM</span><span>Alex Morgan</span><ChevronDown size={14} /></button>
      </div>
    </header>
  );
}
