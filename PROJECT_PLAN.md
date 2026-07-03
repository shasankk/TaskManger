# TaskManager (MERN Mini-Project Plan)

This document contains the complete blueprint, database schema design, and step-by-step instructions to build the **TaskManager API** (a clean, startup-grade 2-page full-stack MERN application). 

Save this file in your repository. You can paste the **Prompt to Build** at the bottom of this file directly into any new AI assistant chat to build this project from scratch.

---

## 1. Project Overview
* **Objective:** Build a task manager that allows users to create, read, update, and delete tasks categorized under custom labels (e.g., "Work", "Personal").
* **Tech Stack:**
  * **Database:** MongoDB (using Mongoose for schemas).
  * **Backend:** Node.js + Express.js (MVC folder structure).
  * **Frontend:** React + Tailwind CSS (using Zustand for global state management).
* **Pages (2 Pages):**
  1. **Login Page:** Simple login form (Mock authentication).
  2. **Dashboard Page:** Displays tasks in columns (Pending, Completed) and includes a form to add new tasks.

---

## 2. Directory Structure (Startup Standard)
```text
/backend
  ├── /config
  │     └── db.js          # Database connection
  ├── /models
  │     ├── Category.js    # Category Schema
  │     └── Task.js        # Task Schema (Ref Category)
  ├── /controllers
  │     ├── categoryController.js
  │     └── taskController.js
  ├── /routes
  │     ├── categoryRoutes.js
  │     └── taskRoutes.js
  ├── .env                 # Database URI & Secrets
  └── server.js            # Main Express server entry
/frontend
  ├── /src
  │     ├── /components    # TaskForm.jsx, TaskCard.jsx
  │     ├── /store         # taskStore.js (Zustand state)
  │     ├── /pages         # Login.jsx, Dashboard.jsx
  │     ├── App.jsx
  │     └── main.jsx
```

---

## 3. Database Schema Design (One-to-Many)

### Category Schema (`backend/models/Category.js`)
```javascript
const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }
}, { timestamps: true });

module.exports = mongoose.model("Category", categorySchema);
```

### Task Schema (`backend/models/Task.js`)
```javascript
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ["pending", "completed"], default: "pending" },
  priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
```

---

## 4. API Endpoints (Express Routes)

| Method | Endpoint | Description |
|--------|----------|-------------|
| **POST** | `/api/categories` | Create a new category |
| **GET** | `/api/categories` | Fetch all categories |
| **POST** | `/api/tasks` | Create a new task |
| **GET** | `/api/tasks` | Fetch all tasks (populating categories) |
| **PUT** | `/api/tasks/:id` | Update status/details of a task |
| **DELETE**| `/api/tasks/:id` | Delete a task |

---

## 5. Copyable Prompt to Start Building

**Copy and paste the text below into your new AI chat to build this project:**

```text
Hi! I want to build a startup-grade MERN backend API for a Task Manager application. 
We will follow a clean MVC structure using Node.js, Express, and MongoDB (Mongoose).
Please follow the blueprint in d:/practice/PROJECT_PLAN.md.

We need to build it step-by-step:
1. Initialize the project and install: express, mongoose, dotenv, cors.
2. Set up the Mongoose connection in backend/config/db.js.
3. Write the Mongoose schemas for Category and Task as defined in the plan.
4. Write the Controllers and Express Routes for both Categories and Tasks.
5. Create a server.js file to bind routes and start the server on Port 5000.
6. Provide a curl or fetch script to test the backend CRUD endpoints.

Explain each step clearly as you write the code so I can learn. Let's start with Step 1!
```
