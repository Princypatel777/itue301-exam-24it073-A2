# 🎓 Employee Leave Management System (MERN Stack Exam Project)

A complete, full-stack **Employee Leave Management System** built using Node.js, Express, MongoDB (Mongoose), and React (Vite & React Router). Designed to fulfill all B.Tech IT practical examination requirements and viva voce questions.

---

## 📁 Directory & Folder Structure

```
itue301-exam-24it073-A2/
├── .env.example                # Example environment variables template
├── README.md                   # Comprehensive setup and viva guide
├── backend/                    # Express.js REST API server
│   ├── .env                    # Environment configuration (PORT, MONGO_URI, JWT_SECRET)
│   ├── package.json            # Backend dependencies & npm scripts
│   ├── server.js               # Main Express application entry point
│   ├── seed.js                 # Initial data seeding script
│   ├── config/
│   │   └── db.js               # MongoDB Mongoose connection handler
│   ├── middleware/
│   │   ├── requestLogger.js    # Global logger middleware [METHOD] [PATH] [TIMESTAMP]
│   │   ├── authGuard.js        # JWT authorization middleware ("Authorization: Bearer <token>")
│   │   └── errorHandler.js     # Global error handling middleware
│   ├── models/
│   │   ├── Employee.js         # Employee Mongoose schema (name, email, department, leaveBalance)
│   │   ├── LeaveType.js        # LeaveType Mongoose schema (name enum, maxDaysPerYear)
│   │   └── LeaveRequest.js     # LeaveRequest schema (refs Employee & LeaveType, days, status)
│   └── routes/
│       ├── authRoutes.js       # Login & JWT token generation route
│       ├── leaveTypeRoutes.js  # Public route to fetch leave types
│       └── leaveRoutes.js      # Protected routes (create, fetch my leaves, update status)
└── frontend/                   # React Single Page Application (Vite)
    ├── package.json            # Frontend dependencies (react-router-dom, axios)
    ├── index.html              # HTML entry point
    └── src/
        ├── main.jsx            # React root DOM mounting
        ├── App.jsx             # Main routing hub with protected & lazy-loaded routes
        ├── index.css           # Global glassmorphism dark-mode styling
        ├── context/
        │   └── AuthContext.jsx # Global auth state management { employee, token, role, login, logout }
        ├── components/
        │   ├── Navbar.jsx              # Navigation header bar
        │   ├── ProtectedRoute.jsx      # Route guard component
        │   └── LeaveRequestCard.jsx    # Reusable card component for rendering leave requests
        └── pages/
            ├── LoginPage.jsx           # Sign-in page (mock/email login)
            ├── ApplyLeavePage.jsx      # Form to apply for leave (useState & day calculation)
            ├── MyLeavesPage.jsx        # View employee's leaves (useEffect & client filtering)
            └── HRPanel.jsx             # Lazy-loaded HR manager approval dashboard
```

---

## ⚡ Quick Start & Setup Guide

