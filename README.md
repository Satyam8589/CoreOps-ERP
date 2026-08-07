# Business Finance Management Software

A role-based, full-stack company operations platform that simulates how a real IT company manages employees, attendance, payroll, transactions, and expenses — built with **Next.js**, **Express.js**, and **PostgreSQL**.

<p align="left">
  <img alt="Next.js" src="https://img.shields.io/badge/Frontend-Next.js-000000?logo=next.js&logoColor=white">
  <img alt="Express.js" src="https://img.shields.io/badge/Backend-Express.js-000000?logo=express&logoColor=white">
  <img alt="PostgreSQL" src="https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql&logoColor=white">
  <img alt="Firebase Auth" src="https://img.shields.io/badge/Auth-Firebase-FFCA28?logo=firebase&logoColor=black">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-green">
</p>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Roles & Permissions (RBAC)](#roles--permissions-rbac)
- [Company Workflow](#company-workflow)
- [Database Schema (High Level)](#database-schema-high-level)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Overview](#api-overview)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**Business Finance Management Software** is a simplified but realistic simulation of how an IT company runs its internal operations — from client payments and payroll to employee attendance and expense claims. It's built around four core dashboards (**Admin**, **HR**, **Finance**, **Employee**), each scoped to exactly the data and actions that role should have access to.

The project is designed to be:
- **Realistic** — modeled on how actual companies separate HR, Finance, and Admin responsibilities.
- **Secure by design** — every API route is protected by centralized Role-Based Access Control (RBAC).
- **Achievable** — scoped to a standard, well-understood stack (Next.js + Express.js + PostgreSQL) so it's practical to build and maintain as a full-stack project.

---

## Key Features

### 🛠️ Admin
- Company-wide dashboard: total employees, monthly payroll, company revenue
- Pending approvals queue (leave, expenses, transactions)
- Full transaction ledger and expense reports
- User & role management

### 👥 HR
- Attendance tracking (check-in / check-out, working hours)
- Leave request review and approval
- Employee record management (details, department, salary, joining date)
- Payroll visibility

### 💰 Finance
- Incoming client payments
- Company expense recording
- Salary processing (attendance, overtime, bonuses, taxes, deductions)
- Vendor payments
- Transaction verification

### 🧑‍💼 Employee (Self-Service)
- Personal attendance records
- Salary history & downloadable payslips
- Leave request submission and status tracking
- Expense claim submission with receipt upload

---

## Tech Stack

| Layer            | Technology                                   |
|-------------------|-----------------------------------------------|
| Frontend          | [Next.js](https://nextjs.org/) (React)        |
| Backend / API      | [Express.js](https://expressjs.com/)          |
| Database           | [PostgreSQL](https://www.postgresql.org/)     |
| Authentication      | [Firebase Authentication](https://firebase.google.com/docs/auth) |
| Authorization       | Firebase custom claims (role) + Express RBAC middleware |
| File Storage        | Firebase Storage or other object storage (receipts, payslips, reports) |

---

## System Architecture

The application follows a classic **3-tier architecture** with a centralized RBAC layer between the API and business logic:

```
Client Layer (Browser)
   └── Admin / HR / Finance / Employee Dashboards
        │  Firebase Auth SDK (sign-in, ID token)
        ▼
Presentation Layer — Next.js (SSR/CSR, role-based routing)
        │  HTTPS / REST (Authorization: Bearer <Firebase ID token>)
        ▼
Application Layer — Express.js API
   ├── Firebase Admin SDK (verifies ID token on every request)
   ├── RBAC Middleware (reads role from custom claims, checks route permission)
   └── Domain Services (Employee/HR, Attendance/Leave, Payroll/Finance, Transactions/Expense)
        │  SQL (ORM)
        ▼
Data Layer
   ├── PostgreSQL (employees, attendance, payroll, transactions, leave, expenses)
   └── Firebase Storage / Object Storage (receipts, payslips, generated reports)
        │
        ▼
Cross-Cutting Services — Notifications, Audit Logging, Report/Export Engine
```

**How auth works in this project:**
1. The Next.js client signs the user in with the **Firebase Auth SDK** (email/password, Google, etc.) and gets a Firebase **ID token**.
2. The client sends that ID token as a `Bearer` token on every API request to Express.js.
3. Express uses the **Firebase Admin SDK** to verify the token on the server and extract the user's UID and **custom claims**.
4. A user's **role** (`employee`, `hr`, `finance`, `admin`, `super_admin`) is stored as a **Firebase custom claim**, set via the Admin SDK when an account is created or promoted (e.g. by an Admin action).
5. The RBAC middleware reads `req.user.role` from the verified token and checks it against the permission matrix before the request reaches any domain service — the flow and enforcement point are identical to a JWT-based setup, just with Firebase issuing and verifying the token instead of a custom auth server.

> A full architecture document with diagrams (high-level architecture, authentication/RBAC flow, and deployment layout) is available in [`docs/architecture.pdf`](./docs/architecture.pdf).

---

## Roles & Permissions (RBAC)

Access is controlled by role, not by individual user. Recommended implementation uses **five roles**:

| Role         | Scope |
|--------------|-------|
| **Super Admin** | Full control of the system, including configuration and top-level oversight |
| **Admin**       | Day-to-day operations — employees, approvals, transactions, reporting |
| **HR**          | Employee management, attendance oversight, leave approvals |
| **Finance**     | Transactions, payroll processing, vendor payments, expense approvals |
| **Employee**    | Personal dashboard only — own attendance, leave, salary, payslips, expense claims |

### Permission Matrix

| Feature                  | Employee | HR   | Finance | Admin |
|---------------------------|:--------:|:----:|:-------:|:-----:|
| View own profile          | ✅ | ✅ | ✅ | ✅ |
| View all employees        | ❌ | ✅ | ✅ | ✅ |
| Add employee               | ❌ | ✅ | ❌ | ✅ |
| Edit employee details       | ❌ | ✅ | ❌ | ✅ |
| Delete employee             | ❌ | ❌ | ❌ | ✅ |
| Mark attendance             | ✅ (self) | ✅ | ❌ | ✅ |
| View attendance             | Self | All | ❌ | All |
| Apply leave                 | ✅ | ✅ | ✅ | ✅ |
| Approve leave                | ❌ | ✅ | ❌ | ✅ |
| View payroll                 | Self | ✅ | ✅ | ✅ |
| Generate payroll              | ❌ | ❌ | ✅ | ✅ |
| Process salary                 | ❌ | ❌ | ✅ | ✅ |
| View transactions               | ❌ | ❌ | ✅ | ✅ |
| Add transactions                 | ❌ | ❌ | ✅ | ✅ |
| Verify transactions               | ❌ | ❌ | ✅ | ✅ |
| Delete transactions                | ❌ | ❌ | ❌ | ✅ |
| Submit expense claim                | ✅ | ❌ | ❌ | ❌ |
| Approve expense claim                | ❌ | ❌ | ✅ | ✅ |
| View expense reports                  | Self | ❌ | ✅ | ✅ |
| Manage users & roles                   | ❌ | ❌ | ❌ | ✅ |

### CRUD Summary by Role

| Role     | Create                  | Read         | Update       | Delete   |
|----------|--------------------------|--------------|--------------|----------|
| Employee | Limited                   | Own Data     | Own Data     | ❌       |
| HR       | Employees, Attendance      | HR Data      | HR Data      | Limited  |
| Finance  | Transactions, Payroll       | Finance Data | Finance Data | Limited  |
| Admin    | Everything                   | Everything   | Everything   | Everything |

---

## Company Workflow

The system models a complete, realistic money and workforce lifecycle:

```
Client pays ₹10,00,000
        ↓
Finance verifies payment
        ↓
Manager/Admin approves
        ↓
Money added to company account
        ↓
Employees work during the month
        ↓
HR records attendance and leaves
        ↓
Finance calculates salaries
        ↓
Admin approves payroll
        ↓
Salary transferred to employees
        ↓
Employees receive payslips
```

---

## Database Schema (High Level)

| Module              | Primary Tables                          | Key Relationships |
|---------------------|-------------------------------------------|--------------------|
| Identity & Access    | `users`, `roles`                          | `users.role_id → roles.id` |
| HR                    | `employees`, `attendance`, `leave_requests` | `employees.user_id → users.id`, `attendance.employee_id → employees.id` |
| Finance                | `transactions`, `payroll`, `vendor_payments` | `payroll.employee_id → employees.id` |
| Employee Self-Service    | `expense_claims`, `payslips`              | `expense_claims.employee_id → employees.id`, `payslips.payroll_id → payroll.id` |
| Admin / Oversight         | `audit_logs`, `approvals`                | `approvals.requested_by / approved_by → users.id` |

---

## Project Structure

```
business-finance-management-software/
├── client/                 # Next.js frontend
│   ├── pages/
│   │   ├── admin/
│   │   ├── hr/
│   │   ├── finance/
│   │   └── employee/
│   ├── components/
│   └── lib/
├── server/                  # Express.js backend
│   ├── controllers/
│   ├── middleware/
│   │   ├── firebaseAuth.js   # Verifies Firebase ID token (Admin SDK)
│   │   └── rbac.js           # Checks role from custom claims
│   ├── routes/
│   ├── services/
│   ├── config/
│   │   └── firebaseAdmin.js  # Firebase Admin SDK init
│   └── models/
├── database/
│   ├── migrations/
│   └── seeds/
├── docs/
│   └── architecture.pdf
├── .env.example
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+)
- npm or yarn
- A [Firebase project](https://console.firebase.google.com/) with **Authentication** enabled (Email/Password and/or any providers you plan to support)

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/business-finance-management-software.git
cd business-finance-management-software

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Database Setup

```bash
# Create the database
createdb business_finance_management

# Run migrations
cd server
npm run migrate

# (Optional) Seed sample data
npm run seed
```

### Running Locally

```bash
# Start the backend (from /server)
npm run dev

# Start the frontend (from /client)
npm run dev
```

The frontend will run on `http://localhost:3000` and the API on `http://localhost:5000` (adjust ports as configured).

---

## Environment Variables

Create a `.env` file in `/server` based on `.env.example`:

```env
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/business_finance_management
NODE_ENV=development

# Firebase Admin SDK (server-side token verification)
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

Create a `.env.local` file in `/client` for the Firebase client SDK:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-firebase-project-id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
```

> Get the Admin SDK credentials from **Firebase Console → Project Settings → Service Accounts → Generate new private key**. Never commit this key — keep it in `.env` and add it to `.gitignore`.

---

## API Overview

> Sign-in itself happens client-side via the Firebase Auth SDK, not through this API. Every route below expects an `Authorization: Bearer <Firebase ID token>` header, which Express verifies with the Firebase Admin SDK.

| Method | Endpoint                  | Access           | Description |
|--------|-----------------------------|-------------------|--------------|
| POST   | `/api/users/set-role`         | Admin, Super Admin | Assign a role to a user via Firebase custom claims |
| GET    | `/api/employees`               | HR, Admin         | List all employees |
| POST   | `/api/employees`                | HR, Admin         | Add a new employee |
| GET    | `/api/attendance/me`             | Employee+         | View own attendance |
| POST   | `/api/leave`                      | All roles         | Apply for leave |
| PATCH  | `/api/leave/:id/approve`           | HR, Admin         | Approve/reject leave |
| POST   | `/api/transactions`                 | Finance, Admin    | Record a transaction |
| POST   | `/api/payroll/run`                   | Finance, Admin    | Trigger payroll processing |
| POST   | `/api/expenses`                       | Employee          | Submit an expense claim |
| PATCH  | `/api/expenses/:id/approve`            | Finance, Admin    | Approve an expense claim |

> Full endpoint documentation to be added as the API is implemented.

---

## Roadmap

- [ ] Firebase Authentication integration + custom claims for roles
- [ ] RBAC middleware (Express, backed by Firebase custom claims)
- [ ] Employee & attendance management
- [ ] Leave request workflow
- [ ] Transaction ledger and payroll processing
- [ ] Expense claims with receipt uploads
- [ ] Admin analytics dashboard
- [ ] Email/SMS notifications for approvals
- [ ] PDF payslip and report generation
- [ ] Unit & integration test coverage
- [ ] CI/CD pipeline

---

## Contributing

Contributions are welcome. Please open an issue to discuss significant changes before submitting a pull request.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the [MIT License](./LICENSE).
