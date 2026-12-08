import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

let users = [
  { id: 1, name: "Avery Johnson", email: "avery@example.com", role: "Admin", status: "Active" },
  { id: 2, name: "Jordan Lee", email: "jordan@example.com", role: "Editor", status: "Active" },
  { id: 3, name: "Sam Rivera", email: "sam@example.com", role: "Viewer", status: "Pending" },
];
let nextUserId = 4;

let customers = [
  { id: "CUS-2041", name: "Acme Studio", email: "hello@acmestudio.co", company: "Acme Studio", status: "Active", spend: 24800 },
  { id: "CUS-2042", name: "Morgan Chen", email: "morgan@northstar.io", company: "Northstar Labs", status: "Active", spend: 18450 },
  { id: "CUS-2043", name: "Priya Patel", email: "priya@formandfield.com", company: "Form & Field", status: "Review", spend: 12300 },
  { id: "CUS-2044", name: "Theo Martin", email: "theo@kindred.co", company: "Kindred Co.", status: "Active", spend: 9700 },
];
let nextCustomerId = 2045;

let orders = [
  { id: "ORD-1048", customer: "Acme Studio", date: "2026-12-07", total: 2840, status: "Processing", items: 4 },
  { id: "ORD-1047", customer: "Northstar Labs", date: "2026-12-07", total: 1260, status: "Shipped", items: 2 },
  { id: "ORD-1046", customer: "Form & Field", date: "2026-12-06", total: 3890, status: "Processing", items: 6 },
  { id: "ORD-1045", customer: "Kindred Co.", date: "2026-12-06", total: 740, status: "Delivered", items: 1 },
  { id: "ORD-1044", customer: "Acme Studio", date: "2026-12-05", total: 2150, status: "Delivered", items: 3 },
];
let nextOrderId = 1049;

const inventory = [
  { id: "SKU-0812", name: "Studio desk lamp", category: "Lighting", stock: 42, price: 89, status: "In stock" },
  { id: "SKU-0813", name: "Linen task chair", category: "Furniture", stock: 8, price: 349, status: "Low stock" },
  { id: "SKU-0814", name: "Arc floor lamp", category: "Lighting", stock: 0, price: 229, status: "Out of stock" },
  { id: "SKU-0815", name: "Oak side table", category: "Furniture", stock: 26, price: 179, status: "In stock" },
  { id: "SKU-0816", name: "Woven storage basket", category: "Storage", stock: 14, price: 54, status: "In stock" },
];

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "orbit-qa-api", timestamp: new Date().toISOString() });
});

app.get("/api/dashboard/summary", (_req, res) => {
  res.json({
    data: {
      revenue: 128430,
      orders: orders.length + 1243,
      customers: customers.length + 2482,
      lowStock: inventory.filter((item) => item.stock > 0 && item.stock < 10).length + 11,
      revenueTrend: [42, 58, 49, 72, 64, 83, 75, 96, 71, 88, 79, 100],
    },
  });
});

app.get("/api/customers", (req, res) => {
  const search = String(req.query.search || "").toLowerCase();
  const results = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.company}`.toLowerCase().includes(search),
  );
  res.json({ data: results, total: results.length });
});

app.post("/api/customers", (req, res) => {
  const { name, email, company = name } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim()) {
    return res.status(400).json({ error: "Customer name and email are required." });
  }
  const customer = {
    id: `CUS-${nextCustomerId++}`,
    name: name.trim(),
    email: email.trim(),
    company: typeof company === "string" && company.trim() ? company.trim() : name.trim(),
    status: "Active",
    spend: 0,
  };
  customers = [customer, ...customers];
  return res.status(201).json({ data: customer });
});

app.get("/api/orders", (_req, res) => {
  res.json({ data: orders, total: orders.length });
});

app.post("/api/orders", (req, res) => {
  const { customer, total, items = 1 } = req.body ?? {};
  if (typeof customer !== "string" || !customer.trim() || !Number.isFinite(Number(total)) || Number(total) <= 0) {
    return res.status(400).json({ error: "Customer and a positive order total are required." });
  }
  const order = {
    id: `ORD-${nextOrderId++}`,
    customer: customer.trim(),
    date: new Date().toISOString().slice(0, 10),
    total: Number(total),
    status: "Processing",
    items: Math.max(1, Number(items) || 1),
  };
  orders = [order, ...orders];
  return res.status(201).json({ data: order });
});

app.get("/api/inventory", (req, res) => {
  const search = String(req.query.search || "").toLowerCase();
  const results = inventory.filter((item) =>
    `${item.id} ${item.name} ${item.category} ${item.status}`.toLowerCase().includes(search),
  );
  res.json({ data: results, total: results.length });
});

app.get("/api/users", (req, res) => {
  const search = String(req.query.search || "").toLowerCase();
  const results = users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`.toLowerCase().includes(search),
  );
  res.json({ data: results, total: results.length });
});

app.post("/api/users", (req, res) => {
  const { name, email, role = "Viewer" } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim()) {
    return res.status(400).json({ error: "Name and email are required." });
  }

  const user = {
    id: nextUserId++,
    name: name.trim(),
    email: email.trim(),
    role: ["Admin", "Editor", "Viewer"].includes(role) ? role : "Viewer",
    status: "Active",
  };
  users = [...users, user];
  return res.status(201).json({ data: user });
});

app.get("/api/users/:id", (req, res) => {
  const user = users.find((item) => item.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: "User not found." });
  return res.json({ data: user });
});

app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((item) => item.id === id);
  if (!user) return res.status(404).json({ error: "User not found." });
  users = users.filter((item) => item.id !== id);
  return res.json({ data: user, message: "User deleted." });
});

app.get("/api/products", (_req, res) => {
  res.json({
    data: [
      { id: "sku-101", name: "Cloud notebook", price: 18.5, inStock: true },
      { id: "sku-102", name: "Desk plant", price: 24, inStock: true },
      { id: "sku-103", name: "Ceramic mug", price: 12, inStock: false },
    ],
    total: 3,
  });
});

app.post("/api/echo", (req, res) => {
  res.json({ received: req.body ?? null, timestamp: new Date().toISOString() });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error." });
});

app.listen(port, () => {
  console.log(`Orbit QA API listening on http://localhost:${port}`);
});
