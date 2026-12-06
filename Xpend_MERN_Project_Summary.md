# SpendWise -- MERN Stack Project Summary

## 1. Project Overview

**SpendWise** is a personal finance management application built with
the MERN stack. It allows users to track income and expenses, manage
transactions, plan budgets, view spending insights, and export financial
records.

### Main goals

-   Track income and expenses.
-   View current financial balance.
-   Organize transactions by category.
-   Search, filter, sort, and review transaction history.
-   Set monthly and category-specific budgets.
-   Visualize spending through charts and reports.
-   Manage profile and application preferences.
-   Export transaction data.

The supplied UI reference contains these main screens:

1.  Home Dashboard
2.  Wallet Details
3.  Spend Analysis
4.  Login / Sign Up
5.  Add / Edit Transaction
6.  Transaction History
7.  Budget Planning
8.  Reports & Analytics
9.  Profile / Settings
10. Export

------------------------------------------------------------------------

## 2. Technology Stack

### Core MERN stack

  -----------------------------------------------------------------------
  Layer                   Technology              Responsibility
  ----------------------- ----------------------- -----------------------
  Frontend                React.js + Vite         User interface and
                                                  client-side application

  Backend                 Node.js                 JavaScript runtime for
                                                  the server

  API framework           Express.js              REST API routes,
                                                  middleware, and request
                                                  handling

  Database                MongoDB Atlas           Persistent application
                                                  data

  ODM                     Mongoose                MongoDB schemas,
                                                  models, and queries
  -----------------------------------------------------------------------

### Frontend libraries

  Package        Purpose
  -------------- -----------------------------------
  React Router   Client-side routing
  Axios          HTTP requests to the backend
  Tailwind CSS   Styling and responsive layouts
  Recharts       Dynamic charts and visualizations
  Lucide React   Icons

### Backend packages

  Package             Purpose
  ------------------- --------------------------------------
  bcrypt              Password hashing
  jsonwebtoken        JWT authentication
  express-validator   Request validation
  dotenv              Environment variables
  cors                Cross-origin request configuration
  cookie-parser       Reading cookies
  multer              File uploads, such as profile images
  dayjs               Date handling
  nodemon             Development server restart

------------------------------------------------------------------------

## 3. Main Application Modules

### 3.1 Home Dashboard

The dashboard gives the user an overview of their finances.

**UI elements and features:**

-   Total balance
-   Total income and expenses
-   Quick actions
-   Expense category cards
-   Recent transactions
-   Bottom navigation on mobile

**Backend responsibilities:**

-   Calculate total income.
-   Calculate total expenses.
-   Calculate current balance.
-   Retrieve recent transactions.
-   Return category summaries.

Example:

  Metric                Example amount
  ------------------- ----------------
  Total income                 ₹50,000
  Total expenses               ₹15,000
  Remaining balance            ₹35,000

The figures should be calculated from the user's transaction data, not
hardcoded in the frontend.

### 3.2 Wallet Details

Displays information about a user's wallet.

**Features:**

-   Current wallet balance
-   Spending chart
-   Wallet-specific transaction history
-   Transaction search
-   Add-money and transfer actions (optional future functionality)

For the initial version, implement one default virtual wallet per user.
Multiple wallets, such as cash, bank, and savings, can be added later.

A virtual wallet does not connect to a real bank. Its balance can be
calculated from an initial balance and recorded income and expenses.

### 3.3 Spend Analysis

Shows where the user's money is being spent.

**Features:**

-   Total expenses
-   Spending grouped by category
-   Category percentages
-   Date filters
-   Period comparisons

Example:

  Category             Spending
  ------------------ ----------
  Groceries              ₹5,000
  Transport              ₹2,000
  Entertainment          ₹3,000
  Rent & Utilities      ₹10,000

Category percentage:

`(category spending / total expenses) × 100`

For example, ₹5,000 of groceries out of ₹20,000 total expenses is 25%.

### 3.4 Authentication

Allows users to register and securely log in.

**Features:**

-   User registration
-   Login
-   Password hashing
-   JWT-based authentication
-   Protected routes
-   Logout
-   Forgot-password flow (later enhancement)

**Registration workflow:**

1.  User submits name, email, and password.
2.  React sends the data to Express.
3.  Express validates the request.
4.  The password is hashed using bcrypt.
5.  User data is stored in MongoDB.
6.  The backend returns the appropriate authentication response.

**Login workflow:**

1.  User submits email and password.
2.  Backend finds the user.
3.  bcrypt verifies the password.
4.  Backend creates an authentication token.
5.  The authenticated user can access protected APIs.

