# Job Tracker Frontend

React frontend for the Smart Job Application Tracker. Built with React 18, React Router, Axios, and Tailwind CSS.

## Features

- **Dashboard** — Pipeline overview with application stats and recent entries
- **Applications List** — Filter by status, search by company/role, view all tracked jobs
- **Application Detail** — Full AI analysis view, status management, notes
- **Add Application** — Paste job description + resume, auto-triggers AI fit analysis on save
- **Quick Analyze** — Instant AI resume scoring without saving — great for quick checks

## Tech Stack

- React 18
- React Router v6
- Axios
- Tailwind CSS
- Docker + nginx

## Getting Started

### Prerequisites
- Node.js 18+
- Backend running at `http://localhost:8080` ([see backend repo](https://github.com/yourusername/job-tracker-backend))

### Run Locally

```bash
git clone https://github.com/yourusername/job-tracker-frontend.git
cd job-tracker-frontend

npm install

cp .env.example .env
# .env already points to localhost:8080 by default

npm start
```

App runs at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Run with Docker

```bash
docker build -t job-tracker-frontend .
docker run -p 3000:80 -e REACT_APP_API_URL=http://your-backend-url/api job-tracker-frontend
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API base URL | `/api` (proxied to `localhost:8080`) |

## App Structure

```
src/
├── components/
│   ├── Navbar.js       # Top navigation
│   └── UI.js           # Shared components (Button, Card, Badge, etc.)
├── context/
│   └── AppContext.js   # Global state management
├── pages/
│   ├── Dashboard.js        # Stats + pipeline overview
│   ├── Applications.js     # Filterable applications list
│   ├── ApplicationDetail.js # Detail view with AI analysis
│   ├── AddApplication.js   # Add new application form
│   └── QuickAnalyze.js     # Analyze without saving
├── services/
│   └── api.js          # Axios API client
└── App.js              # Routes
```

## Screenshots

| Dashboard | Application Detail | Quick Analyze |
|-----------|-------------------|---------------|
| Pipeline stats, recent apps | AI fit score, missing keywords, suggestions | Instant scoring without saving |
