export const mockUsers = [
  { id: 1, name: "Avery Johnson", email: "avery@example.com", role: "Admin", status: "Active" },
  { id: 2, name: "Jordan Lee", email: "jordan@example.com", role: "Editor", status: "Active" },
  { id: 3, name: "Sam Rivera", email: "sam@example.com", role: "Viewer", status: "Pending" },
];

export const mockCustomers = [
  { id: "CUS-2041", name: "Acme Studio", email: "hello@acmestudio.co", company: "Acme Studio", status: "Active", spend: 24800 },
  { id: "CUS-2042", name: "Morgan Chen", email: "morgan@northstar.io", company: "Northstar Labs", status: "Active", spend: 18450 },
  { id: "CUS-2043", name: "Priya Patel", email: "priya@formandfield.com", company: "Form & Field", status: "Review", spend: 12300 },
  { id: "CUS-2044", name: "Theo Martin", email: "theo@kindred.co", company: "Kindred Co.", status: "Active", spend: 9700 },
];

export const mockOrders = [
  { id: "ORD-1048", customer: "Acme Studio", date: "2026-12-07", total: 2840, status: "Processing", items: 4 },
  { id: "ORD-1047", customer: "Northstar Labs", date: "2026-12-07", total: 1260, status: "Shipped", items: 2 },
  { id: "ORD-1046", customer: "Form & Field", date: "2026-12-06", total: 3890, status: "Processing", items: 6 },
  { id: "ORD-1045", customer: "Kindred Co.", date: "2026-12-06", total: 740, status: "Delivered", items: 1 },
  { id: "ORD-1044", customer: "Acme Studio", date: "2026-12-05", total: 2150, status: "Delivered", items: 3 },
];

export const mockInventory = [
  { id: "SKU-0812", name: "Studio desk lamp", category: "Lighting", stock: 42, price: 89, status: "In stock" },
  { id: "SKU-0813", name: "Linen task chair", category: "Furniture", stock: 8, price: 349, status: "Low stock" },
  { id: "SKU-0814", name: "Arc floor lamp", category: "Lighting", stock: 0, price: 229, status: "Out of stock" },
  { id: "SKU-0815", name: "Oak side table", category: "Furniture", stock: 26, price: 179, status: "In stock" },
  { id: "SKU-0816", name: "Woven storage basket", category: "Storage", stock: 14, price: 54, status: "In stock" },
];

export const mockProducts = [
  { id: "sku-101", name: "Cloud notebook", price: 18.5, inStock: true },
  { id: "sku-102", name: "Desk plant", price: 24, inStock: true },
  { id: "sku-103", name: "Ceramic mug", price: 12, inStock: false },
];

export const mockDashboard = {
  revenue: 128430,
  orders: 1248,
  customers: 2486,
  lowStock: 12,
  revenueTrend: [42, 58, 49, 72, 64, 83, 75, 96, 71, 88, 79, 100],
};

export const mockApiEndpoints = [
  ["GET", "/api/health", "Health check"],
  ["GET", "/api/users", "List team members"],
  ["POST", "/api/users", "Create team member"],
  ["GET", "/api/products", "Browse products"],
  ["POST", "/api/echo", "Echo request body"],
];

export const mockApiBodies = {
  createUser: {
    name: "Taylor Kim",
    email: "taylor@example.com",
    role: "Editor",
  },
  echo: {
    message: "Hello from Orbit QA",
  },
};