### 1. Environment Setup
Create a `.env` file inside the `/backend` folder (or copy from `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/employee_leave_db
JWT_SECRET=supersecretkey_leave_management_2026
```

### 2. Start Backend Server
```bash
cd backend
npm install
npm run seed      # Seeds initial demo users & leave types
npm run dev       # Starts Express server on http://localhost:5000
```

### 3. Start Frontend Client
In a new terminal window:
```bash
cd frontend
npm install
npm run dev       # Starts Vite dev server (usually http://localhost:5173)
```

---

## 🧪 Demo Credentials for Exam Testing

- **Employee Account**: `student@example.com` (Role: Employee)
- **HR Manager Account**: `hr@example.com` (Role: HR Manager)

---

## 🧠 B.Tech IT Viva Voce Revision & Concept Explanations

### 1. Backend Concepts

#### Q1: What is Middleware?
> **Explanation**: Middleware functions are functions that execute between receiving an incoming HTTP request and sending out a final HTTP response. They can modify request/response objects, end the request cycle, or invoke `next()` to pass control to the next handler.
> - **Global `requestLogger`**: Intercepts all incoming requests and logs `[METHOD] [PATH] [TIMESTAMP]`.
> - **Global `errorHandler`**: Catches unhandled errors passed via `next(err)` and returns formatted JSON responses with appropriate HTTP status codes.

#### Q2: Why is `authGuard` used?
> **Explanation**: `authGuard` is a custom authentication middleware used to protect private routes. It reads the JWT token from the `Authorization: Bearer <token>` header, verifies its cryptographic signature using `JWT_SECRET`, and attaches the decoded user details (`req.user`) to the request object. If the token is missing or invalid, it halts execution and returns a `401 Unauthorized` status code.

#### Q3: How does JWT (JSON Web Token) work in simple terms?
> **Explanation**: JWT is a stateless authentication standard consisting of 3 parts separated by dots: `Header.Payload.Signature`.
> 1. When a user logs in successfully, the server creates a token containing user details (payload) signed with a secret key.
> 2. The client receives this token and stores it (e.g. in `localStorage`).
> 3. For subsequent requests to protected endpoints, the client sends this token in the `Authorization` header. The server verifies the signature without needing database session lookups.

#### Q4: Mongoose Schemas — Validation, `populate()`, and References (`ref`)
> - **Schema Validation**: Built-in rule constraints enforced by Mongoose before saving data to MongoDB (e.g., `required: true`, `unique: true`, `min: 0`, `enum: ['Casual', 'Sick', 'Earned', 'CompOff']`).
> - **Reference (`ref`)**: A property in a Mongoose schema that specifies which Model another document's `ObjectId` belongs to (e.g., `employeeId: { type: ObjectId, ref: 'Employee' }`).
> - **`populate()`**: Replaces stored `ObjectId` references in a document with the actual full documents from referenced collections (similar to a SQL `JOIN` query).

#### Q5: REST API HTTP Methods (GET, POST, PATCH) & Status Validation
> - **GET**: Retrieves data without modifying server state (e.g., fetching my leaves or public leave types).
> - **POST**: Submits new data to create a new resource on the server (e.g., creating a leave request).
> - **PATCH**: Updates selected fields of an existing resource (e.g., updating a leave request's status to `approved` or `rejected`).
> - **Status Validation**: Enforces business rules on input values. For example, status can only be updated to `approved` or `rejected` to prevent invalid states like arbitrary strings or unauthorized rollbacks.

---

### 2. Frontend Concepts

#### Q1: What are Props and why use Reusable Components?
> **Explanation**: 
> - **Props (Properties)**: Custom inputs passed from a parent component to a child component (read-only).
> - **Reusable Components (`LeaveRequestCard`)**: Writing modular components allows us to reuse the same UI structure across different pages (`MyLeavesPage` and `HRPanel`) with different data without duplicating code (DRY principle).

#### Q2: What is Context API vs Props Drilling?
> **Explanation**: 
> - **Context API (`AuthContext`)**: Provides a global data store for state (like user login status, token, role) accessible by any component in the tree without manually passing props down through multiple intermediate levels (known as "props drilling").

#### Q3: What is Protected Route & Lazy Loading?
> **Explanation**:
> - **Protected Route (`ProtectedRoute`)**: A wrapper component that checks if a valid auth token/role exists. If not authenticated, it automatically redirects the user to the login page `/`.
> - **Lazy Loading (`React.lazy()` & `Suspense`)**: Delays loading the code for a route (like `HRPanel`) until the user actually navigates to it. This reduces initial bundle size and speeds up initial page load time.

#### Q4: What is `useState` & Automated Day Calculation?
> **Explanation**: `useState` is a React Hook that declares a reactive state variable in a functional component. When the state value changes via its setter function, React re-renders the component to reflect the new UI. In `ApplyLeavePage`, `useState` stores `fromDate` and `toDate`, while a helper calculates total days dynamically: `Math.ceil((toDate - fromDate) / 86400000) + 1`.

#### Q5: What is `useEffect` & Why API calls belong inside it?
> **Explanation**: `useEffect` is a React Hook for executing side-effects (like data fetching, manual DOM changes, timers). API calls are placed inside `useEffect` with an empty dependency array `[]` (or `[token]`) so the HTTP request runs **after component mounts**, avoiding infinite re-rendering loops.

#### Q6: Why is filtering done on the Frontend?
> **Explanation**: Client-side filtering filters the already-fetched list of leaves in memory (`All | Pending | Approved | Rejected`). It provides instantaneous UI updates without causing unnecessary network overhead or repeated database queries.

---

## 🛠️ Summary of HTTP Status Codes Used

| Code | Status | Usage in Project |
| :--- | :--- | :--- |
| **200** | OK | Successful fetch (`GET`), login (`POST`), or status update (`PATCH`). |
| **201** | Created | Successfully created leave request (`POST /api/v1/leaves`). |
| **400** | Bad Request | Validation errors (e.g. insufficient leave balance, invalid status). |
| **401** | Unauthorized | Token missing, invalid, or expired in `authGuard`. |
| **404** | Not Found | Requested resource or employee not found in database. |
| **500** | Internal Error | Unhandled server exception caught by `errorHandler`. |
