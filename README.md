# 🎬 Movies & Series Tracker

A full-stack web application for keeping track of movies and TV series you want to remember, watch, rate, and manage.

The project was built to understand how a **React frontend communicates with a FastAPI backend and MongoDB database**, while implementing real-world concepts such as authentication, authorization, JWTs, password hashing, protected API routes, CRUD operations, React Context API, and frontend-backend integration.

---

## ✨ Overview

**Movies & Series Tracker** allows users to create an account, log in securely, and manage their personal collection of movies and series.

Each authenticated user has their own wishlist, and protected backend routes ensure that users can only access their own data.

The application demonstrates a complete flow:

```text
React Frontend
      ↓
     fetch()
      ↓
FastAPI Backend
      ↓
Authentication / Authorization
      ↓
MongoDB
```

The project started as a way to learn backend development and gradually evolved into a complete full-stack application.

---

## 🚀 Features

### 🔐 Authentication

* User registration
* User login
* Password hashing using **Argon2**
* JWT-based authentication
* Access token storage using browser `localStorage`
* Authentication state managed through React Context
* Protected backend routes
* Current-user dependency for authenticated requests

### 👤 User-Specific Data

Every wishlist item belongs to the authenticated user.

The backend uses the authenticated user's identity to ensure that users cannot access another user's wishlist data.

```text
User A
 └── Wishlist A

User B
 └── Wishlist B
```

### 🎬 Wishlist Management

Authenticated users can manage their movies and series.

The tracker supports the core CRUD operations:

* Create
* Read
* Update
* Delete

Wishlist data is stored in MongoDB and retrieved through FastAPI API endpoints.

### 📊 Dashboard

The dashboard provides an overview of the user's tracked content and its current state.

### 🖥️ Frontend Pages

The application contains separate pages for:

* Landing
* Register
* Login
* Dashboard
* Wishlist

### 🎨 Responsive UI

The frontend is built with:

* React
* Tailwind CSS
* Reusable React components
* React Router
* Lucide icons

### 🔄 Frontend ↔ Backend Integration

The React application communicates with the FastAPI backend using JavaScript's `fetch()` API.

The application handles:

* HTTP requests
* JSON request bodies
* Authorization headers
* API responses
* Authentication tokens
* Loading states
* Backend errors

### 🌐 CORS

The FastAPI backend is configured with CORS middleware so that the React development server can communicate with the API during development.

---

# 🛠️ Tech Stack

| Technology          | Purpose                         |
| ------------------- | ------------------------------- |
| **React**           | Frontend UI                     |
| **Vite**            | Frontend development/build tool |
| **Tailwind CSS**    | Styling                         |
| **React Router**    | Client-side routing             |
| **Context API**     | Global frontend state           |
| **Lucide React**    | Icons                           |
| **JavaScript**      | Frontend programming            |
| **FastAPI**         | Backend REST API                |
| **Python**          | Backend programming             |
| **PyMongo**         | MongoDB communication           |
| **MongoDB Atlas**   | Database                        |
| **Pydantic**        | Data validation                 |
| **pwdlib / Argon2** | Password hashing                |
| **JWT**             | Authentication                  |
| **Uvicorn**         | FastAPI development server      |
| **Git & GitHub**    | Version control                 |

---

# 🏗️ Project Architecture

The application follows a simple full-stack architecture:

```text
                    ┌──────────────────────┐
                    │      React UI        │
                    │                      │
                    │ Pages + Components   │
                    │ Context API          │
                    │ React Router         │
                    └──────────┬───────────┘
                               │
                         HTTP / fetch()
                               │
                               ▼
                    ┌──────────────────────┐
                    │      FastAPI         │
                    │                      │
                    │ Routers              │
                    │ Pydantic Models      │
                    │ Authentication       │
                    │ Authorization        │
                    │ CRUD Operations      │
                    └──────────┬───────────┘
                               │
                            PyMongo
                               │
                               ▼
                    ┌──────────────────────┐
                    │       MongoDB        │
                    │                      │
                    │ users collection     │
                    │ wishlist collection │
                    └──────────────────────┘
```

