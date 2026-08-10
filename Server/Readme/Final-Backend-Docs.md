# 🚀 CoreOps-ERP

### Enterprise Employee, Finance & Business Management Platform

**A centralized ERP-style platform for managing employees, HR operations, payroll, finance, transactions, approvals, and company operations.**









---

## 📌 Overview

**CoreOps-ERP** is a full-stack enterprise management platform designed to centralize employee management, HR operations, payroll, financial transactions, expense management, vendor payments, approvals, and reporting into a single system.

The system is designed around a simple principle:

> **Everyone working in the company is an Employee. Their department and role determine what they can access and what actions they can perform.**

This creates a clean separation between:

- **Employee** → Uses employee self-service features
- **HR** → Manages employees, attendance, leave, and salaries
- **Finance & Management** → Reviews and approves financial operations
- **Admin** → Manages the application and users
- **Super Admin** → Has complete system-level control

---

# 🎯 Project Goals

CoreOps-ERP aims to provide a centralized platform for:

- 👤 Employee Management
- 🏢 Department Management
- 🧑‍💼 HR Management
- 💰 Salary Management
- 💵 Payroll Processing
- 📅 Attendance Management
- 📝 Leave Management
- 💳 Transaction Management
- 💸 Expense Claims
- 🏪 Vendor Management
- ✅ Approval Workflows
- 📊 Business & Financial Dashboards
- 🔔 Notifications
- 📄 Reports & Documents
- 🔍 Audit Logging
- 🔐 Role-Based Access Control

---

# 🏗️ System Architecture

```
                         ┌──────────────────────┐
                         │      Next.js         │
                         │      Frontend        │
                         └──────────┬───────────┘
                                    │
                                    │ REST API
                                    ▼
                         ┌──────────────────────┐
                         │     Express.js       │
                         │       Backend        │
                         └──────────┬───────────┘
                                    │
                           Authentication
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   Firebase Auth      │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │    RBAC Middleware   │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │      Validation      │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │     Controllers      │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │      Services        │
                         │   Business Logic     │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │       Models         │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │     PostgreSQL       │
                         │       Database       │
                         └──────────────────────┘

```

---

# 👥 User & Role Architecture

CoreOps-ERP separates **Employee**, **Department**, and **Role**.

### Employee

Represents the person working in the company. **Everyone working in the company is an employee**, regardless of their role.

### Department

Represents where the employee works.

Departments are **dynamic and unlimited**. Admin can create as many departments as the company needs; the system does not restrict the company to a predefined number of departments.

Examples include Engineering, Human Resources, Finance, Marketing, Sales, Operations, IT, Legal, Support, or any custom department.

### Role

Defines what the employee can do inside the application.

Roles are independent from departments. An employee can belong to any department while having a role such as `EMPLOYEE`, `HR`, `FINANCE_MANAGEMENT`, `ADMIN`, or `SUPER_ADMIN`.

```text
                              COMPANY
                                 │
                                 ▼
                    ┌─────────────────────┐
                    │      EMPLOYEE       │
                    │  Everyone working   │
                    │  in the company is  │
                    │     an employee     │
                    └──────────┬──────────┘
                               │
                 ┌─────────────┴─────────────┐
                 │                           │
                 ▼                           ▼
          ┌──────────────┐            ┌──────────────┐
          │  DEPARTMENT  │            │     ROLE     │
          └──────┬───────┘            └────────┬─────┘
                 │                             │
       Admin can create                        │
       unlimited departments                   │
                 │                    ┌────────┼──────────────────┐
        ┌────────┼────────┬──────┐    │        │                  │
        ▼        ▼        ▼      ▼    ▼        ▼                  ▼
   Engineering   HR     Finance Sales Employee  HR       FINANCE_MANAGEMENT
   Marketing   Operations  IT   Legal            │
   Support     and any custom                    ▼
   department                                 ADMIN
                                                  │
                                                  ▼
                                            SUPER_ADMIN
```

### Core Concept

```text
EMPLOYEE
   │
   ├── belongs to → DEPARTMENT
   │
   └── has        → ROLE
```

- **Employee** = the person working in the company.
- **Department** = where the employee works.
- **Role** = what the employee is allowed to do in the application.
- **Admin** = can create and manage any number of departments.
- **Roles and departments are independent**. An employee can belong to any department while having any permitted role.


