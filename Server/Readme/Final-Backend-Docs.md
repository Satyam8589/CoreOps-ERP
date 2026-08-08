# 🚀 CoreOps-ERP

### Enterprise Employee, Finance & Business Management Platform

<div align="center">

**A centralized ERP-style platform for managing employees, HR operations, payroll, finance, transactions, approvals, and company operations.**

<br/>

![Next.js](https://img.shields.io/badge/Frontend-Next.js-black?logo=next.js)
![Express.js](https://img.shields.io/badge/Backend-Express.js-black?logo=express)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql)
![Firebase](https://img.shields.io/badge/Auth-Firebase-FFCA28?logo=firebase\&logoColor=black)
![REST API](https://img.shields.io/badge/API-REST-009688)
![RBAC](https://img.shields.io/badge/Security-RBAC-red)
![Status](https://img.shields.io/badge/Status-In%20Development-orange)

</div>

---

## 📌 Overview

**CoreOps-ERP** is a full-stack enterprise management platform designed to centralize employee management, HR operations, payroll, financial transactions, expense management, vendor payments, approvals, and reporting into a single system.

The system is designed around a simple principle:

> **Everyone working in the company is an Employee. Their department and role determine what they can access and what actions they can perform.**

This creates a clean separation between:

* **Employee** → Uses employee self-service features
* **HR** → Manages employees, attendance, leave, and salaries
* **Finance & Management** → Reviews and approves financial operations
* **Admin** → Manages the application and users
* **Super Admin** → Has complete system-level control

---

# 🎯 Project Goals

CoreOps-ERP aims to provide a centralized platform for:

* 👤 Employee Management
* 🏢 Department Management
* 🧑‍💼 HR Management
* 💰 Salary Management
* 💵 Payroll Processing
* 📅 Attendance Management
* 📝 Leave Management
* 💳 Transaction Management
* 💸 Expense Claims
* 🏪 Vendor Management
* ✅ Approval Workflows
* 📊 Business & Financial Dashboards
* 🔔 Notifications
* 📄 Reports & Documents
* 🔍 Audit Logging
* 🔐 Role-Based Access Control

---

# 🏗️ System Architecture

```text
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

Represents the person working in the company.

### Department

Represents where the employee works.

### Role

Defines what the employee can do inside the application.

```text
                         EMPLOYEE
                             │
              ┌──────────────┴──────────────┐
              │                             │
          Department                       Role
              │                             │
       ┌──────┼──────┐             ┌────────┼────────┐
       │      │      │             │        │        │
   Engineering HR   Finance      Employee   HR   Finance &
   Marketing   Sales Operations             Management
                                         │
                                      Admin
                                         │
                                   Super Admin
```

This means an HR Manager is still an employee:

```text
Name: Priya Sharma
Department: Human Resources
Designation: HR Manager
Role: HR
```

A Finance Manager is also an employee:

```text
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

* My Profile
* My Attendance
* My Leave
* My Salary
* My Payslips
* My Expense Claims
* Notifications

### Restrictions

* Cannot manage other employees
* Cannot change salary
* Cannot approve financial transactions
* Cannot access company-wide financial information

---

## 🧑‍💼 HR

HR receives all normal employee functionality plus HR management capabilities.

### Responsibilities

* Create employees
* Update employee information
* Manage departments
* Manage attendance
* Manage leave
* Set employee salaries
* Maintain salary history
* View payroll information
* Generate HR reports

### Important Rule

> **HR is responsible for setting and maintaining employee salary information.**

HR can set the salary of an employee from **any department**.

Example:

```text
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

* View company revenue
* View expenses
* View transactions
* Review payroll
* Approve payroll
* Approve expense claims
* Approve vendor payments
* Verify financial transactions
* Generate financial reports

### Important Rule

> **Finance & Management can approve money but cannot change employee salary.**

The responsibility is separated:

```text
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

* User management
* Role management
* Department management
* System configuration
* Access management
* Reports
* Audit logs
* Application administration

Admin is also an employee and retains the normal employee dashboard.

---

## 👑 Super Admin

Super Admin has the highest level of system access.

### Responsibilities

* Everything Admin can do
* Manage Admin accounts
* Manage roles
* Manage permissions
* System-level configuration
* Complete audit access
* Security configuration

---

# 📊 Permission Matrix

| Feature               | Employee |     HR     | Finance & Management |  Admin  | Super Admin |
| --------------------- | :------: | :--------: | :------------------: | :-----: | :---------: |
| Own Profile           |     ✅    |      ✅     |           ✅          |    ✅    |      ✅      |
| Own Attendance        |     ✅    |      ✅     |           ✅          |    ✅    |      ✅      |
| Own Leave             |     ✅    |      ✅     |           ✅          |    ✅    |      ✅      |
| Own Salary            |    👁️   |     👁️    |          👁️         |   👁️   |     👁️     |
| Own Payslip           |     ✅    |      ✅     |           ✅          |    ✅    |      ✅      |
| Own Expenses          |     ✅    |      ✅     |           ✅          |    ✅    |      ✅      |
| View Employees        |     ❌    |      ✅     |          👁️         |    ✅    |      ✅      |
| Create Employee       |     ❌    |      ✅     |           ❌          |    ✅    |      ✅      |
| Edit Employee         |     ❌    |      ✅     |           ❌          |    ✅    |      ✅      |
| Set Employee Salary   |     ❌    |    **✅**   |           ❌          | Limited |    **✅**    |
| Salary History        |    Own   |     All    |          All         |   All   |     All     |
| Attendance Management |    Own   |   **All**  |           ❌          |   All   |     All     |
| Leave Management      |    Own   |   **All**  |           ❌          |   All   |     All     |
| Transactions          |     ❌    |      ❌     |         **✅**        |    ✅    |      ✅      |
| Payroll Calculation   |     ❌    | **Manage** |        Review        |  Manage |     Full    |
| Payroll Approval      |     ❌    |      ❌     |         **✅**        |    ✅    |      ✅      |
| Expense Approval      |     ❌    |      ❌     |         **✅**        |    ✅    |      ✅      |
| Vendor Payments       |     ❌    |      ❌     |         **✅**        |    ✅    |      ✅      |
| Financial Reports     |     ❌    |      ❌     |         **✅**        |    ✅    |      ✅      |
| User Management       |     ❌    |      ❌     |           ❌          |  **✅**  |    **✅**    |
| Role Management       |     ❌    |      ❌     |           ❌          | Limited |   **Full**  |
| Audit Logs            |     ❌    |   Limited  |        Limited       |    ✅    |   **Full**  |

---

# 💵 Salary & Payroll Workflow

Salary management is intentionally separated from financial approval.

## Step 1 — HR Sets Salary

```text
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

```text
Basic Salary       ₹50,000
HRA                ₹10,000
Other Allowance     ₹5,000
──────────────────────────
Gross Salary       ₹65,000
```

---

## Step 2 — System Calculates Payroll

At the end of the payroll period:

```text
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

```text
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

```text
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

```text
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

```text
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

```text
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

```text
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

```text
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

```text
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

```text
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

```text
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

```text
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
│   ├── role.model.js
│   ├── department.model.js
│   ├── employee.model.js
│   ├── salaryHistory.model.js
│   ├── attendance.model.js
│   ├── leaveRequest.model.js
│   ├── leaveBalance.model.js
│   ├── payroll.model.js
│   ├── transaction.model.js
│   ├── vendor.model.js
│   ├── vendorPayment.model.js
│   ├── expenseClaim.model.js
│   ├── approval.model.js
│   ├── auditLog.model.js
│   ├── notification.model.js
│   └── document.model.js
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
│   ├── salary.validator.js
│   ├── leave.validator.js
│   ├── payroll.validator.js
│   ├── transaction.validator.js
│   └── expense.validator.js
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

```text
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
Model
   │
   ▼
PostgreSQL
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

**Models**

> Communicate with the database.

**Database**

> Persist application data.

---

# 🧩 Core Modules

## 👥 Employee Management

* Employee CRUD
* Employee profiles
* Department assignment
* Designation
* Employment status
* Employee search
* Employee history

---

## 💰 Salary Management

* HR salary configuration
* Salary history
* Salary revisions
* Allowances
* Deductions
* Effective salary dates

---

## 💵 Payroll

* Monthly payroll
* Salary calculation
* Overtime
* Bonus
* Tax
* PF
* Deductions
* Payroll approval
* Salary payment status
* Payslip generation

---

## 💳 Transactions

* Income
* Expenses
* Transaction verification
* Transaction approval
* Revenue tracking
* Financial history

---

## 🏪 Vendor Management

* Vendor registration
* Vendor details
* Invoices
* Vendor payments
* Payment history

---

## 💸 Expense Management

* Employee expense claims
* Receipt uploads
* Approval/rejection
* Reimbursement
* Expense reports

---

## 📊 Dashboards

### Employee Dashboard

```text
Attendance
Leave
Salary
Payslips
Expenses
Profile
```

### HR Dashboard

```text
Employees
Attendance
Leave
Salary
Payroll
HR Reports
```

### Finance & Management Dashboard

```text
Revenue
Transactions
Expenses
Payroll
Approvals
Vendor Payments
Financial Reports
```

### Admin Dashboard

```text
Users
Roles
Departments
System Settings
Reports
Audit Logs
```

---

# 🔍 Audit & Security

CoreOps-ERP maintains an audit trail for important operations.

Examples:

```text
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

```text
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

| Layer             | Technology              |
| ----------------- | ----------------------- |
| Frontend          | Next.js                 |
| UI                | Tailwind CSS            |
| Backend           | Node.js + Express.js    |
| Database          | PostgreSQL              |
| Authentication    | Firebase Authentication |
| Authorization     | Custom RBAC             |
| API               | REST                    |
| File Upload       | Multer                  |
| Validation        | Zod / Joi               |
| ORM / Query Layer | Prisma / Knex           |
| Testing           | Jest / Supertest        |
| Reports           | PDF / Excel             |

---

# 🚀 Development Roadmap

## Phase 1 — Foundation

* [ ] Project setup
* [ ] Express configuration
* [ ] PostgreSQL setup
* [ ] Firebase configuration
* [ ] Environment configuration
* [ ] Error handling
* [ ] Logging

## Phase 2 — Database

* [ ] Users
* [ ] Roles
* [ ] Departments
* [ ] Employees
* [ ] Salary history
* [ ] Attendance
* [ ] Leave
* [ ] Payroll
* [ ] Transactions
* [ ] Vendors
* [ ] Expenses
* [ ] Approvals
* [ ] Audit logs
* [ ] Notifications
* [ ] Documents

## Phase 3 — Authentication & RBAC

* [ ] Firebase authentication
* [ ] Token verification
* [ ] Role middleware
* [ ] Permission checks
* [ ] Ownership checks

## Phase 4 — Employee Module

* [ ] Employee CRUD
* [ ] Profiles
* [ ] Departments
* [ ] Designations
* [ ] Employee status

## Phase 5 — HR

* [ ] Attendance
* [ ] Leave
* [ ] Leave balances
* [ ] Salary management
* [ ] Salary history

## Phase 6 — Payroll

* [ ] Salary calculation
* [ ] Deductions
* [ ] Bonuses
* [ ] Overtime
* [ ] Payroll generation
* [ ] Payslips

## Phase 7 — Finance & Management

* [ ] Transactions
* [ ] Revenue
* [ ] Expenses
* [ ] Payroll approval
* [ ] Expense approval
* [ ] Vendor payments
* [ ] Financial reports

## Phase 8 — Administration

* [ ] User management
* [ ] Role management
* [ ] Department management
* [ ] System settings
* [ ] Audit logs

## Phase 9 — Frontend

* [ ] Authentication
* [ ] Employee dashboard
* [ ] HR dashboard
* [ ] Finance dashboard
* [ ] Admin dashboard
* [ ] Role-based navigation
* [ ] Responsive UI

## Phase 10 — Testing & Deployment

* [ ] Unit tests
* [ ] Integration tests
* [ ] API testing
* [ ] Security testing
* [ ] Production configuration
* [ ] Backend deployment
* [ ] Frontend deployment
* [ ] Database deployment

---

# 📈 Future Improvements

Potential future modules include:

* 🤖 AI-powered financial insights
* 📦 Inventory Management
* 📋 Project Management
* 🏢 Asset Management
* 🤝 CRM
* 📅 Company Calendar
* 💬 Internal Chat
* 🔔 Real-time Notifications
* 📱 Mobile Application
* 🏭 Multi-branch Support
* 🌍 Multi-company Support

---

# 🔐 Security Principles

The application should follow these principles:

* Never trust client-side permissions
* Verify Firebase tokens on the backend
* Enforce RBAC on API endpoints
* Validate every request
* Never expose sensitive employee data unnecessarily
* Hash/protect sensitive information appropriately
* Maintain audit logs for financial operations
* Use environment variables for secrets
* Apply rate limiting
* Use HTTPS in production
* Restrict database access

---

# 📌 Important Business Rules

### Rule 1 — Everyone is an Employee

HR, Finance, Admin, and Super Admin users are still employees.

Their role simply grants additional permissions.

### Rule 2 — HR Controls Salary

HR can set and update the salary of employees from **any department**.

### Rule 3 — Finance & Management Approves Money

Finance & Management can review and approve:

* Payroll
* Expenses
* Transactions
* Vendor payments

But cannot change employee salary.

### Rule 4 — Employee Sees Their Own Information

Every employee can access their own:

* Profile
* Attendance
* Leave
* Salary
* Payslips
* Expense claims

### Rule 5 — Permissions Are Enforced on Backend

Frontend hiding a button is **not security**.

Every sensitive operation must be checked by the Express.js RBAC middleware.

---

# 📄 Project Documentation

Recommended documentation:

```text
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

<div align="center">

## CoreOps-ERP

**One Platform. One Workforce. One Source of Truth.**

Built with ❤️ using **Next.js + Express.js + PostgreSQL**

</div>
