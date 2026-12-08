import cors from "cors";
import express from "express";
import {
  mockCustomers,
  mockDashboard,
  mockInventory,
  mockOrders,
  mockProducts,
  mockUsers,
} from "../data/mock/seedData.js";

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

let users = structuredClone(mockUsers);
let nextUserId = Math.max(...users.map((user) => user.id)) + 1;
let customers = structuredClone(mockCustomers);
let nextCustomerId = Math.max(...customers.map((customer) => Number(customer.id.split("-")[1]))) + 1;
let orders = structuredClone(mockOrders);
let nextOrderId = Math.max(...orders.map((order) => Number(order.id.split("-")[1]))) + 1;
const inventory = structuredClone(mockInventory);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "northstar-erp-api", timestamp: new Date().toISOString() });
});

app.get("/api/dashboard/summary", (_req, res) => {
  res.json({
    data: {
      ...mockDashboard,
      orders: mockDashboard.orders + orders.length - mockOrders.length,
      customers: mockDashboard.customers + customers.length - mockCustomers.length,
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
  res.json({ data: mockProducts, total: mockProducts.length });
});

app.post("/api/echo", (req, res) => {
  res.json({ received: req.body ?? null, timestamp: new Date().toISOString() });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error." });
});

app.listen(port, () => {
  console.log(`Northstar ERP API listening on http://localhost:${port}`);
});