This means an HR Manager is still an employee:

```
Name: Priya Sharma
Department: Human Resources
Designation: HR Manager
Role: HR

```

A Finance Manager is also an employee:

```
Name: Amit Kumar
Department: Finance
Designation: Finance Manager
Role: FINANCE_MANAGEMENT

```

---

# 🔐 Role-Based Access Control

CoreOps-ERP uses **Role-Based Access Control (RBAC)** to control what each employee can access.

## 🧑 Employee

The standard employee self-service role.

### Access

- My Profile
- My Attendance
- My Leave
- My Salary
- My Payslips
- My Expense Claims
- Notifications

### Restrictions

- Cannot manage other employees
- Cannot change salary
- Cannot approve financial transactions
- Cannot access company-wide financial information

---

## 🧑‍💼 HR

HR receives all normal employee functionality plus HR management capabilities.

### Responsibilities

- Create employees
- Update employee information
- Manage departments
- Manage attendance
- Manage leave
- Set employee salaries
- Maintain salary history
- View payroll information
- Generate HR reports

### Important Rule

> **HR is responsible for setting and maintaining employee salary information.**

HR can set the salary of an employee from **any department**.

Example:

```
HR
 │
 ├── Engineering Employee → ₹60,000
 ├── Finance Employee     → ₹75,000
 ├── Marketing Employee   → ₹45,000
 └── Sales Employee       → ₹50,000

```

---

## 💰 Finance & Management

Finance and Management are combined into a single operational role.

This role is responsible for **financial review, verification, and approval**.

### Responsibilities

- View company revenue
- View expenses
- View transactions
- Review payroll
- Approve payroll
- Approve expense claims
- Approve vendor payments
- Verify financial transactions
- Generate financial reports

### Important Rule

> **Finance & Management can approve money but cannot change employee salary.**

The responsibility is separated:

```
HR
 │
 └── Sets Employee Salary
          │
          ▼
     Payroll Calculation
          │
          ▼
Finance & Management
          │
     Approve / Reject
          │
          ▼
       Payment

```

---

## ⚙️ Admin

Admin manages the application itself.

### Responsibilities

- User management
- Role management
- Department management
- Create unlimited departments
- Update department details
- Activate/deactivate departments
- Assign employees to departments
- System configuration
- Access management
- Reports
- Audit logs
- Application administration

Admin is also an employee and retains the normal employee dashboard.

---

## 👑 Super Admin

Super Admin has the highest level of system access.

### Responsibilities

- Everything Admin can do
- Manage Admin accounts
- Manage roles
- Manage permissions
- System-level configuration
- Complete audit access
- Security configuration

---

# 📊 Permission Matrix

| FeatureEmployeeHRFinance & ManagementAdminSuper Admin |     |            |         |         |          |
| ----------------------------------------------------- | --- | ---------- | ------- | ------- | -------- |
| Own Profile                                           | ✅   | ✅          | ✅       | ✅       | ✅        |
| Own Attendance                                        | ✅   | ✅          | ✅       | ✅       | ✅        |
| Own Leave                                             | ✅   | ✅          | ✅       | ✅       | ✅        |
| Own Salary                                            | 👁️ | 👁️        | 👁️     | 👁️     | 👁️      |
| Own Payslip                                           | ✅   | ✅          | ✅       | ✅       | ✅        |
| Own Expenses                                          | ✅   | ✅          | ✅       | ✅       | ✅        |
| View Employees                                        | ❌   | ✅          | 👁️     | ✅       | ✅        |
| Create Employee                                       | ❌   | ✅          | ❌       | ✅       | ✅        |
| Edit Employee                                         | ❌   | ✅          | ❌       | ✅       | ✅        |
| Set Employee Salary                                   | ❌   | **✅**      | ❌       | Limited | **✅**    |
| Salary History                                        | Own | All        | All     | All     | All      |
| Attendance Management                                 | Own | **All**    | ❌       | All     | All      |
| Leave Management                                      | Own | **All**    | ❌       | All     | All      |
| Transactions                                          | ❌   | ❌          | **✅**   | ✅       | ✅        |
| Payroll Calculation                                   | ❌   | **Manage** | Review  | Manage  | Full     |
| Payroll Approval                                      | ❌   | ❌          | **✅**   | ✅       | ✅        |
| Expense Approval                                      | ❌   | ❌          | **✅**   | ✅       | ✅        |
| Vendor Payments                                       | ❌   | ❌          | **✅**   | ✅       | ✅        |
| Financial Reports                                     | ❌   | ❌          | **✅**   | ✅       | ✅        |
| User Management                                       | ❌   | ❌          | ❌       | **✅**   | **✅**    |
| Role Management                                       | ❌   | ❌          | ❌       | Limited | **Full** |
| Audit Logs                                            | ❌   | Limited    | Limited | ✅       | **Full** |

