# Business Finance Management Software — Backend

Express.js REST API for the **Business Finance Management Software** platform. Handles authentication verification, role-based access control (RBAC), and all business logic for HR, Finance, Admin, and Employee operations, backed by PostgreSQL.

<p align="left">
  <img alt="Express.js" src="https://img.shields.io/badge/Backend-Express.js-000000?logo=express&logoColor=white">
  <img alt="PostgreSQL" src="https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql&logoColor=white">
  <img alt="Firebase Auth" src="https://img.shields.io/badge/Auth-Firebase-FFCA28?logo=firebase&logoColor=black">
  <img alt="Node.js" src="https://img.shields.io/badge/Runtime-Node.js-339933?logo=node.js&logoColor=white">
</p>

> This is the backend service for the main project. See the [root README](../README.md) for the full system overview, architecture, and RBAC model. See [`BACKEND_FUNCTIONS.md`](../docs/BACKEND_FUNCTIONS.md) for the complete function-by-function API reference.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Authentication Flow](#authentication-flow)
- [Module Summary](#module-summary)
- [Available Scripts](#available-scripts)
- [Database Migrations](#database-migrations)
- [Error Handling & Logging](#error-handling--logging)
- [Contributing](#contributing)

---

## Overview

This service exposes a REST API consumed by the Next.js frontend. Every request is authenticated via a Firebase ID token and authorized by a centralized RBAC middleware before it reaches business logic. The backend owns:

- Employee, attendance, and leave management (HR)
- Transactions, payroll, and vendor payments (Finance)
- Expense claims and self-service data (Employee)
- User/role management, approvals, and audit logs (Admin)

---

## Tech Stack

| Component        | Technology |
|-------------------|------------|
| Runtime            | Node.js (v18+) |
| Framework           | Express.js |
| Database             | PostgreSQL |
| ORM / Query Builder    | Knex.js / Prisma *(pick one)* |
| Auth Verification       | Firebase Admin SDK |
| Validation                | Zod / Joi |
| File Storage                | Firebase Storage |
| PDF Generation                | pdfkit / puppeteer |

---

## Folder Structure

```
server/
├── config/
│   ├── firebaseAdmin.js     # Firebase Admin SDK initialization
│   └── db.js                # PostgreSQL connection pool
├── controllers/
│   ├── auth.controller.js
│   ├── employee.controller.js
│   ├── attendance.controller.js
│   ├── leave.controller.js
│   ├── payroll.controller.js
│   ├── transaction.controller.js
│   ├── vendor.controller.js
│   ├── expense.controller.js
│   ├── approval.controller.js
│   ├── dashboard.controller.js
│   └── audit.controller.js
├── middleware/
│   ├── firebaseAuth.js      # verifyFirebaseToken()
│   ├── rbac.js               # requireRole(), requireOwnershipOrRole()
│   ├── validate.js            # validateRequestBody()
│   ├── errorHandler.js
│   └── rateLimiter.js
├── routes/
│   ├── auth.routes.js
│   ├── employee.routes.js
│   ├── attendance.routes.js
│   ├── leave.routes.js
│   ├── payroll.routes.js
│   ├── transaction.routes.js
│   ├── vendor.routes.js
│   ├── expense.routes.js
│   ├── approval.routes.js
│   ├── dashboard.routes.js
│   └── audit.routes.js
├── services/
│   ├── payroll.service.js    # calculateSalary(), runPayrollBatch()
│   ├── notification.service.js
│   ├── report.service.js
│   └── audit.service.js
├── models/                    # DB query layer / schema definitions
├── migrations/
├── seeds/
├── tests/
├── .env.example
├── app.js
└── server.js
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- PostgreSQL v14+
- A Firebase project with Authentication enabled and a generated service account key

### Install & Run

```bash
# Install dependencies
npm install

# Create your local env file
cp .env.example .env
# then fill in DATABASE_URL and Firebase Admin credentials

# Run database migrations
npm run migrate

# (Optional) Seed sample data
npm run seed

# Start the dev server
npm run dev
```

The API will run on `http://localhost:5000` by default.

---

## Environment Variables

```env
PORT=5000
NODE_ENV=development

# PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/business_finance_management

# Firebase Admin SDK
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Misc
CLIENT_URL=http://localhost:3000
```

> Get Admin SDK credentials from **Firebase Console → Project Settings → Service Accounts → Generate new private key**. Never commit `.env` — it's already in `.gitignore`.

---

## Authentication Flow

1. Client signs in via the **Firebase Auth SDK** and obtains an ID token.
2. Every API request includes `Authorization: Bearer <Firebase ID token>`.
3. `verifyFirebaseToken()` middleware verifies the token via the Firebase Admin SDK and attaches `req.user` (`uid`, `email`, `role`).
4. `requireRole(...roles)` middleware checks `req.user.role` (from Firebase custom claims) against the roles allowed for that route.
5. If authorized, the request reaches the controller; otherwise it returns `403 Forbidden`.

Roles are assigned via `POST /api/users/:id/role`, which sets a Firebase custom claim and mirrors the role in the `users` table for SQL joins/reporting.

---

## Module Summary

| Module | Key Responsibilities | Primary Roles |
|--------|------------------------|----------------|
| Auth & Users | Sync Firebase users, assign roles, manage accounts | Admin, Super Admin |
| Employees | CRUD employee records, departments | HR, Admin |
| Attendance | Check-in/out, manual correction, summaries | Employee, HR, Admin |
| Leave | Apply, approve, reject, balance tracking | All (apply), HR/Admin (approve) |
| Payroll | Salary calculation, batch runs, approval, disbursement, payslips | Finance, Admin |
| Transactions | Income, expenses, verification, approval | Finance, Admin |
| Vendors | Vendor records and payments | Finance, Admin |
| Expense Claims | Submit, approve, reject, reimburse | Employee, Finance, Admin |
| Approvals | Unified pending-approval queue | Admin, HR, Finance |
| Dashboards | Per-role aggregated summaries | All (own dashboard) |
| Notifications | Email/SMS + in-app alerts | System-triggered |
| Audit Logs | Action history for compliance | Admin, Super Admin |
| Reports | PDF/Excel exports (payroll, attendance, expenses, transactions) | HR, Finance, Admin |

See [`BACKEND_FUNCTIONS.md`](../docs/BACKEND_FUNCTIONS.md) for the full function-level breakdown with endpoints.

---

## Available Scripts

| Script | Description |
|--------|--------------|
| `npm run dev` | Starts the server with hot-reload (nodemon) |
| `npm start` | Starts the server in production mode |
| `npm run migrate` | Runs pending database migrations |
| `npm run migrate:rollback` | Rolls back the last migration batch |
| `npm run seed` | Seeds sample/test data |
| `npm test` | Runs the test suite |
| `npm run lint` | Lints the codebase |

---

## Database Migrations

Migrations live in `/migrations` and define the schema for `users`, `employees`, `attendance`, `leave_requests`, `transactions`, `payroll`, `vendor_payments`, `expense_claims`, `approvals`, and `audit_logs`.

```bash
# Create a new migration
npm run migrate:make add_new_table

# Apply migrations
npm run migrate

# Roll back
npm run migrate:rollback
```

---

## Error Handling & Logging

- All routes are wrapped by a centralized `errorHandler()` middleware that returns consistent JSON error responses (`{ error: { message, code } }`).
- Every create/update/delete/approve action calls `logAction()` to write an entry to `audit_logs`, capturing who did what and when.
- Sensitive errors (DB/internal) are logged server-side but not leaked to API responses in production.

---

## Contributing

1. Create a feature branch off `main`
2. Keep controllers thin — business logic belongs in `services/`
3. Add/update tests for new endpoints
4. Ensure new routes are protected with `requireRole()` and match the permission matrix in the root `README.md`
5. Open a pull request