---

# 📁 Project Structure

The project is divided into two main applications:

```text
Movies_Series_Tracker/
│
├── backend/
│   │
│   ├── routers/
│   │   ├── auth.py
│   │   └── wishlist.py
│   │
│   ├── models/
│   │   └── ...
│   │
│   ├── security.py
│   ├── database.py
│   ├── dependencies.py
│   ├── main.py
│   ├── .env
│   └── requirements.txt
│
├── frontend/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

> The exact file names may differ depending on the final version of the project, but the application is organized around separate frontend and backend responsibilities.

---

# 🔐 Authentication Flow

Authentication is handled using **JWT access tokens**.

## 1. Registration

The user submits:

```text
name
email
password
```

The backend:

1. Receives the registration data.
2. Validates it using Pydantic.
3. Checks whether the email already exists.
4. Hashes the password using Argon2.
5. Stores the user in MongoDB.

The original password is **never stored directly** in the database.

---

## 2. Login

The user submits:

```text
email
password
```

The backend:

1. Finds the user by email.
2. Retrieves the stored password hash.
3. Verifies the submitted password.
4. Creates a JWT access token.
5. Returns the token to the frontend.

Conceptually:

```text
Email + Password
       ↓
Find User
       ↓
Verify Password
       ↓
Create JWT
       ↓
Return Access Token
```

---

# 🎟️ JWT Authorization Flow

Once the frontend receives the access token, it stores it in `localStorage`.

When the user requests a protected endpoint, the token is sent through the authorization header:

```http
Authorization: Bearer <access_token>
```

The backend then uses the authentication dependency to:

1. Read the token.
2. Validate it.
3. Identify the user.
4. Make the authenticated user available to the endpoint.

Conceptually:

```text
React
  │
  │ Authorization: Bearer JWT
  ▼
FastAPI
  │
  ▼
get_current_user()
  │
  ▼
Authenticated User
  │
  ▼
Protected Endpoint
```

---

# 🛡️ Authorization & Data Ownership

Authentication answers:

> **Who are you?**

Authorization answers:

> **Are you allowed to access this data?**

The project implements both.

Wishlist documents contain an `owner_id` associated with the authenticated user.

For example:

```json
{
    "_id": "...",
    "title": "Interstellar",
    "owner_id": "..."
}
```

When retrieving wishlist items, the backend filters by the authenticated user's ID:

```python
wishlist_coll.find({
    "owner_id": current_user["_id"]
})
```

This prevents one user from receiving another user's wishlist.

---

# 🗄️ Database Design

MongoDB is used as the database because the project was designed to practice working with a document-oriented database from a FastAPI backend.

The main collections are:

## Users

Stores account information such as:

```text
_id
name
email
password_hash
```

The password is stored as a secure hash rather than plain text.

---

## Wishlist

Stores the user's tracked movies and series.

A wishlist document contains information such as:

```text
_id
title
type
rating
status
note
owner_id
```

The `owner_id` creates the relationship between the wishlist item and its user.

---

# 🔄 CRUD Operations

The application demonstrates the four fundamental database operations.

### Create

Add a new movie or series to the user's wishlist.

```text
React Form
    ↓
POST request
    ↓
FastAPI
    ↓
MongoDB insert
```

### Read

Retrieve the authenticated user's wishlist.

```text
GET request
    ↓
Authenticate user
    ↓
Filter by owner_id
    ↓
MongoDB
    ↓