---

# 💵 Salary & Payroll Workflow

Salary management is intentionally separated from financial approval.

## Step 1 — HR Sets Salary

```
HR
 │
 ▼
Select Employee
 │
 ▼
Salary Configuration
 │
 ├── Basic Salary
 ├── HRA
 ├── Allowances
 └── Other Components

```

Example:

```
Basic Salary       ₹50,000
HRA                ₹10,000
Other Allowance     ₹5,000
──────────────────────────
Gross Salary       ₹65,000

```

---

## Step 2 — System Calculates Payroll

At the end of the payroll period:

```
Basic Salary
     +
Allowances
     +
Bonus
     +
Overtime
     -
Tax
     -
PF
     -
Other Deductions
     =
Net Salary

```

---

## Step 3 — Finance & Management Reviews

```
Payroll Generated
       │
       ▼
Finance & Management
       │
   ┌───┴────┐
   ▼        ▼
APPROVE   REJECT
   │
   ▼
Payment

```

---

## Step 4 — Employee Receives Payslip

```
Payment Completed
       │
       ▼
Payslip Generated
       │
       ▼
Employee Dashboard

```

---

# 🏦 Financial Transaction Workflow

### Incoming Payment

```
Client
  │
  ▼
Incoming Payment
  │
  ▼
Finance Verification
  │
  ▼
Finance & Management Approval
  │
  ▼
Transaction Completed
  │
  ▼
Revenue Dashboard

```

### Company Expense

```
Expense Created
      │
      ▼
Verification
      │
      ▼
Finance & Management
      │
 ┌────┴────┐
 ▼         ▼
Approve   Reject
 │
 ▼
Transaction Completed

```

---

# 💸 Employee Expense Claim

An employee can submit a reimbursement request.

```
Employee
   │
   ▼
Submit Expense Claim
   │
   ▼
Upload Receipt
   │
   ▼
Pending Approval
   │
   ▼
Finance & Management
   │
 ┌─┴──────┐
 ▼        ▼
Approve  Reject
 │
 ▼
Reimbursement
 │
 ▼
Employee

```

---

# 🏪 Vendor Payment Workflow

```
Vendor
   │
   ▼
Invoice
   │
   ▼
Vendor Payment Request
   │
   ▼
Finance Verification
   │
   ▼
Finance & Management
   │
 ┌─┴──────┐
 ▼        ▼
Approve  Reject
 │
 ▼
Payment

```

---

# 📅 Attendance Workflow

```
Employee
   │
   ├── Check In
   │
   ├── Work
   │
   └── Check Out
          │
          ▼
   Working Hours
          │
          ▼
      Attendance
          │
          ▼
        Payroll

```

HR can view and manage attendance records for all employees.

---

# 📝 Leave Workflow

```
Employee
   │
   ▼
Apply Leave
   │
   ▼
Pending
   │
   ▼
HR Review
   │
 ┌─┴──────┐
 ▼        ▼
Approve  Reject
 │
 ▼
Leave Balance Updated

```

---

# 🗄️ Database Architecture

The final database contains **17 tables**.

```
01. users
02. roles
03. departments
04. employees
05. employee_salary_history
06. attendance
07. leave_requests
08. leave_balances
09. payroll
10. transactions
11. vendors
12. vendor_payments
13. expense_claims
14. approvals
15. audit_logs
16. notifications
17. documents

```

---

# 🔗 Database Relationships

