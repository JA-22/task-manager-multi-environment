# Task Manager (Multi-Environment Setup)

This repository contains a simple task manager application split into two projects:

- `backend/` (Express API)
- `frontend/` (Vite + React)
- `e2e/` (Playwright tests)

## Multi-environment configuration

Each project uses environment variables to configure behavior per environment (dev / qa / production):

### Backend (Express)
- Uses `dotenv` to load `.env`, `.env.dev`, `.env.qa`, or `.env.prod` based on `NODE_ENV`.
- Default port is `3000`.

### Frontend (Vite)
- Uses Vite environment variables (`VITE_*`) via `.env`, `.env.dev`, `.env.qa`, and `.env.prod`.
- The UI reads `VITE_API_URL` to connect to the backend.

### End-to-end tests (Playwright)
- Uses `.env`, `.env.dev`, `.env.qa` and `.env.prod`.
- You can run tests in a given environment by setting `NODE_ENV` (e.g., `NODE_ENV=qa`).

## Running locally

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Running tests

- Backend unit tests:
```bash
cd backend
npm test
```

- End-to-end tests (Playwright):

  1) Instala dependencias:
  ```bash
  cd e2e
  npm install
  ```

  2) Ejecuta tests:
  ```bash
  npm test
  ```

  3) Para ejecutar en otro ambiente (qa/prod) o con puertos personalizados, usa variables de entorno:
  ```bash
  NODE_ENV=qa FRONTEND_URL=http://localhost:5173 BACKEND_PORT=3000 npm test
  ```

  También existe un script directo para QA:
  ```bash
  npm run test:qa
  ```

  El folder `e2e/` contiene archivos `.env.dev` y `.env.prod` para facilitar la configuración de ambientes.
