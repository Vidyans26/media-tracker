# media-tracker backend foundation

Initial Node.js backend setup for the Media Tracker project.

## Project structure

```text
src/
  config/       # PostgreSQL pool configuration
  controllers/  # Route handler logic
  db/           # SQL initialization scripts
  middleware/   # Error and fallback middleware
  models/       # Data access layer placeholders
  routes/       # Express route definitions
  index.js      # Main server entry point
scripts/
  init-db.js    # Database initialization runner
```

## Prerequisites

- Node.js 18+
- PostgreSQL 14+

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables template and fill in your local values:

   ```bash
   cp .env.example .env
   ```

3. Initialize database tables:

   ```bash
   npm run db:init
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Available scripts

- `npm start` - run the API server with Node.js
- `npm run dev` - run the API server with nodemon auto-reload
- `npm run db:init` - execute `src/db/init.sql` against PostgreSQL
- `npm test` - run Node.js test runner

## Health check

When the server is running, verify with:

```bash
curl http://localhost:3000/api/health
```
