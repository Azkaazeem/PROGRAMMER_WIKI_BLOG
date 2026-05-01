# Programming Wiki Blog

A simple full-stack Wikipedia-style blog application for programming topics.

## Tech Stack

- Backend: Node.js, Express
- Frontend: React JSX, Vite
- Styling: Tailwind CSS v4
- Routing: React Router
- Data: Simple JavaScript array, no database
- Authentication: None

## Folder Structure

```text
backend/
  controllers/
    topicController.js
  models/
    topics.js
  routes/
    topicRoutes.js
  package.json
  server.js

frontend/
  src/
    App.jsx
    main.jsx
    styles.css
  index.html
  package.json
  vite.config.js
```

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

Available endpoints:

- `GET /api/topics`
- `GET /api/topics/:id`

## Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://127.0.0.1:5173`.

Keep both terminals running. The frontend reads API data from `http://127.0.0.1:5000/api/topics`.

## Features

- Home page with topic index
- Topic detail pages
- Left sidebar topic navigation
- Search filter
- Loading and error states
- Clean responsive Wikipedia-style layout
