# 🚀 Business Finance Management Software - Backend

<div align="center">

![Express.js](https://img.shields.io/badge/Backend-Express.js-000000?logo=express&logoColor=white)
![Node.js](https://img.shields.io/badge/Runtime-Node.js-339933?logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Firebase](https://img.shields.io/badge/Auth-Firebase-FFCA28?logo=firebase&logoColor=black)
![REST API](https://img.shields.io/badge/API-REST-blue)
![License](https://img.shields.io/badge/License-MIT-green)

**Enterprise-grade Express.js Backend for Business Finance Management Software**

</div>

---

# 📖 Overview

Business Finance Management Software is an **Enterprise Resource Planning (ERP)** backend built using **Express.js** and **PostgreSQL**.

The backend provides secure REST APIs for managing:

- 👥 Employee Management
- 🏢 Human Resources (HR)
- 💰 Finance
- 💳 Transactions
- 📅 Attendance
- 📝 Leave Management
- 💵 Payroll
- 📦 Vendor Management
- 💸 Expense Claims
- ✅ Approval Workflow
- 📊 Dashboards
- 📄 Reports
- 🔍 Audit Logs

The application follows a **Layered Architecture** to keep the project scalable, maintainable, and production-ready.

---

# ✨ Features

## Authentication & Authorization

- Firebase Authentication
- Role-Based Access Control (RBAC)
- Secure REST APIs
- Protected Routes
- User Role Management

---

## Employee Management

- Create Employee
- Update Employee
- Delete Employee
- Employee Profile
- Department Assignment
- Employee Search
- Employee Status

---

## Attendance Management

- Check-In
- Check-Out
- Working Hours Calculation
- Overtime Calculation
- Attendance History
- Monthly Summary

---

## Leave Management

- Apply Leave
- Leave History
- Leave Balance
- Approve Leave
- Reject Leave
- Cancel Leave

---

## Payroll Management

- Salary Calculation
- Bonus Calculation
- Tax Calculation
- PF Calculation
- Payroll Batch Processing
- Salary Approval
- Salary Disbursement
- Payslip Generation

---

## Transaction Management

- Record Income
- Record Expenses
- Verify Transactions
- Approve Transactions
- Revenue Reports
- Monthly Revenue
- Yearly Revenue

---

## Vendor Management

- Vendor CRUD
- Vendor Payments
- Payment History

---

## Expense Claims

- Submit Claims
- Approve Claims
- Reject Claims
- Reimburse Claims
- Expense Summary

---

## Approval Workflow

- Unified Pending Queue
- Approval History
- Multi-Level Approval
- Approval Tracking

---

## Dashboard

### Admin Dashboard

- Total Employees
- Monthly Payroll
- Company Revenue
- Pending Approvals
- Total Transactions
- Expense Reports

### HR Dashboard

- Attendance
- Leave Requests
- Employee Details
- Payroll Status

### Finance Dashboard

- Incoming Payments
- Expenses
- Salary Processing
- Vendor Payments

### Employee Dashboard

- Attendance
- Salary History
- Payslips
- Leave Requests
- Expense Claims

---

## Reports

Generate

- Employee Report
- Payroll Report
- Revenue Report
- Expense Report
- Attendance Report

Export Formats

- PDF
- Excel

---

## Audit Logs

Track every important action

- Login
- Logout
- Create
- Update
- Delete
- Approvals
- Salary Processing
- Transactions

---

# 🏗 Architecture

```
                    Client (Next.js)

                           │

                           ▼

                    Express Routes

                           │

                           ▼

                     Authentication

                           │

                           ▼

                    RBAC Middleware

                           │

                           ▼

                      Validation

                           │

                           ▼

                      Controllers

                           │

                           ▼

                        Services

                           │

                           ▼

                         Models

                           │

                           ▼

                      PostgreSQL
```

---

# 📂 Folder Structure

```
server/
│
├── app.js
├── server.js
├── config/
├── routes/
├── controllers/
├── services/
├── models/
├── middleware/
├── validators/
├── migrations/
├── seeds/
├── utils/
└── tests/
```

---

# 📁 Folder Explanation

## app.js

Creates the Express application.

Responsibilities

- Register Middleware
- Register Routes
- Configure CORS
- Configure Helmet
- Configure Error Handler

---

## server.js

Application entry point.

Responsibilities

- Connect Database
- Start Server
- Listen on PORT

---

# 📁 config

Contains project configurations.

### firebaseAdmin.js

- Initialize Firebase
- Verify Tokens
- Manage User Roles

### db.js

- PostgreSQL Connection
- Database Pool

### constants.js

Stores

- Roles
- Status
- Departments
- Leave Types
- Expense Types

---

# 📁 routes

Contains API Endpoints.

Each route

- Receives Request
- Calls Middleware
- Calls Controller

Example

```
GET /employees
POST /employees
PATCH /employees/:id
DELETE /employees/:id
```

Available Modules

- Auth
- Employee
- Attendance
- Leave
- Payroll
- Transactions
- Vendors
- Expense Claims
- Approvals
- Dashboard
- Audit Logs

---

# 📁 controllers

Controllers

Receive HTTP Requests

Responsibilities

- Read Request
- Call Service
- Return Response

Example

```
Request

↓

Controller

↓

Service

↓

Response
```

---

# 📁 services

Contains all business logic.

Examples

Employee Service

- Create Employee
- Update Employee
- Department Assignment

Payroll Service

- Calculate Salary
- Bonus
- Tax
- Generate Payslip

Attendance Service

- Working Hours
- Overtime
- Monthly Attendance

Transaction Service

- Verify Payment
- Revenue Calculation
- Expense Management

Notification Service

- Email
- SMS
- Push Notification

Report Service

- Generate PDF
- Generate Excel

Audit Service

- Log Every Action

---

# 📁 models

Responsible for Database Operations.

Each model provides

- Find
- Create
- Update
- Delete
- Search

Database Tables

- users
- employees
- attendance
- leave_requests
- payroll
- transactions
- vendors
- vendor_payments
- expense_claims
- approvals
- audit_logs

---

# 📁 middleware

Handles request processing.

Includes

## Firebase Authentication

- Verify Token

## RBAC

- Role Verification

## Validation

- Request Validation

## Rate Limiting

- API Protection

## Upload

- Receipt Upload
- Document Upload

## Error Handler

- Global Error Handling

---

# 📁 validators

Validates

- Employee
- Leave
- Payroll
- Transactions
- Expense Claims

---

# 📁 migrations

Responsible for

- Creating Tables
- Updating Schema
- Foreign Keys
- Indexes

---

# 📁 seeds

Adds sample data.

Examples

- Users
- Employees
- Transactions

---

# 📁 utils

Shared helper functions.

Includes

- Logger
- Async Handler
- API Response
- API Error
- Date Helpers

---

# 📁 tests

Contains

## Unit Tests

- Payroll
- Attendance
- Expense
- Leave

## Integration Tests

- Employee APIs
- Authentication
- RBAC
- Payroll APIs

---

# 🔐 User Roles

## Super Admin

✔ Full System Access

---

## Admin

✔ User Management

✔ Dashboard

✔ Audit Logs

✔ Approvals

✔ Reports

---

## HR

✔ Employees

✔ Attendance

✔ Leave

✔ Payroll View

---

## Finance

✔ Payroll

✔ Transactions

✔ Expenses

✔ Vendors

✔ Reports

---

## Employee

✔ Attendance

✔ Leave

✔ Payslips

✔ Expense Claims

✔ Profile

---

# 🔄 Request Flow

```
Client

↓

Routes

↓

Authentication

↓

RBAC

↓

Validation

↓

Controller

↓

Service

↓

Model

↓

Database

↓

Response
```

---

# 🛠 Tech Stack

| Technology | Usage |
|------------|------|
| Node.js | Runtime |
| Express.js | Backend Framework |
| PostgreSQL | Database |
| Firebase Admin SDK | Authentication |
| Prisma / Knex | ORM |
| Multer | File Upload |
| Zod / Joi | Validation |
| PDFKit | PDF Generation |

---

# 🚀 Getting Started

```bash
git clone <repository-url>

cd server

npm install

cp .env.example .env

npm run migrate

npm run seed

npm run dev
```

---

# 📌 Project Highlights

- Enterprise-Level Architecture
- RESTful APIs
- Firebase Authentication
- RBAC
- PostgreSQL
- Layered Architecture
- Audit Logging
- PDF Reports
- Payroll Processing
- Vendor Management
- Transaction Verification
- Expense Claims
- Multi-Level Approvals
- Production Ready Structure

---

# 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

### ⭐ If you like this project, don't forget to star the repository.

Made with ❤️ using **Express.js** and **PostgreSQL**

</div>