For a browser application, an HttpOnly, Secure, appropriately
SameSite-configured cookie is a suitable JWT storage approach. Add CSRF
protection where required.

### 3.5 Add / Edit Transaction

This is one of the application's core modules.

A transaction represents money entering or leaving the user's finances.

**Transaction types:**

-   Income -- money received.
-   Expense -- money spent.

**Suggested transaction fields:**

  Field            Example
  ---------------- ------------------
  Type             Expense
  Amount           ₹500
  Category         Groceries
  Date             24 November 2026
  Payment method   Card
  Note             Weekly groceries

**Create transaction workflow:**

1.  User fills in the transaction form.
2.  React sends the data to Express.
3.  Backend validates the request.
4.  Backend identifies the authenticated user.
5.  Mongoose creates a transaction document.
6.  MongoDB stores the transaction.
7.  Backend returns the saved record.
8.  React refreshes the relevant dashboard and transaction data.

Users should also be able to edit and delete their own transactions.

### 3.6 Transaction History

Displays all transactions belonging to the logged-in user.

**Features:**

-   Search transactions
-   Filter by category
-   Filter by income or expense
-   Filter by date range
-   Sort newest to oldest or oldest to newest
-   Edit transaction
-   Delete transaction
-   Pagination

Search and filter queries must always be scoped to the authenticated
user.

### 3.7 Budget Planning

Allows users to set spending limits.

Example:

  Category          Budget    Spent
  --------------- -------- --------
  Groceries         ₹5,000   ₹3,000
  Transport         ₹2,000   ₹1,500
  Entertainment     ₹3,000   ₹3,500

For each budget:

-   Remaining amount = budget − spending.
-   Usage percentage = spending / budget × 100.
-   Spending above the budget should show an over-budget warning.

**Features:**

-   Create monthly budgets
-   Set category-specific limits
-   Track spending progress
-   Display warnings
-   Update budgets
-   Delete budgets

Budget calculations must use the correct user, category, month, and
year.

### 3.8 Reports & Analytics

Provides financial insights through charts and summaries.

**Features:**

-   Income versus expense chart
-   Monthly spending chart
-   Category breakdown
-   Weekly reports
-   Monthly reports
-   Yearly reports
-   CSV report export

**Suggested chart library:** Recharts.

The backend should aggregate the full matching dataset. Do not calculate
reports only from the transactions currently visible on a paginated
screen.

### 3.9 Profile & Settings

Allows users to manage account details and preferences.

**Features:**

-   Update profile
-   Change profile image
-   Set default currency
-   Dark / light appearance
-   Budget alert preferences
-   Change password
-   View transaction history
-   Logout

Store user-specific preferences in MongoDB.

### 3.10 Export

Allows users to download their financial records.

**Initial features:**

-   Export transactions as CSV
-   Export monthly transaction records
-   Export income and expense summaries

CSV generation can be handled by the backend. PDF reports can be added
later.

------------------------------------------------------------------------

## 4. MongoDB Database Design

Start with these five collections:

1.  Users
2.  Transactions
3.  Categories
4.  Budgets
5.  Wallets

### 4.1 Users collection

Stores registered user information.

Example document:

``` json
{
  "_id": "user123",
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "password": "hashed_password",
  "currency": "INR",
  "theme": "light",
  "createdAt": "2026-11-24"
}
```

The password must be hashed. Never store a plain-text password.

### 4.2 Transactions collection

Stores income and expense records.

Example expense document:

``` json
{
  "_id": "transaction123",
  "user": "user123",
  "type": "expense",
  "amount": 500,
  "category": "Groceries",
  "paymentMethod": "card",
  "date": "2026-11-24",
  "note": "Weekly groceries"
}
```

Example income document:

``` json
{
  "user": "user123",
  "type": "income",
  "amount": 30000,
  "category": "Salary",
  "paymentMethod": "bank",
  "date": "2026-11-24",
  "note": "Monthly salary"
}
```

**Relationship:** One user can have many transactions. Each transaction
references the user who created it.

### 4.3 Categories collection

Stores transaction categories.

Example:

``` json
{
  "name": "Groceries",
  "type": "expense",
  "color": "#A36BFF",
  "icon": "shopping-basket"
}
```

Suggested categories:

-   Groceries
-   Transport
-   Entertainment
-   Rent & Utilities
-   Shopping
-   Salary
-   Freelance
-   Investments

For the first version, predefined categories can be stored in
application configuration or seeded into the database. Custom
user-created categories can be added later.

### 4.4 Budgets collection

Stores a user's budget limits.

Example:

``` json
{
  "user": "user123",
  "category": "Groceries",
  "amount": 5000,
  "month": 11,
  "year": 2026
}
```