```
                         ┌──────────────┐
                         │    USERS     │
                         └──────┬───────┘
                                │
                                │ 1:1
                                ▼
                         ┌──────────────┐
                         │  EMPLOYEES   │
                         └──────┬───────┘
                                │
       ┌────────────┬───────────┼───────────┬────────────┐
       │            │           │           │            │
       ▼            ▼           ▼           ▼            ▼
  ATTENDANCE      LEAVE      PAYROLL    EXPENSES    SALARY HISTORY
                     │           │           │
                     └───────────┼───────────┘
                                 ▼
                           ┌────────────┐
                           │ APPROVALS  │
                           └────────────┘


┌──────────────┐
│ DEPARTMENTS  │
└──────┬───────┘
       │
       ▼
   EMPLOYEES


┌──────────────┐
│    ROLES     │
└──────┬───────┘
       │
       ▼
   EMPLOYEES


┌──────────────┐
│   VENDORS    │
└──────┬───────┘
       │
       ▼
VENDOR_PAYMENTS


USERS
 │
 ├──────────► AUDIT_LOGS
 ├──────────► NOTIFICATIONS
 └──────────► DOCUMENTS

```

---

# 📁 Backend Structure

```
server/
│
├── app.js
├── server.js
├── package.json
├── .env.example
├── .gitignore
│
├── config/
│   ├── firebaseAdmin.js
│   ├── prisma.js
│   └── constants.js

├── prisma/
│   ├── schema.prisma
│   ├── seed.js
│   └── migrations/
│
├── modules/
│   ├── auth/
│   │   ├── auth.controller.js
│   │   ├── auth.routes.js
│   │   └── auth.service.js
│   ├── employee/
│   │   ├── employee.controller.js
│   │   ├── employee.routes.js
│   │   ├── employee.service.js
│   │   └── employee.validator.js
│   ├── attendance/
│   │   ├── attendance.controller.js
│   │   ├── attendance.routes.js
│   │   └── attendance.service.js
│   ├── leave/
│   │   ├── leave.controller.js
│   │   ├── leave.routes.js
│   │   ├── leave.service.js
│   │   └── leave.validator.js
│   ├── payroll/
│   │   ├── payroll.controller.js
│   │   ├── payroll.routes.js
│   │   ├── payroll.service.js
│   │   ├── salary.validator.js
│   │   └── payroll.validator.js
│   ├── transaction/
│   │   ├── transaction.controller.js
│   │   ├── transaction.routes.js
│   │   ├── transaction.service.js
│   │   └── transaction.validator.js
│   ├── vendor/
│   │   ├── vendor.controller.js
│   │   ├── vendor.routes.js
│   │   └── vendor.service.js
│   ├── expense/
│   │   ├── expense.controller.js
│   │   ├── expense.routes.js
│   │   ├── expense.service.js
│   │   └── expense.validator.js
│   ├── approval/
│   │   ├── approval.controller.js
│   │   ├── approval.routes.js
│   │   └── approval.service.js
│   ├── dashboard/
│   │   ├── dashboard.controller.js
│   │   ├── dashboard.routes.js
│   │   └── dashboard.service.js
│   ├── audit/
│   │   ├── audit.controller.js
│   │   ├── audit.routes.js
│   │   └── audit.service.js
│   ├── notification/
│   │   └── notification.service.js
│   └── report/
│       └── report.service.js
│
├── routes/
│   └── index.js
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
├── migrations/
│
├── seeds/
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
    └── integration/

```

---

# 🔄 Backend Request Flow

Every request follows a predictable path:

```
Next.js
   │
   ▼
Route
   │
   ▼
Authentication
   │
   ▼
RBAC
   │
   ▼
Validation
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Prisma Client
   │
   ▼
Neon PostgreSQL

```

### Responsibilities

**Routes**

> Define API endpoints.

**Middleware**

> Authentication, authorization, validation, security.

**Controllers**

> Handle HTTP requests and responses.

**Services**

> Contain business logic.

**Prisma Client**

> Provides type-safe database queries and communicates with Neon PostgreSQL.

**Neon PostgreSQL**

> Persists CoreOps-ERP data.

---

# 🧩 Core Modules

## 👥 Employee Management

- Employee CRUD
- Employee profiles
- Department assignment
- Designation
- Employment status
- Employee search
- Employee history

---

## 💰 Salary Management

- HR salary configuration
- Salary history
- Salary revisions
- Allowances
- Deductions
- Effective salary dates

