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

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "orbit-qa-api", timestamp: new Date().toISOString() });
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
