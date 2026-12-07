import { useEffect, useState } from "react";
import { Activity, FlaskConical, Globe2, LayoutDashboard, MessageSquare } from "lucide-react";
import AppLayout from "../components/layout/AppLayout.jsx";
import Sidebar from "../components/layout/Sidebar.jsx";
import Topbar from "../components/layout/Topbar.jsx";
import ApiExplorerPage from "../pages/ApiExplorerPage.jsx";
import ModalPlaygroundPage from "../pages/ModalPlaygroundPage.jsx";
import OverviewPage from "../pages/OverviewPage.jsx";
import StateManagementPage from "../pages/StateManagementPage.jsx";
import UiPlaygroundPage from "../pages/UiPlaygroundPage.jsx";
import { ReduxCartDock } from "../components/state/ReduxCartDock.jsx";
import Toast from "../components/ui/Toast.jsx";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "UI playground", icon: FlaskConical },
  { label: "API explorer", icon: Globe2 },
  { label: "State management", icon: Activity },
  { label: "Modal playground", icon: MessageSquare },
];

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const pageProps = { onNotify: setToast, onNavigate: setActivePage };

  function renderPage() {
    switch (activePage) {
      case "UI playground":
        return <UiPlaygroundPage {...pageProps} />;
      case "API explorer":
        return <ApiExplorerPage />;
      case "State management":
        return <StateManagementPage />;
      case "Modal playground":
        return <ModalPlaygroundPage />;
      default:
        return <OverviewPage {...pageProps} />;
    }
  }

  return (
    <AppLayout
      sidebar={<Sidebar activePage={activePage} navigation={navigation} onNavigate={setActivePage} onNotify={setToast} />}
      topbar={<Topbar activePage={activePage} onNotify={setToast} />}
    >
      <div className="page-content">
        {renderPage()}
        <AppFooter />
      </div>
      <ReduxCartDock />
      {toast && <Toast message={toast} onDismiss={() => setToast("")} />}
    </AppLayout>
  );
}

function AppFooter() {
  return (
    <footer className="page-footer">
      <span>Built for curious testers <span className="footer-spark">✳</span></span>
      <span>Orbit QA practice lab <span className="footer-divider">·</span> v1.0</span>
    </footer>
  );
}

export default App;