---

## 💵 Payroll

- Monthly payroll
- Salary calculation
- Overtime
- Bonus
- Tax
- PF
- Deductions
- Payroll approval
- Salary payment status
- Payslip generation

---

## 💳 Transactions

- Income
- Expenses
- Transaction verification
- Transaction approval
- Revenue tracking
- Financial history

---

## 🏪 Vendor Management

- Vendor registration
- Vendor details
- Invoices
- Vendor payments
- Payment history

---

## 💸 Expense Management

- Employee expense claims
- Receipt uploads
- Approval/rejection
- Reimbursement
- Expense reports

---

## 📊 Dashboards

### Employee Dashboard

```
Attendance
Leave
Salary
Payslips
Expenses
Profile

```

### HR Dashboard

```
Employees
Attendance
Leave
Salary
Payroll
HR Reports

```

### Finance & Management Dashboard

```
Revenue
Transactions
Expenses
Payroll
Approvals
Vendor Payments
Financial Reports

```

### Admin Dashboard

```
Users
Roles
Departments
Create / Manage Departments
System Settings
Reports
Audit Logs

```

---

# 🔍 Audit & Security

CoreOps-ERP maintains an audit trail for important operations.

Examples:

```
Employee Created
Salary Updated
Leave Approved
Payroll Approved
Transaction Created
Transaction Approved
Expense Reimbursed
Vendor Payment Approved
User Role Changed

```

Audit records can contain:

```
User
Action
Entity
Entity ID
Old Value
New Value
IP Address
Timestamp

```

This is particularly important for financial and payroll operations.

---

# 🛠️ Technology Stack

| LayerTechnology   |                         |
| ----------------- | ----------------------- |
| Frontend          | Next.js                 |
| UI                | Tailwind CSS            |
| Backend           | Node.js + Express.js    |
| Database          | Neon PostgreSQL         |
| Authentication    | Firebase Authentication |
| Authorization     | Custom RBAC             |
| API               | REST                    |
| File Upload       | Multer                  |
| Validation        | Zod / Joi               |
| ORM / Query Layer | Prisma                  |
| Testing           | Jest / Supertest        |
| Reports           | PDF / Excel             |

---

# 🗄️ Database & Prisma Architecture

CoreOps-ERP uses **Prisma ORM with Neon PostgreSQL**.

All database models, relationships, constraints, enums, and indexes are defined in:

```text
prisma/
├── schema.prisma
├── seed.js
└── migrations/
```

The `schema.prisma` file contains the complete database schema for:

- Users
- Roles
- Departments
- Employees
- Salary history
- Attendance
- Leave requests
- Leave balances
- Payroll
- Transactions
- Vendors
- Vendor payments
- Expense claims
- Approvals
- Audit logs
- Notifications
- Documents

### Database Flow

```text
Express Service
      │
      ▼
Prisma Client
      │
      ▼
Neon PostgreSQL
```

### Prisma Client

The Prisma client is initialized in:

```text
config/
└── prisma.js
```

Example:

```js
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma;
```

### Environment Variables

```env
DATABASE_URL="your-neon-pooled-connection-string"
DIRECT_URL="your-neon-direct-connection-string"
```

Keep database connection strings on the backend and never expose them to the Next.js frontend.

### Prisma Commands

```bash
npx prisma format
npx prisma generate
npx prisma migrate dev --name init_coreops_erp
npx prisma migrate deploy
npx prisma studio
```

### Database Indexing

Indexes are defined in `schema.prisma` according to CoreOps-ERP query patterns, including:

- Employees by department and status
- Attendance by employee and date
- Pending leave requests
- Monthly payroll
- Financial transactions
- Pending approvals
- Notifications
- Audit history

Indexes should be added intentionally because they improve read performance while adding storage and write overhead.

---

# 🚀 Development Roadmap

## Phase 1 — Foundation

-  Project setup
-  Express configuration
-  Neon PostgreSQL setup
-  Prisma setup
-  Prisma schema
-  Database indexing
-  Firebase configuration
-  Environment configuration
-  Error handling
-  Logging

## Phase 2 — Database