### 4.5 Wallets collection

Stores virtual wallet information.

Example:

``` json
{
  "user": "user123",
  "name": "Main Wallet",
  "currency": "INR",
  "initialBalance": 10000
}
```

For the first version, use one wallet per user. The wallet balance can
be calculated from its initial balance and relevant transactions.

**Data relationship overview:**

-   User → many Transactions
-   User → many Budgets
-   User → one or many Wallets
-   Categories → used to classify Transactions and Budgets

Categories may be global predefined records or user-owned records,
depending on the implementation.

------------------------------------------------------------------------

## 5. REST API Architecture

The frontend communicates with the backend through HTTP requests.

**Request flow:**

1.  User performs an action in React.
2.  React sends an HTTP request using Axios.
3.  Express receives the request.
4.  Middleware checks authentication and validates the request.
5.  Controller executes business logic.
6.  Mongoose reads or writes MongoDB data.
7.  Express sends a response.
8.  React updates the UI.

### 5.1 Authentication APIs

  Method   Endpoint                      Purpose
  -------- ----------------------------- --------------------------------
  POST     `/api/auth/register`          Register user
  POST     `/api/auth/login`             Login
  POST     `/api/auth/logout`            Logout
  GET      `/api/auth/me`                Get logged-in user
  POST     `/api/auth/forgot-password`   Request password reset (later)

### 5.2 Transaction APIs

  Method   Endpoint                  Purpose
  -------- ------------------------- ---------------------
  POST     `/api/transactions`       Create transaction
  GET      `/api/transactions`       Get transactions
  GET      `/api/transactions/:id`   Get one transaction
  PUT      `/api/transactions/:id`   Update transaction
  DELETE   `/api/transactions/:id`   Delete transaction

### 5.3 Dashboard APIs

  Method   Endpoint                            Purpose
  -------- ----------------------------------- -------------------------------
  GET      `/api/dashboard/summary`            Income, expenses, and balance
  GET      `/api/dashboard/recent`             Recent transactions
  GET      `/api/dashboard/category-summary`   Category spending

### 5.4 Budget APIs

  Method   Endpoint                  Purpose
  -------- ------------------------- ------------------------
  POST     `/api/budgets`            Create budget
  GET      `/api/budgets`            Get budgets
  PUT      `/api/budgets/:id`        Update budget
  DELETE   `/api/budgets/:id`        Delete budget
  GET      `/api/budgets/overview`   Spending versus budget

### 5.5 Analytics APIs

  Method   Endpoint                          Purpose
  -------- --------------------------------- -----------------------
  GET      `/api/analytics/monthly`          Monthly report
  GET      `/api/analytics/category`         Category breakdown
  GET      `/api/analytics/income-expense`   Income versus expense

### 5.6 Wallet APIs

  Method   Endpoint             Purpose
  -------- -------------------- ----------------
  POST     `/api/wallets`       Create wallet
  GET      `/api/wallets`       Get wallets
  GET      `/api/wallets/:id`   Wallet details

### 5.7 Profile and export APIs

Suggested additional endpoints:

  Method   Endpoint                     Purpose
  -------- ---------------------------- -------------------------
  PUT      `/api/users/profile`         Update profile
  PUT      `/api/users/preferences`     Update preferences
  GET      `/api/transactions/export`   Export transaction data

------------------------------------------------------------------------

## 6. Recommended Folder Structure

Keep the frontend and backend separate.

