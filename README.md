# Northstar ERP

A SaaS-style ERP portal built with React and Vite. The workspace includes a business dashboard, sales orders, inventory, customer accounts, finance, analytics, and an embedded report preview. An Express API provides live dashboard, customer, order, and inventory data; the customer and sales-order forms submit directly to those APIs.

## Run the application

Requires Node.js 18 or newer.

```bash
npm install
npm run dev:all
```

Open [http://localhost:5173](http://localhost:5173). Vite proxies `/api` requests to the Express server on port `3001`. To run either service separately, use `npm run dev` and `npm run server`.

## ERP API

The API is also available directly at `http://localhost:3001/api`.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Service health check |
| GET | `/api/dashboard/summary` | ERP dashboard metrics and revenue data |
| GET | `/api/orders` | List sales orders |
| POST | `/api/orders` | Create an order (`customer`, positive `total`, optional `items`) |
| GET | `/api/customers` | List/search customer accounts (`?search=acme`) |
| POST | `/api/customers` | Create a customer (`name`, `email`, optional `company`) |
| GET | `/api/inventory` | List/search inventory (`?search=lighting`) |
| GET | `/api/users` | List/search sample users |
| POST | `/api/users` | Create a sample user |
| GET | `/api/products` | List sample products |
| POST | `/api/echo` | Return the submitted JSON |

Business records are held in memory and reset when the API server restarts. Customer and order submissions made in the UI call the Express API.

## Frontend structure

- `src/app/` — app shell, hash navigation, and Redux store setup
- `src/pages/` — ERP dashboard and business module screens
- `src/components/` — reusable layout, UI, and business components
- `src/features/cart/` — Redux Toolkit cart slice
- `src/context/` — shared Context workflow
- `src/lib/` — API request helper
- `src/styles/` — global application styles
- `data/mock/` — shared seed records and report-preview fixture

Python/Selenium tests are in `tests/`.

The UI supports English and Spanish, remembers the selected light/dark theme, and lets users select and remove PDF, DOC, DOCX, TXT, and CSV documents up to 10 MB. Document selection is currently browser-local; files are not sent to or stored by the API.

## Run the ERP tests

Start the frontend and API in one terminal:

```bash
npm run dev:all
```

In another terminal, install the Python test dependencies and run the suite:

```bash
python -m pip install -r requirements.txt
pytest
```

The tests cover the ERP API directly and exercise browser workflows for dashboard data, API-backed customer and order forms, inventory search, dialog dismissal, internal navigation, and the embedded report iframe. Selenium opens Chrome in visible GUI mode. Override the app or API addresses with `BASE_URL` and `API_BASE_URL` if needed.