-  Users
-  Roles
-  Departments (admin can create unlimited departments)
-  Employees
-  Salary history
-  Attendance
-  Leave
-  Payroll
-  Transactions
-  Vendors
-  Expenses
-  Approvals
-  Audit logs
-  Notifications
-  Documents
-  Prisma migrations
-  Database seed data
-  Database indexes
-  Prisma Client generation

## Phase 3 — Authentication & RBAC

-  Firebase authentication
-  Token verification
-  Role middleware
-  Permission checks
-  Ownership checks

## Phase 4 — Employee Module

-  Employee CRUD
-  Profiles
-  Departments
-  Designations
-  Employee status

## Phase 5 — HR

-  Attendance
-  Leave
-  Leave balances
-  Salary management
-  Salary history

## Phase 6 — Payroll

-  Salary calculation
-  Deductions
-  Bonuses
-  Overtime
-  Payroll generation
-  Payslips

## Phase 7 — Finance & Management

-  Transactions
-  Revenue
-  Expenses
-  Payroll approval
-  Expense approval
-  Vendor payments
-  Financial reports

## Phase 8 — Administration

-  User management
-  Role management
-  Department management
-  System settings
-  Audit logs

## Phase 9 — Frontend

-  Authentication
-  Employee dashboard
-  HR dashboard
-  Finance dashboard
-  Admin dashboard
-  Role-based navigation
-  Responsive UI

## Phase 10 — Testing & Deployment

-  Unit tests
-  Integration tests
-  API testing
-  Security testing
-  Production configuration
-  Backend deployment
-  Frontend deployment
-  Database deployment

---

# 📈 Future Improvements

Potential future modules include:

- 🤖 AI-powered financial insights
- 📦 Inventory Management
- 📋 Project Management
- 🏢 Asset Management
- 🤝 CRM
- 📅 Company Calendar
- 💬 Internal Chat
- 🔔 Real-time Notifications
- 📱 Mobile Application
- 🏭 Multi-branch Support
- 🌍 Multi-company Support

---

# 🔐 Security Principles

The application should follow these principles:

- Never trust client-side permissions
- Verify Firebase tokens on the backend
- Enforce RBAC on API endpoints
- Validate every request
- Never expose sensitive employee data unnecessarily
- Hash/protect sensitive information appropriately
- Maintain audit logs for financial operations
- Use environment variables for secrets
- Apply rate limiting
- Use HTTPS in production
- Restrict database access
- Keep Neon credentials in environment variables
- Never expose Prisma/database credentials to the frontend

---

# 📌 Important Business Rules

### Rule 1 — Everyone is an Employee

HR, Finance, Admin, and Super Admin users are still employees.

Their role simply grants additional permissions.

### Rule 2 — Admin Controls Departments

Admin can create and manage **any number of departments** required by the company.

Departments are not fixed in the system. Admin can:

- Create new departments
- Update department information
- Activate/deactivate departments
- Assign employees to departments
- Manage departments as the company grows

Examples include Engineering, HR, Finance, Marketing, Sales, Operations, IT, Legal, Support, or any custom department.

### Rule 3 — HR Controls Salary

HR can set and update the salary of employees from **any department**.

### Rule 4 — Finance & Management Approves Money

Finance & Management can review and approve:

- Payroll
- Expenses
- Transactions
- Vendor payments

But cannot change employee salary.

### Rule 5 — Employee Sees Their Own Information

Every employee can access their own:

- Profile
- Attendance
- Leave
- Salary
- Payslips
- Expense claims

### Rule 6 — Permissions Are Enforced on Backend

Frontend hiding a button is **not security**.

Every sensitive operation must be checked by the Express.js RBAC middleware.

---

# 📄 Project Documentation

Recommended documentation:

```
README.md
TODO.md
API.md
DATABASE.md
RBAC.md
ARCHITECTURE.md
DEPLOYMENT.md
CONTRIBUTING.md

```

---

# 🤝 Contribution

Contributions are welcome.

Before submitting changes:

1. Create a feature branch.
2. Follow the project architecture.
3. Add validation where required.
4. Add tests for important business logic.
5. Update documentation.
6. Create a pull request.

---

# 📜 License

This project is licensed under the **MIT License**.

---

## CoreOps-ERP

**One Platform. One Workforce. One Source of Truth.**

Built with ❤️ using **Next.js + Express.js + Prisma + Neon PostgreSQL**