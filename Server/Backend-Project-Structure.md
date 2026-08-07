# Backend Folder Structure — Business Finance Management Software

A detailed breakdown of every folder and file in the Express.js backend, what it's responsible for, and how requests flow through the layers. Use this as the reference when adding new features so new code lands in the right place.

---

## Table of Contents

- [Guiding Principle: Layered Architecture](#guiding-principle-layered-architecture)
- [Full Tree](#full-tree)
- [Root Files](#root-files)
- [`/config`](#config)
- [`/routes`](#routes)
- [`/controllers`](#controllers)
- [`/services`](#services)
- [`/models`](#models)
- [`/middleware`](#middleware)
- [`/migrations`](#migrations)
- [`/seeds`](#seeds)
- [`/utils`](#utils)
- [`/validators`](#validators)
- [`/tests`](#tests)
- [Request Lifecycle Example](#request-lifecycle-example)
- [Naming Conventions](#naming-conventions)
- [Where Do I Put New Code?](#where-do-i-put-new-code)

---

## Guiding Principle: Layered Architecture

The backend follows a strict **4-layer flow** so that every request is handled the same predictable way, and each layer only knows about the one directly below it:

```
Route  →  Middleware  →  Controller  →  Service  →  Model  →  Database
```

| Layer | Knows about | Should NOT contain |
|-------|--------------|----------------------|
| **Routes** | Which URL maps to which controller function, and which middleware guards it | Business logic, SQL |
| **Controllers** | HTTP request/response (req, res) — parses input, calls a service, shapes the output | SQL queries, complex business rules |
| **Services** | Business logic (e.g. "how is salary calculated") | Express-specific code (`req`/`res`) |
| **Models** | How to read/write a specific table in PostgreSQL | Business rules |

This means a controller never talks to the database directly, and a service never touches `req`/`res` — which keeps business logic testable independent of HTTP, and keeps routes readable as a single source of truth for "what exists in this API."

---

## Full Tree

```
server/
├── app.js
├── server.js
├── package.json
├── .env.example
├── .gitignore
│
├── config/
│   ├── firebaseAdmin.js
│   ├── db.js
│   └── constants.js
│
├── routes/
│   ├── index.js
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
│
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
│
├── services/
│   ├── employee.service.js
│   ├── attendance.service.js
│   ├── leave.service.js
│   ├── payroll.service.js
│   ├── transaction.service.js
│   ├── vendor.service.js
│   ├── expense.service.js
│   ├── approval.service.js
│   ├── dashboard.service.js
│   ├── notification.service.js
│   ├── report.service.js
│   └── audit.service.js
│
├── models/
│   ├── user.model.js
│   ├── employee.model.js
│   ├── attendance.model.js
│   ├── leaveRequest.model.js
│   ├── payroll.model.js
│   ├── transaction.model.js
│   ├── vendor.model.js
│   ├── vendorPayment.model.js
│   ├── expenseClaim.model.js
│   ├── approval.model.js
│   └── auditLog.model.js
│
├── middleware/
│   ├── firebaseAuth.js
│   ├── rbac.js
│   ├── validate.js
│   ├── errorHandler.js
│   ├── notFound.js
│   ├── rateLimiter.js
│   └── upload.js
│
├── validators/
│   ├── employee.validator.js
│   ├── leave.validator.js
│   ├── payroll.validator.js
│   ├── transaction.validator.js
│   └── expense.validator.js
│
├── migrations/
│   ├── 20250101_create_users_table.js
│   ├── 20250102_create_employees_table.js
│   ├── 20250103_create_attendance_table.js
│   ├── 20250104_create_leave_requests_table.js
│   ├── 20250105_create_transactions_table.js
│   ├── 20250106_create_payroll_table.js
│   ├── 20250107_create_vendor_tables.js
│   ├── 20250108_create_expense_claims_table.js
│   ├── 20250109_create_approvals_table.js
│   └── 20250110_create_audit_logs_table.js
│
├── seeds/
│   ├── 01_users.js
│   ├── 02_employees.js
│   └── 03_sample_transactions.js
│
├── utils/
│   ├── logger.js
│   ├── asyncHandler.js
│   ├── apiResponse.js
│   ├── apiError.js
│   └── dateHelpers.js
│
└── tests/
    ├── unit/
    │   └── payroll.service.test.js
    └── integration/
        └── employee.routes.test.js
```

---

## Root Files

| File | Purpose |
|------|----------|
| `app.js` | Creates and configures the Express app: registers global middleware (CORS, JSON body parsing, helmet), mounts all routers from `/routes`, and attaches the error handler last. Exports the app without starting it — this makes it importable in tests. |
| `server.js` | The actual entry point. Imports `app.js`, connects to PostgreSQL, and calls `app.listen(PORT)`. Keeping this separate from `app.js` lets integration tests spin up the app without opening a real network port. |
| `.env.example` | Documents every environment variable the app needs, with placeholder values — copied to `.env` locally and never committed with real secrets. |
| `package.json` | Dependencies and npm scripts (`dev`, `start`, `migrate`, `seed`, `test`, `lint`). |

---

## `/config`

Environment and third-party service setup — anything that needs to run once at startup.

| File | Purpose |
|------|----------|
| `firebaseAdmin.js` | Initializes the Firebase Admin SDK using the service account credentials from env vars. Exported and used by `middleware/firebaseAuth.js` to verify ID tokens and by `auth.service.js` to set custom claims (roles). |
| `db.js` | Creates and exports the PostgreSQL connection pool (via `pg`, Knex, or Prisma client). All models import from here rather than opening their own connections. |
| `constants.js` | Shared enums/constants: role names (`EMPLOYEE`, `HR`, `FINANCE`, `ADMIN`, `SUPER_ADMIN`), status values (`pending`, `approved`, `rejected`, `paid`), pagination defaults. |

---

## `/routes`

Defines URL paths and wires each one to a middleware chain + controller function. Routes files should read almost like documentation.

| File | Purpose |
|------|----------|
| `index.js` | Combines all individual route files under their base paths (e.g. `/api/employees`, `/api/payroll`) and exports a single router mounted in `app.js`. |
| `auth.routes.js` | `/api/users/*` — sync user, get/update own profile, list users, set role, deactivate/delete. |
| `employee.routes.js` | `/api/employees/*` and `/api/departments/*` — CRUD for employee records. |
| `attendance.routes.js` | `/api/attendance/*` — check-in/out, own history, all history, manual correction, summary. |
| `leave.routes.js` | `/api/leave/*` — apply, list, approve, reject, cancel, balance. |
| `payroll.routes.js` | `/api/payroll/*` — run batch, approve batch, disburse, salary history, payslip. |
| `transaction.routes.js` | `/api/transactions/*` — record income/expense, verify, approve, list, revenue summary. |
| `vendor.routes.js` | `/api/vendors/*` — vendor CRUD and payment history. |
| `expense.routes.js` | `/api/expenses/*` — submit claim, list, approve, reject, reimburse, summary. |
| `approval.routes.js` | `/api/approvals/*` — unified pending queue and history across modules. |
| `dashboard.routes.js` | `/api/dashboard/*` — one summary endpoint per role. |
| `audit.routes.js` | `/api/audit-logs` — searchable audit trail. |

**Example — `employee.routes.js`:**

```js
const router = require('express').Router();
const { verifyFirebaseToken } = require('../middleware/firebaseAuth');
const { requireRole } = require('../middleware/rbac');
const { validate } = require('../middleware/validate');
const { createEmployeeSchema } = require('../validators/employee.validator');
const controller = require('../controllers/employee.controller');

router.use(verifyFirebaseToken);

router.get('/', requireRole('hr', 'admin'), controller.listEmployees);
router.get('/:id', requireRole('hr', 'admin', 'employee'), controller.getEmployeeById);
router.post('/', requireRole('hr', 'admin'), validate(createEmployeeSchema), controller.createEmployee);
router.patch('/:id', requireRole('hr', 'admin'), controller.updateEmployee);
router.delete('/:id', requireRole('admin'), controller.deleteEmployee);

module.exports = router;
```

---

## `/controllers`

Thin HTTP handlers. A controller function's job is: read `req`, call one service function, send a response. No SQL, no complex branching logic.

| File | Purpose |
|------|----------|
| `employee.controller.js` | Handles employee CRUD requests, delegates to `employee.service.js`. |
| `attendance.controller.js` | Handles check-in/out and attendance queries. |
| `leave.controller.js` | Handles leave application and approval requests. |
| `payroll.controller.js` | Handles payroll batch runs, approvals, disbursement, payslip retrieval. |
| `transaction.controller.js` | Handles income/expense recording, verification, approval. |
| `vendor.controller.js` | Handles vendor and vendor-payment requests. |
| `expense.controller.js` | Handles expense claim submission and approval workflow. |
| `approval.controller.js` | Handles the unified pending-approvals queue. |
| `dashboard.controller.js` | Handles per-role dashboard summary requests. |
| `audit.controller.js` | Handles audit log search/listing. |

**Example — `employee.controller.js`:**

```js
const employeeService = require('../services/employee.service');
const { successResponse } = require('../utils/apiResponse');
const asyncHandler = require('../utils/asyncHandler');

exports.listEmployees = asyncHandler(async (req, res) => {
  const employees = await employeeService.listEmployees(req.query);
  return successResponse(res, employees);
});

exports.createEmployee = asyncHandler(async (req, res) => {
  const employee = await employeeService.createEmployee(req.body, req.user);
  return successResponse(res, employee, 201);
});
```

---

## `/services`

Where the actual business logic lives. Services orchestrate one or more model calls, apply business rules, and are the layer unit tests target most.

| File | Purpose |
|------|----------|
| `employee.service.js` | Employee creation rules (e.g. linking to a `users` row), department validation. |
| `attendance.service.js` | Working-hours calculation, duplicate check-in prevention. |
| `leave.service.js` | Leave balance calculation, overlapping-request checks, approval state transitions. |
| `payroll.service.js` | `calculateSalary()`, `runPayrollBatch()`, `approvePayrollBatch()`, `disburseSalaries()` — the most business-rule-heavy service in the app. |
| `transaction.service.js` | Transaction verification/approval state machine, revenue aggregation. |
| `vendor.service.js` | Vendor payment recording and history. |
| `expense.service.js` | Claim approval workflow, reimbursement status transitions. |
| `approval.service.js` | Aggregates pending items from leave/expense/transaction services into one queue. |
| `dashboard.service.js` | Aggregates counts/sums from multiple models per role. |
| `notification.service.js` | Sends email/SMS and writes in-app notification records; called by other services (e.g. after payroll disbursement). |
| `report.service.js` | Generates PDF/Excel exports (payslips, payroll batch report, attendance report). |
| `audit.service.js` | `logAction()` — called by every other service after a create/update/delete/approve. |

---

## `/models`

The only layer allowed to write SQL / call the query builder. One model file per table, exposing plain functions like `findById`, `create`, `update`.

| File | Table |
|------|-------|
| `user.model.js` | `users` |
| `employee.model.js` | `employees` |
| `attendance.model.js` | `attendance` |
| `leaveRequest.model.js` | `leave_requests` |
| `payroll.model.js` | `payroll` |
| `transaction.model.js` | `transactions` |
| `vendor.model.js` / `vendorPayment.model.js` | `vendors` / `vendor_payments` |
| `expenseClaim.model.js` | `expense_claims` |
| `approval.model.js` | `approvals` |
| `auditLog.model.js` | `audit_logs` |

**Example — `employee.model.js`:**

```js
const db = require('../config/db');

exports.findAll = (filters) => db('employees').where(filters).select('*');
exports.findById = (id) => db('employees').where({ id }).first();
exports.create = (data) => db('employees').insert(data).returning('*');
exports.update = (id, data) => db('employees').where({ id }).update(data).returning('*');
exports.remove = (id) => db('employees').where({ id }).del();
```

---

## `/middleware`

Cross-cutting concerns applied to routes, in the order they run.

| File | Purpose |
|------|----------|
| `firebaseAuth.js` | `verifyFirebaseToken()` — verifies the Bearer token via Firebase Admin SDK, attaches `req.user = { uid, email, role }`. Runs first on every protected route. |
| `rbac.js` | `requireRole(...roles)` and `requireOwnershipOrRole(...roles)` — checks `req.user.role` against what the route allows; returns `403` if not permitted. |
| `validate.js` | `validate(schema)` — validates `req.body`/`req.query` against a Zod/Joi schema before the controller runs; returns `400` with details on failure. |
| `errorHandler.js` | Final middleware in `app.js` — catches errors thrown anywhere in the chain (including async ones, via `asyncHandler`) and returns a consistent `{ error: { message, code } }` JSON shape. |
| `notFound.js` | Catches requests to undefined routes and returns a clean `404` instead of Express's default HTML page. |
| `rateLimiter.js` | Applies request-rate limits, particularly on file upload and any bulk-report endpoints. |
| `upload.js` | Multer (or similar) configuration for handling receipt/document uploads before they're passed to storage. |

---

## `/validators`

Input-shape definitions (Zod/Joi schemas), kept separate from middleware so they're reusable and easy to unit test on their own.

| File | Validates |
|------|------------|
| `employee.validator.js` | Employee create/update payloads |
| `leave.validator.js` | Leave application payloads |
| `payroll.validator.js` | Payroll run parameters (month, year) |
| `transaction.validator.js` | Transaction creation payloads |
| `expense.validator.js` | Expense claim submission payloads |

---

## `/migrations`

One file per schema change, timestamp-prefixed so they run in order. Never edit an old migration that's already been applied in a shared environment — add a new one instead.

---

## `/seeds`

Scripts that populate the database with sample data for local development (a handful of users across each role, a few employees, sample transactions) so the app is usable immediately after setup.

---

## `/utils`

Small, dependency-free helper functions used across layers.

| File | Purpose |
|------|----------|
| `logger.js` | Centralized logger (e.g. wraps `winston`/`pino`) used instead of raw `console.log`. |
| `asyncHandler.js` | Wraps async controller functions so thrown errors are automatically passed to `errorHandler()` instead of crashing the process. |
| `apiResponse.js` | `successResponse(res, data, status)` — enforces a consistent success response shape across every endpoint. |
| `apiError.js` | Custom `ApiError` class (`message`, `statusCode`) thrown by services and caught by `errorHandler.js`. |
| `dateHelpers.js` | Shared date math (e.g. computing pay periods, working days in a month). |

---

## `/tests`

| Folder | Purpose |
|--------|----------|
| `unit/` | Tests services and utils in isolation (mocking models/DB calls) — e.g. `payroll.service.test.js` verifies `calculateSalary()` math without hitting Postgres. |
| `integration/` | Spins up `app.js` (via `supertest`) and hits real routes against a test database — e.g. `employee.routes.test.js` verifies RBAC actually blocks a non-HR user from `POST /api/employees`. |

---

## Request Lifecycle Example

Walking a single request end-to-end — `POST /api/leave` (an employee applying for leave):

1. **Route** (`leave.routes.js`) matches `POST /`.
2. **`verifyFirebaseToken`** middleware verifies the ID token, sets `req.user`.
3. **`requireRole('employee','hr','finance','admin')`** middleware confirms the caller is allowed to apply for leave (in this case, everyone).
4. **`validate(applyLeaveSchema)`** middleware checks the request body shape (`type`, `startDate`, `endDate`, `reason`).
5. **`leave.controller.js` → `applyForLeave()`** reads `req.body` and `req.user`, calls the service.
6. **`leave.service.js` → `applyForLeave()`** checks for overlapping requests, computes requested days against balance, then calls the model.
7. **`leaveRequest.model.js` → `create()`** inserts the row into `leave_requests`.
8. Service calls **`audit.service.js` → `logAction()`** to record the action.
9. Controller sends the created record back via **`apiResponse.js` → `successResponse()`**.
10. If anything throws at any step, **`asyncHandler`** forwards it to **`errorHandler.js`**, which returns a consistent error response.

---

## Naming Conventions

| Type | Convention | Example |
|------|-------------|---------|
| Route files | `<resource>.routes.js` | `employee.routes.js` |
| Controller files | `<resource>.controller.js` | `employee.controller.js` |
| Service files | `<resource>.service.js` | `employee.service.js` |
| Model files | `<resource>.model.js` (singular) | `employee.model.js` |
| Validator files | `<resource>.validator.js` | `employee.validator.js` |
| Migration files | `<timestamp>_<action>_<table>.js` | `20250102_create_employees_table.js` |
| Functions | `camelCase`, verb-first | `createEmployee`, `getOwnAttendance` |
| DB tables | `snake_case`, plural | `employees`, `leave_requests` |
| Route paths | `kebab-case`, plural nouns | `/api/expense-claims` |

---

## Where Do I Put New Code?

| I need to... | Goes in |
|----------------|----------|
| Add a new URL / endpoint | `routes/` (+ wire up controller) |
| Parse a new request or shape a new response | `controllers/` |
| Add a new business rule (e.g. "leave can't exceed balance") | `services/` |
| Add a new database table or query | `models/` (+ a migration) |
| Add a new permission check | `middleware/rbac.js` |
| Add a new input validation rule | `validators/` |
| Add a reusable helper (formatting, math) | `utils/` |
| Add a scheduled/background task | `services/` (triggered by a job runner, not a route) |