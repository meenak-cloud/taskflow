# TaskFlow

A full-stack project management app — React + TypeScript frontend, Node.js + Express backend, SQLite database.

## Features

- Kanban board with drag-and-drop columns (Todo / In Progress / Done)
- Ticket management with priority levels, status, and assignees
- Project management with per-project ticket boards
- User management with role-based access (admin / member)
- JWT authentication with protected routes
- Dashboard with live stats and recent activity feed
- Reports page with status and priority breakdowns
- Activity log across all projects and tickets
- Global search across tickets, projects, and users
- Comment threads on tickets
- Label system per project
- Notification system
- Dark / light theme toggle

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, TypeScript, Vite, Material UI v5 |
| State | Zustand, React Query (@tanstack/react-query) |
| Backend | Node.js, Express |
| Database | SQLite (better-sqlite3) |
| Auth | JWT (jsonwebtoken, bcryptjs) |

## Getting Started

### First time setup — installs dependencies, seeds DB, starts both servers

```bash
npm run setup
```

### Day-to-day

```bash
npm run dev        # starts backend + frontend concurrently
```

### Reseed the database

Resets all data back to demo state:

```bash
npm run reseed
```

> The backend also auto-seeds on startup if the database is empty — no manual step needed after a fresh clone.

## Login credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@taskflow.com | password123 |
| Member | john@taskflow.com | password123 |

## Project Structure

```
taskflow/
├── backend/
│   └── src/
│       ├── db/           schema, seed, database instance
│       ├── middleware/   auth (JWT), errorHandler
│       ├── routes/       auth, projects, tickets, users,
│       │                 reports, activity, notifications,
│       │                 search, labels
│       ├── utils/        validate, response, logger
│       └── server.js
└── frontend/
    └── src/
        ├── pages/        Dashboard, Board, Tickets, TicketDetail,
        │                 Projects, Users, Settings, Reports,
        │                 Activity, Login
        ├── components/
        │   ├── common/   Loader, EmptyState, ConfirmDialog,
        │   │             PageHeader, SearchBar, ErrorBoundary,
        │   │             ToastProvider
        │   ├── dashboard/ StatsCard, RecentActivity, TicketChart
        │   ├── tickets/  TicketForm, TicketFilters, CommentList
        │   ├── projects/ ProjectCard, ProjectForm
        │   └── (shared)  Navbar, KanbanColumn, TicketCard,
        │                 StatusBadge, UserAvatar
        ├── hooks/        useTickets, useProjects, useDashboard,
        │                 useNotifications, useSearch,
        │                 useDebounce, useLocalStorage
        ├── services/     api, authService, ticketService,
        │                 userService, projectService,
        │                 dashboardService, commentService,
        │                 notificationService, searchService,
        │                 labelService
        ├── store/        authStore, projectStore, ticketStore,
        │                 uiStore
        ├── types/        shared TypeScript interfaces
        └── utils/        constants, dateUtils, formatters,
                          validators
```
