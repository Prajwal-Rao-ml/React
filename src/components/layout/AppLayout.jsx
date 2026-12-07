export default function AppLayout({ sidebar, topbar, children }) {
  return (
    <div className="app-shell">
      {sidebar}
      <main className="main-area">
        {topbar}
        {children}
      </main>
    </div>
  );
}
