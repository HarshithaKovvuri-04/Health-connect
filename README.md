# Health Connect

Health Connect is a full‑stack healthcare appointment and remedy management application that enables patients, doctors, and admins to register, manage profiles, book and manage appointments, submit and view feedback, and manage remedies.

## Tech stack
- Frontend: React (create-react-app)
- Backend: Node.js + Express (REST API)

## Repository structure
- `frontend/` — React single-page application (UI, components, pages)
- `backend/` — Node.js + Express API (routes, controllers, middleware)

Contents currently included:
- `frontend/` — React app with pages for login, registration, booking, feedback, dashboards, and remedies.
- `backend/` — Express server with authentication, appointment, doctor, feedback, and remedy routes.

## Setup & Run
Prerequisites: Node.js and npm installed.

Run frontend:

```powershell
cd frontend
npm install
npm start
```

Run backend (ensure `.env` is configured in `backend/`):

```powershell
cd backend
npm install
npm start
# or
# npm run dev (if you use nodemon)
```

## Git
Initial commit: `Initial commit - Health Connect full-stack project`

Remote repository:
`https://github.com/HarshithaKovvuri-04/Health-connect.git`

## Contribution
Contributions are welcome. Please open issues or PRs describing bug fixes or enhancements.
