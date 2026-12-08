import { useEffect, useState } from "react";
import {
  BarChart3,
  Boxes,
  ChartNoAxesCombined,
  CircleDollarSign,
  LayoutDashboard,
  ShoppingCart,
  Users,
} from "lucide-react";
import AppLayout from "../components/layout/AppLayout.jsx";
import Sidebar from "../components/layout/Sidebar.jsx";
import Topbar from "../components/layout/Topbar.jsx";
import ERPModulePage from "../pages/ERPModulePage.jsx";
import OverviewPage from "../pages/OverviewPage.jsx";
import Toast from "../components/ui/Toast.jsx";

const navigation = [
  { section: "WORKSPACE", items: [{ label: "Dashboard", icon: LayoutDashboard }] },
  {
    section: "BUSINESS",
    items: [
      { label: "Sales orders", icon: ShoppingCart },
      { label: "Inventory", icon: Boxes },
      { label: "Customers", icon: Users },
      { label: "Finance", icon: CircleDollarSign },
      { label: "Reports", icon: ChartNoAxesCombined },
    ],
  },
  { section: "INSIGHTS", items: [{ label: "Analytics", icon: BarChart3 }] },
];

const pages = ["Dashboard", "Sales orders", "Inventory", "Customers", "Finance", "Reports", "Analytics"];

function getPageFromHash() {
  const slug = window.location.hash.replace(/^#\/?/, "");
  return pages.find((page) => page.toLowerCase().replaceAll(" ", "-") === slug) || "Dashboard";
}

function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [toast, setToast] = useState("");

  useEffect(() => {
    function syncPageFromHash() {
      setActivePage(getPageFromHash());
    }
    window.addEventListener("hashchange", syncPageFromHash);
    return () => window.removeEventListener("hashchange", syncPageFromHash);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  function navigateTo(page) {
    const slug = page.toLowerCase().replaceAll(" ", "-");
    if (getPageFromHash() === page) {
      setActivePage(page);
      return;
    }
    window.location.hash = `/${slug}`;
  }

  const pageProps = { onNotify: setToast, onNavigate: navigateTo };

  function renderPage() {
    switch (activePage) {
      default:
        return activePage === "Dashboard"
          ? <OverviewPage {...pageProps} />
          : <ERPModulePage page={activePage} {...pageProps} />;
    }
  }

  return (
    <AppLayout
      sidebar={<Sidebar activePage={activePage} navigation={navigation} onNavigate={navigateTo} onNotify={setToast} />}
      topbar={<Topbar activePage={activePage} onNotify={setToast} />}
    >
      <div className="page-content">
        {renderPage()}
        <AppFooter />
      </div>
      {toast && <Toast message={toast} onDismiss={() => setToast("")} />}
    </AppLayout>
  );
}

function AppFooter() {
  return (
    <footer className="page-footer">
      <span>Everything in sync <span className="footer-spark">✳</span></span>
      <span>Northstar ERP <span className="footer-divider">·</span> Business workspace</span>
    </footer>
  );
}

export default App;