Return wishlist
```

### Update

Modify information associated with an existing wishlist item.

### Delete

Remove a wishlist item from MongoDB.

---

# ⚛️ React Architecture

The frontend is divided into pages, components, and contexts.

## Pages

The application includes:

```text
Landing
Register
Login
Dashboard
Wishlist
```

Pages represent complete screens of the application.

---

## Components

Reusable UI elements are separated into components.

Examples include:

```text
LandingCard
WishCard
```

This prevents large pages from becoming difficult to maintain and allows UI elements to be reused.

---

# 🌍 React Router

Client-side navigation is handled with React Router.

The application uses routes for pages such as:

```text
/
 /register
 /login
 /dashboard
 /wishlist
```

This allows users to navigate between pages without reloading the entire application.

---

# 🧠 Context API

The project uses React Context API for global application state.

Two important contexts are:

```text
AuthContext
WishlistContext
```

---

## AuthContext

Responsible for authentication-related state such as:

```text
token
isAuthenticated
```

It allows different parts of the application to access authentication information without passing props through multiple component levels.

---

## WishlistContext

Responsible for wishlist-related data.

The context communicates with the backend and stores the retrieved movie/series data for the frontend.

The relationship between the contexts is important:

```text
AuthContext
    │
    │ token / authentication state
    ▼
WishlistContext
    │
    │ authenticated API request
    ▼
FastAPI
```

When authentication changes after login, the wishlist context can react to the new authentication state and fetch the user's data.

---

# 🔌 API Communication

The frontend communicates with FastAPI using `fetch()`.

A typical authenticated request contains:

```javascript
fetch("http://localhost:8000/...", {
    method: "GET",
    headers: {
        Authorization: `Bearer ${token}`
    }
})
```

For JSON requests, the frontend sends the appropriate content type:

```javascript
headers: {
    "Content-Type": "application/json"
}
```

This project helped demonstrate the complete process of:

```text
React
 ↓
fetch()
 ↓
HTTP request
 ↓
FastAPI endpoint
 ↓
Pydantic validation
 ↓
MongoDB operation
 ↓
FastAPI response
 ↓
React
```

---

# 🌐 CORS

Because the frontend and backend run on different development origins, the backend uses FastAPI's CORS middleware.

This allows the React development server to communicate with the API.

Without the correct CORS configuration, browser requests from the frontend would be blocked.

---

# ⚙️ Environment Variables

Sensitive configuration is kept outside the source code using environment variables.

Example:

```env
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_secret_key
ALGORITHM=HS256
```

> Never commit your actual `.env` file or secret values to GitHub.

A `.gitignore` file should include:

```gitignore
.env
venv/
__pycache__/
node_modules/
```

---

# 🧪 Running the Project Locally

## Prerequisites

Make sure you have installed:

* Python
* Node.js
* npm
* MongoDB Atlas account
* Git

---

# 1️⃣ Clone the Repository

```bash
git clone <your-repository-url>
cd Movies_Series_Tracker
```

---

# 2️⃣ Set Up the Backend

Navigate to the backend:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

# 3️⃣ Configure Environment Variables

Create a `.env` file inside the backend directory:

```env
MONGO_URI=your_mongodb_atlas_uri
SECRET_KEY=your_secret_key
ALGORITHM=HS256
```

Replace the placeholder values with your own configuration.

---

# 4️⃣ Start the FastAPI Server

Run:

```bash
uvicorn main:app --reload
```

The backend will start locally.

You can access the FastAPI documentation at:

```text
http://127.0.0.1:8000/docs
```

FastAPI's interactive documentation can be used to test API endpoints directly.

---

# 5️⃣ Start the Frontend

Open another terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Vite will provide a local development URL, typically:

```text
http://localhost:5173
```

---

# 🔁 Complete Application Flow

A typical user journey looks like this:

```text
                    LANDING PAGE
                         │
              ┌──────────┴──────────┐
              ▼                     ▼
           REGISTER                LOGIN
              │                     │
              ▼                     ▼
        Create Account       Verify Credentials
              │                     │
              └──────────┬──────────┘
                         ▼
                    JWT TOKEN
                         │
                         ▼
                     DASHBOARD
                         │
                         ▼
                     WISHLIST
                         │
            ┌────────────┼────────────┐
            ▼            ▼            ▼
          CREATE        EDIT        DELETE
            │            │            │
            └────────────┼────────────┘
                         ▼
                      FASTAPI
                         │
                         ▼
                      MONGODB
