# User Authentication System

A full-stack authentication application using React, Node.js, Express, and MongoDB.

## Folder structure

```text
user-authentication-system/
├── backend/
│   ├── .env
│   ├── package.json
│   ├── server.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   └── routes/
│       └── authRoutes.js
├── frontend/
│   ├── package.json
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── styles.css
│       └── pages/
│           ├── Login.jsx
│           ├── Register.jsx
│           └── Dashboard.jsx
└── README.md
```

## Features
- User registration and login forms.
- Email and password validation on frontend and backend.
- MongoDB user storage with bcrypt password hashing.
- JWT authentication and logout.

## Run the project

Prerequisites: Node.js and a running MongoDB server (or MongoDB Atlas connection).

1. In `backend/.env`, set your MongoDB connection string and a strong JWT secret.
2. Open a terminal in `backend` and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open another terminal in `frontend` and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local frontend URL printed by Vite (normally `http://localhost:5173`).

Backend API runs at `http://localhost:5000`.