``` text
spendwise/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Sidebar.jsx
│       │   ├── BottomNav.jsx
│       │   ├── TransactionCard.jsx
│       │   ├── StatCard.jsx
│       │   └── ProtectedRoute.jsx
│       │
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Wallet.jsx
│       │   ├── Analytics.jsx
│       │   ├── Transactions.jsx
│       │   ├── AddTransaction.jsx
│       │   ├── Budgets.jsx
│       │   ├── Reports.jsx
│       │   ├── Profile.jsx
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       │
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── services/
│       │   └── api.js
│       ├── hooks/
│       ├── layouts/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   ├── Budget.js
│   │   ├── Wallet.js
│   │   └── Category.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   ├── dashboardController.js
│   │   ├── budgetController.js
│   │   ├── walletController.js
│   │   └── analyticsController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── transactionRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── budgetRoutes.js
│   │   └── analyticsRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── utils/
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

### Folder responsibilities

  Folder           Responsibility
  ---------------- ------------------------------------------------
  `models/`        MongoDB schemas and models
  `controllers/`   Application and business logic
  `routes/`        API endpoint definitions
  `middleware/`    Authentication, validation, and error handling
  `config/`        Database connection and configuration
  `components/`    Reusable React UI
  `pages/`         Application screens
  `context/`       Shared application state
  `services/`      Frontend API communication
  `utils/`         Helper functions

------------------------------------------------------------------------

## 7. Step-by-Step Development Roadmap

Build the project in phases. Complete and test each phase before moving
to the next.

### Phase 1 -- Project Setup

Tasks:

1.  Create the `spendwise` project directory.
2.  Initialize React using Vite.
3.  Initialize the Express server.
4.  Create a MongoDB Atlas database.
5.  Connect MongoDB using Mongoose.
6.  Install dependencies.
7.  Configure environment variables.
8.  Test the first Express API.

**Success condition:** React communicates with Express, and Express
successfully connects to MongoDB.

### Phase 2 -- Authentication

Tasks:

1.  Create the User schema.
2.  Implement registration API.
3.  Hash passwords with bcrypt.
4.  Implement login API.
5.  Verify passwords.
6.  Generate JWT.
7.  Create authentication middleware.
8.  Protect private routes.
9.  Implement logout.
10. Build login and registration screens.

**Learning objective:** Understand authentication middleware, JWT,
password hashing, and how the backend identifies the current user.

### Phase 3 -- Transaction CRUD

Tasks:

1.  Create the Transaction schema.
2.  Implement create transaction API.
3.  Implement get transactions API.
4.  Implement get single transaction API.
5.  Implement update transaction API.
6.  Implement delete transaction API.
7.  Add request validation.
8.  Test APIs using Postman.
9.  Build the Add/Edit Transaction UI.
10. Connect React to the transaction APIs.

**Learning objective:** Understand CRUD, HTTP methods, Mongoose models,
API requests, and user-specific data.

### Phase 4 -- Dashboard

Tasks:

1.  Calculate total income.
2.  Calculate total expenses.
3.  Calculate current balance.
4.  Retrieve recent transactions.
5.  Calculate category summaries.
6.  Create dashboard API endpoints.
7.  Build dashboard cards.
8.  Connect the UI to live API data.

Example:

-   Income: ₹40,000
-   Expenses: ₹8,000
-   Balance: ₹32,000

Balance formula:

`Balance = Total Income - Total Expenses`

### Phase 5 -- Transaction History

Tasks:

1.  Retrieve transactions.
2.  Search by note or category.
3.  Filter by transaction type.
4.  Filter by category.
5.  Filter by date range.
6.  Sort by date.
7.  Implement pagination.
8.  Add edit and delete actions.

### Phase 6 -- Wallet Management

Tasks:

1.  Create Wallet schema.
2.  Create wallet API.
3.  Retrieve wallet details.
4.  Calculate wallet balance.
5.  Display wallet transactions.
6.  Add wallet-specific filters.

Start with one virtual wallet per user. Actual bank integrations are
outside the initial scope.

### Phase 7 -- Budget Planning

Tasks:

1.  Create Budget schema.
2.  Implement create budget API.
3.  Implement update and delete APIs.
4.  Calculate category spending.
5.  Calculate remaining budget.
6.  Calculate usage percentage.
7.  Add spending progress bars.
8.  Implement budget warnings.

Example:

``` javascript
const spent = 3000;
const budget = 5000;