```

---

# 📡 Backend API Overview

The backend provides endpoints for authentication and wishlist management.

A simplified overview:

| Method      | Endpoint         | Purpose              | Authentication |
| ----------- | ---------------- | -------------------- | -------------- |
| `POST`      | `/auth/register` | Register a user      | ❌              |
| `POST`      | `/auth/login`    | Log in               | ❌              |
| `GET`       | `/wishlist/`     | Get user's wishlist  | ✅              |
| `POST`      | `/wishlist/`     | Add wishlist item    | ✅              |
| `PUT/PATCH` | `/wishlist/...`  | Update wishlist item | ✅              |
| `DELETE`    | `/wishlist/...`  | Delete wishlist item | ✅              |

> The exact endpoint paths depend on the final router configuration in the repository.

---

# 🧩 Important Concepts Practiced

This project was built as a practical learning project, so it covers a wide range of development concepts.

### Backend

* FastAPI fundamentals
* API routing
* HTTP methods
* Request/response handling
* Pydantic models
* Dependency injection
* MongoDB integration
* PyMongo
* MongoDB queries
* `ObjectId`
* CRUD operations
* Password hashing
* JWT authentication
* Authentication dependencies
* Authorization
* Environment variables
* CORS

### Frontend

* React components
* Props
* State
* Hooks
* `useEffect`
* React Router
* Context API
* Form handling
* Controlled inputs
* `fetch()`
* JSON requests/responses
* Authorization headers
* `localStorage`
* Conditional rendering
* Loading states
* Reusable components

### Full Stack

Most importantly, the project demonstrates how all of these pieces work together:

```text
Frontend
   ↕
HTTP / JSON
   ↕
Backend API
   ↕
Authentication
   ↕
