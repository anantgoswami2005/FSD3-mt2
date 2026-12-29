# Campus Lost and Found Portal

A full-stack MERN application for reporting, browsing, and managing lost or found items on campus.

## Technology

- React 19 and Vite
- Node.js and Express
- MongoDB and Mongoose

## Project structure

```text
frontend/
backend/
README.md
```

## Setup

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Set `MONGODB_URI` to a MongoDB connection string with the `CampusLostFoundDB` database name. The API runs at `http://localhost:5000`.

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/items` | Create a report |
| GET | `/api/items` | Get all reports with optional search/type/category filters |
| GET | `/api/items/:id` | Get report details |
| PUT | `/api/items/:id` | Update report details or status |
| DELETE | `/api/items/:id` | Delete a report |
| GET | `/api/dashboard` | Get dashboard statistics |

