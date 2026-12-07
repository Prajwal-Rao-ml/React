# Orbit QA practice lab

A small React + Vite website for practicing browser automation with Python/Selenium and exploring REST APIs. It includes a Redux Toolkit cart demo, a Context-powered workflow, interactive UI scenarios, and an in-memory Express API.

## Frontend structure

- `src/app/` — app shell and Redux store setup
- `src/pages/` — overview, UI, API, state-management, and modal playground screens
- `src/components/` — shared layout, UI, and feature-focused React components
- `src/features/cart/` — Redux Toolkit cart slice and actions
- `src/context/` — shared Context-powered automation workflow
- `src/styles/` — global application styles

## Run the app

Requires Node.js 18 or newer.

```bash
npm install
npm run dev:all
```

Open [http://localhost:5173](http://localhost:5173). The Vite development server proxies `/api` requests to the Express API on port `3001`. To run either service separately, use `npm run dev` and `npm run server`.

The API is also available directly at `http://localhost:3001/api`. Useful routes:

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/users` | List/search users (`?search=avery`) |
| GET | `/api/users/:id` | Get a user |
| POST | `/api/users` | Create a user (`name`, `email`, optional `role`) |
| DELETE | `/api/users/:id` | Delete a user |
| GET | `/api/products` | List sample products |
| POST | `/api/echo` | Return the submitted JSON |

User data is held in memory and resets when the API server restarts.

## Python automation

Python 3.9+ is recommended. Install the test dependencies and make sure Chrome or Chromium is available. Selenium Manager will locate or provision a compatible driver when needed.

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
pytest
```

The Selenium tests run headlessly by default. Override the app/API addresses with `BASE_URL` and `API_BASE_URL` environment variables. To see the browser while tests run, set `HEADLESS=0`.

## Practice ideas

- Search the team table, add a member through the dialog, then remove that member.
- Navigate to **API explorer**, send requests, edit the request body, and inspect status codes and JSON responses.
- Use **State management** to observe Redux cart updates and run the Context workflow.
- Use **Modal playground** to automate dialog open, inspect, and dismiss interactions.
- Use stable `data-testid` attributes for Selenium locators, or practice locating controls by accessible role, label, and visible text.