Database
```

---

# 🐛 Problems Solved During Development

Building the project also involved debugging several real-world issues.

Some of the important problems encountered and solved included:

### CORS Errors

The React frontend initially could not communicate with FastAPI because of incorrect CORS configuration.

The allowed origin was corrected to match the actual Vite development server.

---

### FastAPI Response Validation Error

Wishlist responses initially caused a validation issue because MongoDB's `_id` was not represented correctly in the response model.

The solution involved converting MongoDB's `ObjectId` into a string before returning the data.

---

### React List Key Warning

React reported a missing `key` warning when rendering wishlist items.

The MongoDB `_id` was used as the unique key for rendered items.

---

### Authentication State Timing

The frontend initially had a situation where the wishlist context attempted to fetch data before authentication state was ready.

The context logic was adjusted so that wishlist fetching depends on authentication information such as:

```text
token
isAuthenticated
```

This allows the wishlist request to happen after successful authentication.

---

### Fetch Request Issues

Several common frontend API mistakes were identified and corrected, including:

* Incorrect URL formatting
* Incorrect HTTP method
* Missing `Content-Type`
* Incorrect JSON handling
* Missing authorization headers

These debugging experiences were an important part of understanding frontend-backend communication.

---

# 🔒 Security Considerations

The project implements several basic security practices:

* Passwords are hashed instead of stored directly.
* JWTs are used for authenticated API requests.
* Protected endpoints require authentication.
* Wishlist data is filtered by the authenticated user's ID.
* Secrets are stored in environment variables.
* `.env` should not be committed to Git.

### Important Note

This project is primarily a **learning project**. It is not intended to represent a fully production-hardened authentication system.

For a production application, additional considerations would include topics such as:

* Secure token storage strategies
* Token expiration and refresh tokens
* HTTPS
* Rate limiting
* More comprehensive validation
* Security headers
* Production deployment
* Monitoring and logging

These are intentionally outside the current scope of the project.

---

# 🎯 Project Goals

The main goal was not simply to build a movie tracker.

The project was designed to answer practical questions such as:

> How does a React application communicate with a backend?

> How does a backend communicate with MongoDB?

> How does authentication work across frontend and backend?

> How does the backend know which user owns a piece of data?

> How are passwords safely stored?

> How does a JWT move through a full-stack application?

> How should a React application manage authentication and API data?

By building the project from the ground up, these concepts could be learned through implementation rather than theory alone.

---

# 📚 What I Learned

Through this project, I gained practical experience with:

* Building a REST API with FastAPI
* Connecting Python applications to MongoDB
* Designing MongoDB documents
* Working with MongoDB `ObjectId`
* Creating Pydantic schemas
* Structuring FastAPI applications
* Implementing authentication
* Hashing passwords with Argon2
* Creating JWT access tokens
* Protecting API endpoints
* Implementing user-based authorization
* Connecting React to a backend API
* Managing authentication state with Context API
* Managing API data with React Context
* Handling forms in React
* Using React Router
* Using Tailwind CSS to build interfaces
* Debugging CORS problems
* Debugging API request/response problems
* Debugging React rendering warnings
* Understanding the complete full-stack request lifecycle

---

# 🔮 Future Improvements

The project can be expanded as more full-stack concepts are learned.

Possible future improvements include:

* [ ] Logout functionality
* [ ] Better loading and error states
* [ ] More advanced filtering and searching
* [ ] Pagination
* [ ] Better dashboard statistics
* [ ] Movie/series images
* [ ] External movie API integration
* [ ] Improved form validation
* [ ] Automated testing
* [ ] Better API documentation
* [ ] Production deployment
* [ ] Production environment configuration
* [ ] More advanced authentication features

These improvements can be added progressively as new concepts are learned.

---

# 📈 Development Roadmap

This project represents the practical application of a broader full-stack learning roadmap:

```text
FastAPI Fundamentals
        ↓
MongoDB Fundamentals
        ↓
FastAPI + MongoDB Integration
        ↓
Project Structure
        ↓
Database Design
        ↓
Authentication
        ↓
Password Hashing
        ↓
JWT Authentication
        ↓
Authorization
        ↓
Advanced API Features
        ↓
React Integration
        ↓
CORS
        ↓
Full-Stack Application
```

The project therefore serves as a bridge between learning individual technologies and understanding how they work together in a real application.

---

# 🖼️ Screenshots

Add screenshots of the completed application here.

Recommended screenshots:

### Landing Page

```text
[ Add screenshot here ]
```

### Login

```text
[ Add screenshot here ]
```

### Register

```text
[ Add screenshot here ]
```

### Dashboard

```text
[ Add screenshot here ]
```

### Wishlist

```text
[ Add screenshot here ]
```

---

# 🧑‍💻 Author

**Aneela**

Computer Science student and full-stack development learner.

This project was built as part of my journey from learning individual technologies to building complete applications with a frontend, backend, database, authentication, and API integration.

---

# ⭐ Why This Project Matters

This project may look like a simple movie and series tracker, but its real purpose is much bigger.

It demonstrates the transition from:

```text
Learning individual technologies
```

to:

```text
Building a complete application
```

Instead of React, FastAPI, and MongoDB existing as separate skills, this project brings them together into one working system:

```text
                  🎬 MOVIES & SERIES TRACKER

                         React
                           │
                    Context + Router
                           │
                        fetch()
                           │
                           ▼
                        FastAPI
                           │
                  JWT Authentication
                           │
                    Authorization
                           │
                        PyMongo
                           │
                           ▼
                       MongoDB
```

The project is a practical demonstration of how a modern full-stack application is connected from the user interface all the way to persistent database storage.

---

## 📜 License

This project was created for educational and portfolio purposes.

Feel free to explore the code and learn from the implementation.
