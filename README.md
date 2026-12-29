# Campus Lost and Found Portal

A full-stack MERN application for reporting, browsing, searching, filtering, and managing lost or found items on campus.

**Student:** ANANT GOSWAMI | **Roll Number:** 2500320100183

## Technology Stack

- **Frontend:** React.js (Vite), React Router DOM, Fetch API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (`CampusLostFoundDB`, collection: `items`), Mongoose

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   └── _redirects
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Item.js
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── README.md
```

## Features

- **Dashboard:** Displays total reports, lost items, found items, open reports, and returned items.
- **Report Item:** Submit a Lost or Found item report (defaults to `Open` status) with validation.
- **Browse Items:** View all reports, search by item name, filter by report type (`Lost`/`Found`) and category (`Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other`), and delete reports.
- **Item Details:** Inspect full report metadata and timestamps, update status (`Open`, `Claimed`, `Returned`), or delete the report.

## Local Setup

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Configure `backend/.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/CampusLostFoundDB
PORT=5000
FRONTEND_URL=http://localhost:5173
```

The backend connects to the `CampusLostFoundDB` database (`items` collection) and runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Configure `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

The frontend runs on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/items` | Create a lost/found item report (initial status: `Open`) |
| GET | `/api/items` | Get all reports (supports `search`, `reportType`, `category` query params) |
| GET | `/api/items/:id` | Get full details of a single item report |
| PUT | `/api/items/:id` | Update item details or status (`Open`, `Claimed`, `Returned`) |
| DELETE | `/api/items/:id` | Delete an item report |
| GET | `/api/dashboard` | Get dashboard statistics (total, lost, found, open, returned) |
| GET | `/api/health` | Health check endpoint |

## Deployment on Render

### Backend (Web Service)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGODB_URI` = your MongoDB Atlas connection string (targeting `CampusLostFoundDB`)
  - `FRONTEND_URL` = your deployed frontend Render URL (comma-separated if multiple)

### Frontend (Static Site)
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL` = `https://<your-backend-service>.onrender.com/api`
- **Redirects/Rewrites:** Add a rewrite rule `/*` → `/index.html` (Rewrite) so client-side routes work on page refresh.

## Live Deployment & Repository

- **GitHub Repository:** https://github.com/anantgoswami2005/FSD3-mt2
- **Live Frontend (Render Static Site):** https://campus-lost-found-frontend-7adl.onrender.com
- **Live Backend (Render Web Service):** https://campus-lost-found-backend-hm5e.onrender.com
- **Backend Health Check:** https://campus-lost-found-backend-hm5e.onrender.com/api/health
- **Database:** MongoDB Atlas (`CampusLostFoundDB`, collection: `items`) — credentials stored securely via Render environment variables (`MONGODB_URI`).
