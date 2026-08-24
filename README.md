# 🎬 Movies & Series Tracker

A full-stack web application for tracking movies and TV series, built with **React, FastAPI, and MongoDB**.

Users can create an account, securely log in, and manage their personal movie/series wishlist.

---

## ✨ Features

* 🔐 User registration & login
* 🔑 JWT-based authentication
* 🔒 Protected API routes
* 👤 User-specific wishlist data
* ➕ Add movies & series
* ✏️ Edit wishlist items
* 🗑️ Delete wishlist items
* 📋 View tracked movies & series
* 📊 Dashboard with collection statistics
* 🎨 Responsive UI with Tailwind CSS
* 🔄 React ↔ FastAPI integration

---

## 🛠️ Tech Stack

### Frontend

* **React**
* **Vite**
* **Tailwind CSS**
* **React Router**
* **Context API**
* **Lucide React**

### Backend

* **FastAPI**
* **Python**
* **PyMongo**
* **Pydantic**
* **JWT**
* **Argon2 / pwdlib**

### Database

* **MongoDB Atlas**

---

## 🏗️ Architecture

```
┌─────────────────┐
│   React + Vite  │
│                 │
│ Pages / Context │
└────────┬────────┘
         │
       fetch()
         │
         ▼
┌─────────────────┐
│     FastAPI     │
│                 │
│ Auth / CRUD API │
└────────┬────────┘
         │
      PyMongo
         │
         ▼
┌─────────────────┐
│  MongoDB Atlas  │
└─────────────────┘
```

---

## 🔐 Authentication

The application uses **JWT authentication**.

```
Register
   ↓
Password hashed with Argon2
   ↓
Stored in MongoDB
   ↓
Login
   ↓
JWT access token
   ↓
Stored in localStorage
   ↓
Sent with protected API requests
```

Wishlist data is associated with the authenticated user's ID, so users only access their own data.

---

## 📁 Project Structure

```
Movies_Series_Tracker/
│
├── backend/
│   ├── routers/
│   ├── schemas/
│   ├── dependencies/
│   ├── security.py
│   ├── database.py
│   └── main.py
│   └── config.py
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── App.jsx
│       └── main.jsx
│
└── README.md
```

---

## 🖥️ Main Pages

| Page         | Purpose                    |
| ------------ | -------------------------- |
| 🏠 Landing   | Introduces the application |
| 📝 Register  | Create an account          |
| 🔑 Login     | Authenticate a user        |
| 📊 Dashboard | View collection overview   |
| 🎬 Wishlist  | Manage movies & series     |

---

## 🔄 Application Flow

```
Landing
   │
   ├── Register ──→ Account Created
   │
   └── Login ─────→ JWT Token
                       │
                       ▼
                   Dashboard
                       │
                       ▼
                    Wishlist
                       │
                ┌──────┼──────┐
                ▼      ▼      ▼
              Add    Edit   Delete
                │      │      │
                └──────┼──────┘
                       ▼
                    FastAPI
                       │
                       ▼
                    MongoDB
```

---

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/AneelaShahzad/Movies-and-Series-Tracker
cd Movies-and-Series-Tracker
```

### 2. Backend

```bash
cd backend

python -m venv venv
venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_secret_key
ALGORITHM=HS256
```

Start FastAPI:

```bash
uvicorn main:app --reload
```

Backend:

```
http://127.0.0.1:8000
```

API documentation:

```
http://127.0.0.1:8000/docs
```

### 3. Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:

```
http://localhost:5173
```

---

## 📸 Screenshots

### Landing Page
![Landing Page](Screenshots/Landing.png)

### login

![Landing Page](Screenshots/Login.png)

### Dashboard
![Landing Page](Screenshots/Dashboard.png)

### Wishlist

![Landing Page](Screenshots/Wishlist.png)

---

## 📚 What I Learned

This project helped me understand how a complete full-stack application works:

* Connecting **FastAPI with MongoDB**
* Designing and using REST APIs
* CRUD operations
* Password hashing
* JWT authentication
* Authorization & protected routes
* React Context API
* React Router
* Frontend/backend communication
* CORS
* Managing authentication state
* Working with MongoDB `ObjectId`
* Debugging real frontend/backend integration issues

---

## 🔮 Future Improvements

* [ ] Better filtering & searching
* [ ] Pagination
* [ ] External movie API integration
* [ ] Automated testing
* [ ] Deployment

---

## 👩‍💻 About

Built as a **full-stack learning project** to put React, FastAPI, authentication, and MongoDB together into one complete application.

**React • FastAPI • MongoDB • JWT • Tailwind CSS**

---

## Author
- Aneela Shahzad
- https://www.linkedin.com/in/aneela-shahzad-6b7a023b0/
- aneela.techworks@gmail.com
- https://github.com/AneelaShahzad
