# Backend (Express)

This backend is a small Express API that serves tasks. It uses environment variables to configure the server port and the current environment.

## Environment

Create `.env`, or `.env.dev`, `.env.qa`, `.env.prod`.

- `PORT` — port the API listens on (default: 3000)
- `NODE_ENV` — `development`, `qa` or `production` (default: `development`)

## Scripts

- `npm run dev` — start server in development mode (`NODE_ENV=development`)
- `npm run qa` — start server in QA mode (`NODE_ENV=qa`)
- `npm start` — start server in production mode (`NODE_ENV=production`)
- `npm test` — run Jest test suite