const percentage = (spent / budget) * 100;
const remaining = budget - spent;
```

Result:

-   Budget: ₹5,000
-   Spent: ₹3,000
-   Remaining: ₹2,000
-   Usage: 60%

### Phase 8 -- Dynamic Analytics

Tasks:

1.  Create monthly aggregation API.
2.  Group transactions by category.
3.  Calculate income versus expenses.
4.  Implement date-range filtering.
5.  Create bar charts.
6.  Create line charts.
7.  Create pie or donut charts.
8.  Connect Recharts to API responses.

Use MongoDB aggregation pipelines, including `$match`, `$group`, and
`$sum`.

### Phase 9 -- Profile and Export

Tasks:

1.  Build profile screen.
2.  Implement profile updates.
3.  Add currency preferences.
4.  Implement dark mode.
5.  Save user preferences.
6.  Implement CSV export.
7.  Add PDF export later.

### Phase 10 -- Testing and Deployment

Tasks:

1.  Test all APIs.
2.  Test authentication.
3.  Test user authorization.
4.  Test transaction CRUD.
5.  Test budget calculations.
6.  Test dashboard calculations.
7.  Handle API errors.
8.  Add loading and empty states.
9.  Secure environment variables.
10. Deploy frontend, backend, and database.

Suggested deployment:

  Component        Platform
  ---------------- ---------------
  Frontend         Vercel
  Backend          Render
  Database         MongoDB Atlas
  Source control   GitHub

------------------------------------------------------------------------

## 8. Frontend-to-Backend Mapping

  Frontend screen       Backend API
  --------------------- -------------------------------------------
  Home                  `/dashboard/summary`, `/dashboard/recent`
  Wallet Details        `/wallets/:id`
  Spend Analysis        `/dashboard/category-summary`
  Login                 `/auth/login`
  Register              `/auth/register`
  Add Transaction       `POST /transactions`
  Edit Transaction      `PUT /transactions/:id`
  Transaction History   `GET /transactions`
  Budget Planning       `/budgets/overview`
  Reports & Analytics   `/analytics/monthly`
  Profile / Settings    `/auth/me`, `/users/profile`
  Export                `/transactions/export`

A frontend screen does not necessarily need its own backend controller.
Multiple screens can reuse the same APIs.

------------------------------------------------------------------------

## 9. Development Priorities

Build the MVP first, then add advanced functionality.

### Version 1 -- Essential MVP

-   User registration and login
-   JWT authentication
-   Create income transactions
-   Create expense transactions
-   Edit and delete transactions
-   Transaction history
-   Search and filtering
-   Dynamic dashboard balance
-   Income and expense summary

### Version 2 -- Advanced Features

-   Multiple wallets
-   Monthly budget planning
-   Category-specific budget limits
-   Dynamic charts
-   Monthly financial reports
-   CSV export
-   Profile management
-   Dark mode

### Version 3 -- Further Enhancements

-   Forgot password
-   Email notifications
-   Recurring transactions
-   Custom categories
-   Multiple currencies
-   Advanced analytics
-   PDF reports
-   Automated budget alerts

------------------------------------------------------------------------

## 10. Skills You Will Learn

  Concept              Practical learning
  -------------------- ---------------------------------------------
  CRUD                 Create, read, update, and delete data
  REST APIs            HTTP methods, endpoints, status codes
  Authentication       JWT, bcrypt, middleware
  MongoDB              Schemas, references, queries
  Aggregation          `$match`, `$group`, `$sum`
  React                Hooks, Context, routing
  API integration      Axios, async/await
  Business logic       Balance and budget calculations
  Data visualization   Dynamic charts
  Security             Validation, authorization, protected routes
  Deployment           Environment variables and hosting

------------------------------------------------------------------------

## 11. Day 1 -- Project Foundation

Start with the following tasks:

-   [ ] Create the `spendwise` directory.
-   [ ] Initialize the React application with Vite.
-   [ ] Initialize the Express server.
-   [ ] Create a MongoDB Atlas database.
-   [ ] Connect Express to MongoDB.
-   [ ] Configure environment variables.
-   [ ] Create a test Express endpoint.
-   [ ] Connect React to Express using Axios.

**Milestone 1 success condition:**

Your React frontend successfully communicates with your Express backend,
and your backend successfully connects to MongoDB.

### Suggested development workflow

For every module, follow this cycle:

1.  Understand the feature and its business logic.
2.  Design the MongoDB schema.
3.  Create Express routes and controllers.
4.  Test APIs using Postman.
5.  Build the React UI.
6.  Connect the frontend to the API.
7.  Test the complete workflow.

**Recommended development order:**

Backend → API testing → Frontend → API integration → Testing.

------------------------------------------------------------------------

## 12. Important Implementation Notes

-   Build mobile-first, then adapt the design for desktop.
-   Keep the supplied UI design as your visual reference.
-   Use real MongoDB data instead of hardcoded frontend values.
-   Every user's private data must be scoped to the authenticated user.
-   Never trust a user ID supplied by the frontend for authorization.
-   Validate amounts, dates, categories, and transaction types on the
    backend.
-   Use consistent date and currency handling.
-   Recalculate financial summaries after transaction changes.
-   Use database aggregation for complete financial reports.
-   Do not implement real bank transfers or payment processing in the
    initial version.
-   Keep secrets and database credentials out of GitHub.

------------------------------------------------------------------------

## 13. Project Completion Goal

The final SpendWise application should allow a user to:

1.  Register and securely log in.
2.  Create and manage income and expense transactions.
3.  View their total balance and financial summary.
4.  Search and filter their transaction history.
5.  Manage virtual wallets.
6.  Create and monitor monthly budgets.
7.  Analyze spending through dynamic charts.
8.  Review financial reports.
9.  Manage profile and preferences.
10. Export financial records.

**Final objective:** Build a responsive, secure, full-stack personal
finance management application using MongoDB, Express.js, React.js, and
Node.js.

Use this document as the main development blueprint and complete the
project module by module.
