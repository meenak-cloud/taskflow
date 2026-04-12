# TaskFlow

A full-stack project management app — React + TypeScript frontend, Node.js + Express backend, SQLite database.

## Features

- Kanban board with Todo / In Progress / Done columns
- Ticket management with priority levels and assignees
- User management with role-based access (admin / member)
- JWT authentication
- Dashboard with live stats

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, TypeScript, Vite, Material UI v5 |
| State | Zustand, React Query |
| Backend | Node.js, Express |
| Database | SQLite (better-sqlite3) |
| Auth | JWT (jsonwebtoken, bcryptjs) |

## Getting Started

### 1. Backend

```bash
cd backend
npm install
node src/db/seed.js   # seed demo data
npm start             # runs on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev           # runs on http://localhost:3000
```

### 3. Login

```
Email:    admin@taskflow.com
Password: password123
```

## Project Structure

```
taskflow/
  backend/
    src/
      db/         schema, seed, db instance
      middleware/ JWT auth
      routes/     auth, projects, tickets, users
      server.js
  frontend/
    src/
      pages/      Dashboard, Board, Tickets, Users, Settings, Login
      components/ Navbar, KanbanColumn, TicketCard, StatusBadge, UserAvatar
      services/   api, authService, ticketService, userService
      store/      authStore
```
