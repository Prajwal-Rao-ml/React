import { useEffect, useState } from "react";
import {
  ArrowRight,
  Boxes,
  CircleDollarSign,
  Download,
  FileText,
  Plus,
  Search,
  ShoppingCart,
  Users,
} from "lucide-react";
import { apiRequest } from "../lib/apiClient.js";
import { StatusBadge } from "./OverviewPage.jsx";
import Panel from "../components/ui/Panel.jsx";
import Modal from "../components/ui/Modal.jsx";

const moduleConfig = {
  "Sales orders": {
    description: "Manage orders from checkout through fulfillment.",
    endpoint: "/api/orders",
    icon: ShoppingCart,
    action: "Create sales order",
    columns: [["id", "Order"], ["customer", "Customer"], ["date", "Order date"], ["items", "Items"], ["total", "Total"], ["status", "Status"]],
    fields: [
      { name: "customer", label: "Customer name", placeholder: "e.g. Acme Studio" },
      { name: "total", label: "Order total (USD)", type: "number", placeholder: "0.00" },
      { name: "items", label: "Number of items", type: "number", placeholder: "1" },
    ],
  },
  Customers: {
    description: "Keep customer relationships, contacts, and account details in one place.",
    endpoint: "/api/customers",
    icon: Users,
    action: "Add customer",
    columns: [["id", "Customer ID"], ["name", "Contact"], ["company", "Company"], ["email", "Email"], ["spend", "Lifetime value"], ["status", "Status"]],
    fields: [
      { name: "name", label: "Contact name", placeholder: "e.g. Taylor Kim" },
      { name: "email", label: "Work email", type: "email", placeholder: "taylor@company.com" },
      { name: "company", label: "Company", placeholder: "Company name" },
    ],
  },
  Inventory: {
    description: "Monitor stock levels and keep every product moving.",
    endpoint: "/api/inventory",
    icon: Boxes,
    columns: [["id", "SKU"], ["name", "Product"], ["category", "Category"], ["stock", "On hand"], ["price", "Unit price"], ["status", "Stock status"]],
  },
  Finance: {
    description: "A clear view of revenue and the numbers behind your business.",
    endpoint: "/api/dashboard/summary",
    icon: CircleDollarSign,
  },
  Analytics: {
    description: "Understand performance trends across your business.",
    endpoint: "/api/dashboard/summary",
    icon: CircleDollarSign,
  },
  Reports: {
    description: "Explore reports and business performance from one place.",
    endpoint: null,
    icon: FileText,
  },
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function ERPModulePage({ page, onNavigate, onNotify }) {
  const config = moduleConfig[page];
  const [records, setRecords] = useState([]);
  const [summary, setSummary] = useState(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formValues, setFormValues] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setQuery("");

    if (!config?.endpoint) {
      setLoading(false);
    } else {
      apiRequest(config.endpoint, { signal: controller.signal })
        .then((result) => {
          if (page === "Finance" || page === "Analytics") setSummary(result.data);
          else setRecords(result.data);
        })
        .catch((requestError) => {
          if (requestError.name !== "AbortError") setError(requestError.message);
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }

    return () => controller.abort();
  }, [config?.endpoint, page]);

  async function submitRecord(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    try {
      const result = await apiRequest(config.endpoint, {
        method: "POST",
        body: JSON.stringify(formValues),
      });
      setRecords((current) => [result.data, ...current]);
      setIsModalOpen(false);
      setFormValues({});
      onNotify(`${page === "Customers" ? "Customer" : "Sales order"} created successfully.`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function openRecordForm() {
    setFormValues(Object.fromEntries((config?.fields ?? []).map((field) => [field.name, field.name === "items" ? "1" : ""])));
    setIsModalOpen(true);
  }

  const filteredRecords = records.filter((record) =>
    Object.values(record).join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  const Icon = config?.icon ?? FileText;

  return (
    <>
      <section className="erp-page-heading module-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> BUSINESS OPERATIONS</div>
          <h1>{page}</h1>
          <p>{config?.description ?? "Explore business performance and operational reporting."}</p>
        </div>
        <div className="module-heading-actions">
          {config?.action && <button className="primary-button" onClick={openRecordForm} data-testid="open-record-form"><Plus size={16} />{config.action}</button>}
          {page === "Reports" && <button className="secondary-button" onClick={() => onNavigate("Finance")}><Download size={15} /> Finance summary</button>}
        </div>
      </section>

      {error && <div className="erp-alert" role="alert" data-testid="erp-api-error">{error}</div>}

      {page === "Reports" ? (
        <ReportsContent onNavigate={onNavigate} />
      ) : page === "Finance" || page === "Analytics" ? (
        <FinanceContent summary={summary} loading={loading} page={page} />
      ) : (
        <Panel className="module-table-panel">
          <div className="erp-panel-heading module-table-heading">
            <div className="module-table-title"><span className="module-icon"><Icon size={17} /></span><div><h2>{page === "Sales orders" ? "All sales orders" : page}</h2><p>{loading ? "Syncing with your workspace..." : `${filteredRecords.length} records`}</p></div></div>
            <label className="erp-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${page.toLowerCase()}...`} aria-label={`Search ${page.toLowerCase()}`} /></label>
          </div>
          <div className="erp-table-wrap">
            <table className="erp-table">
              <thead><tr>{config?.columns?.map(([key, label]) => <th key={key}>{label}</th>)}</tr></thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id}>
                    {config?.columns?.map(([key]) => <td key={key}>{renderValue(key, record[key])}</td>)}
                  </tr>
                ))}
                {!loading && filteredRecords.length === 0 && <tr><td className="table-empty" colSpan={config?.columns?.length ?? 1}>No records found. Try adjusting your search.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="module-table-footer"><span>Data synced from Northstar ERP API</span><button onClick={() => onNotify(`${page} list is up to date.`)}>Refresh data <ArrowRight size={13} /></button></div>
        </Panel>
      )}

      {config?.fields && (
        <Modal
          open={isModalOpen}
          title={config.action}
          description={page === "Customers" ? "Add a customer account to your workspace." : "Create a sales order and send it to fulfillment."}
          icon={Icon}
          onClose={() => setIsModalOpen(false)}
          testId="erp-record-modal"
        >
          <form onSubmit={submitRecord} className="erp-record-form" data-testid="erp-record-form">
            {config.fields.map((field) => (
              <label className="form-label" key={field.name}>{field.label}
                <input
                  name={field.name}
                  type={field.type ?? "text"}
                  required={field.name !== "company" && field.name !== "items"}
                  min={field.type === "number" ? "1" : undefined}
                  step={field.name === "total" ? "0.01" : undefined}
                  placeholder={field.placeholder}
                  value={formValues[field.name] ?? ""}
                  onChange={(event) => setFormValues((current) => ({ ...current, [field.name]: event.target.value }))}
                  data-testid={`record-${field.name}`}
                />
              </label>
            ))}
            <div className="modal-actions">
              <button type="button" className="secondary-button" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button type="submit" className="primary-button" disabled={isSubmitting} data-testid="submit-erp-record">
                {isSubmitting ? "Saving..." : config.action}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}

function renderValue(key, value) {
  if (key === "status") return <StatusBadge status={value} />;
  if (key === "total" || key === "price" || key === "spend") return money.format(Number(value));
  if (key === "id") return <span className="record-id">{value}</span>;
  if (key === "stock") return <span className={Number(value) < 10 ? "stock-warning" : ""}>{value} units</span>;
  if (key === "items") return `${value} items`;
  return value;
}

const reportFrame = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><style>
body{font:14px Arial,sans-serif;color:#25283a;background:#fff;margin:0;padding:24px}
h2{font-size:18px;margin:0 0 6px}p{color:#77798a;font-size:12px}
label{display:block;font-size:12px;font-weight:600;margin:18px 0 6px}
input{width:100%;box-sizing:border-box;padding:10px;border:1px solid #dedfe8;border-radius:6px}
button{margin-top:12px;padding:10px 14px;border:0;border-radius:6px;background:#5847c2;color:white;font-weight:600;cursor:pointer}
#result{padding:10px;border-radius:6px;background:#f2efff;color:#5242a8;display:none}
</style></head><body>
<h2>Quarterly revenue report</h2><p>Preview and prepare a report for your workspace.</p>
<form id="report-form"><label for="report-name">Report name</label><input id="report-name" name="reportName" placeholder="e.g. Q4 revenue summary" required><button type="submit">Generate preview</button></form>
<p id="result" role="status"></p><script>
document.getElementById('report-form').addEventListener('submit',function(event){event.preventDefault();var name=document.getElementById('report-name').value;var result=document.getElementById('result');result.textContent='Preview ready: '+name;result.style.display='block';});
</script></body></html>`;

function ReportsContent({ onNavigate }) {
  return (
    <div className="reports-layout">
      <Panel className="report-preview-panel">
        <div className="erp-panel-heading"><div><h2>Embedded report preview</h2><p>Interactive report content in a secure frame</p></div><span className="report-live"><i /> PREVIEW</span></div>
        <iframe className="report-frame" title="Quarterly revenue report preview" srcDoc={reportFrame} sandbox="allow-scripts allow-forms" data-testid="report-preview-frame" />
      </Panel>
      <Panel className="report-summary-panel">
        <div className="report-summary-icon"><FileText size={19} /></div>
        <span className="eyebrow">QUARTERLY REPORT</span>
        <h2>Revenue &amp; growth</h2>
        <p>Review your financial overview and compare the latest operating period.</p>
        <button className="secondary-button" onClick={() => onNavigate("Finance")} data-testid="open-finance-report">Open finance overview <ArrowRight size={14} /></button>
      </Panel>
    </div>
  );
}

function FinanceContent({ summary, loading, page }) {
  return (
    <div className="finance-grid">
      <Panel className="finance-highlight">
        <div className="finance-highlight-icon"><CircleDollarSign size={20} /></div>
        <span>{page === "Analytics" ? "GROSS SALES" : "TOTAL REVENUE"}</span>
        <strong>{summary ? money.format(summary.revenue) : loading ? "Loading..." : "—"}</strong>
        <small><span><ArrowUpRight size={13} /> 12.8%</span> compared with last month</small>
      </Panel>
      <Panel className="finance-detail">
        <div className="erp-panel-heading"><div><h2>{page === "Analytics" ? "Operations at a glance" : "Financial snapshot"}</h2><p>Live totals from your ERP workspace</p></div><CircleDollarSign size={17} /></div>
        <div className="finance-detail-row"><span>Sales orders</span><strong>{summary?.orders?.toLocaleString() ?? "—"}</strong></div>
        <div className="finance-detail-row"><span>Customer accounts</span><strong>{summary?.customers?.toLocaleString() ?? "—"}</strong></div>
        <div className="finance-detail-row"><span>Products low in stock</span><strong>{summary?.lowStock ?? "—"}</strong></div>
        <div className="finance-detail-row"><span>API data source</span><strong className="connected-label">Connected</strong></div>
      </Panel>
    </div>
  );
}
