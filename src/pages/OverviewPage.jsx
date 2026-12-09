import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CircleDollarSign,
  Clock3,
  PackageCheck,
  Plus,
  ShoppingCart,
  Users,
} from "lucide-react";
import { apiRequest } from "../lib/apiClient.js";
import Panel from "../components/ui/Panel.jsx";
import { mockDashboard } from "../../data/mock/seedData.js";
import StatusBadge from "../components/erp/StatusBadge.jsx";
import { useTranslation } from "../context/TranslationContext.jsx";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function OverviewPage({ onNavigate, onNotify }) {
  const { t } = useTranslation();
  const [summary, setSummary] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      apiRequest("/api/dashboard/summary", { signal: controller.signal }),
      apiRequest("/api/orders", { signal: controller.signal }),
    ])
      .then(([summaryResult, ordersResult]) => {
        setSummary(summaryResult.data);
        setOrders(ordersResult.data.slice(0, 5));
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const metrics = [
    { title: t("totalRevenue"), value: summary ? money.format(summary.revenue) : "—", change: "+12.8%", icon: CircleDollarSign, tone: "violet", trend: "up" },
    { title: t("salesOrders"), value: summary?.orders?.toLocaleString() ?? "—", change: "+8.2%", icon: ShoppingCart, tone: "blue", trend: "up" },
    { title: t("activeCustomers"), value: summary?.customers?.toLocaleString() ?? "—", change: "+4.6%", icon: Users, tone: "green", trend: "up" },
    { title: t("lowStockItems"), value: summary?.lowStock?.toString() ?? "—", change: "Needs attention", icon: Boxes, tone: "amber", trend: "down" },
  ];

  return (
    <>
      <section className="erp-page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> MONDAY, DECEMBER 7, 2026</div>
          <h1>{t("greeting")} <span className="greeting-wave">✳</span></h1>
          <p>{t("dashboardDescription")}</p>
        </div>
        <button className="primary-button" onClick={() => onNavigate("Sales orders")} data-testid="create-order-shortcut">
          <Plus size={16} /> {t("createOrder")}
        </button>
      </section>

      {error && <div className="erp-alert" role="alert">Couldn’t load dashboard data: {error}</div>}
      <section className="erp-metric-grid" aria-label="Business summary">
        {metrics.map(({ title, value, change, icon: Icon, tone, trend }) => (
          <article className="erp-metric-card" key={title}>
            <div className={`erp-metric-icon ${tone}`}><Icon size={18} /></div>
            <div className="metric-change">{trend === "up" ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{change}</div>
            <span className="metric-label">{title}</span>
            <strong className={loading ? "metric-loading" : ""}>{value}</strong>
            <small>{title === "Low stock items" ? "Across all warehouses" : "vs. previous 30 days"}</small>
          </article>
        ))}
      </section>

      <section className="erp-overview-grid">
        <Panel className="revenue-panel">
          <div className="erp-panel-heading">
            <div><h2>Revenue overview</h2><p>Track how your business is performing</p></div>
            <select className="period-select" aria-label="Revenue time period" defaultValue="30 days"><option>7 days</option><option>30 days</option><option>90 days</option><option>This year</option></select>
          </div>
          <div className="revenue-summary"><strong>{summary ? money.format(summary.revenue) : "—"}</strong><span><ArrowUpRight size={13} /> 12.8% <small>vs last month</small></span></div>
          <RevenueChart values={summary?.revenueTrend ?? mockDashboard.revenueTrend} />
          <div className="chart-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
        </Panel>
        <Panel className="attention-panel">
          <div className="erp-panel-heading"><div><h2>Needs your attention</h2><p>A few things to take care of</p></div><span className="attention-count">3</span></div>
          <button className="attention-row" onClick={() => onNavigate("Inventory")}><span className="attention-icon amber"><Boxes size={16} /></span><span><strong>Low stock alert</strong><small>12 products need replenishing</small></span><ArrowRight size={15} /></button>
          <button className="attention-row" onClick={() => onNavigate("Sales orders")}><span className="attention-icon blue"><PackageCheck size={16} /></span><span><strong>Orders to fulfill</strong><small>8 orders are ready to ship</small></span><ArrowRight size={15} /></button>
          <button className="attention-row" onClick={() => onNavigate("Finance")}><span className="attention-icon violet"><Clock3 size={16} /></span><span><strong>Invoices overdue</strong><small>4 invoices need a follow-up</small></span><ArrowRight size={15} /></button>
          <button className="view-tasks" onClick={() => onNavigate("Reports")}>View all tasks <ArrowRight size={14} /></button>
        </Panel>
      </section>

      <section className="erp-lower-grid">
        <Panel className="orders-panel">
          <div className="erp-panel-heading">
            <div><h2>Recent sales orders</h2><p>Your latest order activity</p></div>
            <button className="link-button" onClick={() => onNavigate("Sales orders")}>View all <ArrowRight size={14} /></button>
          </div>
          <div className="erp-table-wrap">
            <table className="erp-table">
              <thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td><button className="table-link" onClick={() => onNavigate("Sales orders")}>{order.id}</button></td>
                    <td>{order.customer}</td><td>{order.date}</td><td>{money.format(order.total)}</td>
                    <td><StatusBadge status={order.status} /></td>
                  </tr>
                ))}
                {!loading && orders.length === 0 && <tr><td colSpan="5" className="table-empty">No recent orders.</td></tr>}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel className="shortcuts-panel">
          <div className="erp-panel-heading"><div><h2>Quick actions</h2><p>Common tasks, one click away</p></div></div>
          <div className="quick-actions">
            <button onClick={() => onNavigate("Sales orders")}><span className="quick-action-icon violet"><ShoppingCart size={17} /></span><span><strong>New sales order</strong><small>Create and track an order</small></span><ArrowRight size={15} /></button>
            <button onClick={() => onNavigate("Customers")}><span className="quick-action-icon blue"><Users size={17} /></span><span><strong>Add a customer</strong><small>Grow your customer list</small></span><ArrowRight size={15} /></button>
            <button onClick={() => onNavigate("Inventory")}><span className="quick-action-icon green"><Boxes size={17} /></span><span><strong>Manage inventory</strong><small>Check stock and products</small></span><ArrowRight size={15} /></button>
          </div>
        </Panel>
      </section>
    </>
  );
}

function RevenueChart({ values }) {
  return (
    <div className="revenue-chart" role="img" aria-label="Monthly revenue trend, January to December">
      <div className="chart-y-labels"><span>$150k</span><span>$100k</span><span>$50k</span><span>$0</span></div>
      <div className="chart-bars">
        {values.map((value, index) => <span className={index === values.length - 1 ? "current" : ""} key={`${index}-${value}`} style={{ height: `${value}%` }} title={`${value}%`} />)}
      </div>
    </div>
  );
}

