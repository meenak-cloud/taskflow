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

### First time setup (installs deps, seeds DB, starts both servers)

```bash
npm run setup
```

### Day-to-day

```bash
npm run dev        # starts backend + frontend together
```

### Reseed the database (resets all data back to demo state)

```bash
npm run reseed
```

> The backend also auto-seeds on startup if the database is empty — no manual step needed after a fresh clone.

### Login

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
