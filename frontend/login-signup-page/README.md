# Login Signup Frontend (React)

## Overview

This is the **frontend application** for the Login & Signup authentication system.
It is built using **React.js with Vite** and communicates with a **Spring Boot backend API**.

The application allows users to:

* Register a new account
* Login using email and password
* Receive validation and error messages
* Store JWT authentication tokens
* Access protected pages after login

---

# Tech Stack

* React.js
* Vite
* React Router DOM
* Axios
* Tailwind CSS
* JavaScript (ES6)

---

# Project Structure

```
login-signup-page
│
├── public
│
├── src
│   │
│   ├── assets
│   │
│   ├── components
│   │   ├── Footer.jsx
│   │   └── NavBar.jsx
│   │
│   ├── pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   │
│   ├── routes
│   │   └── AppRoutes.jsx
│   │
│   ├── services
│   │   ├── authService.js
│   │   └── axiosConfig.js
│   │
│   ├── utils
│   │   └── auth.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

---

# Features

* User Signup
* User Login
* Form Validation
* JWT Authentication
* API Integration using Axios
* Protected Routes
* Error Handling
* Responsive UI

---

# Installation

Clone the repository

```
git clone https://github.com/yourusername/login-signup-frontend.git
```

Navigate to project

```
cd login-signup-frontend
```

Install dependencies

```
npm install
```

Start development server

```
npm run dev
```

Application runs on

```
http://localhost:5173
```

---

# API Endpoints Used

Backend base URL

```
http://localhost:8080
```

Endpoints

```
POST /api/auth/signup
POST /api/auth/login
GET  /profile
```

---

# Authentication Flow

1️⃣ User registers using signup form
2️⃣ Data sent to backend API
3️⃣ Password encrypted using BCrypt
4️⃣ User logs in with credentials
5️⃣ Backend returns **JWT token**
6️⃣ Token stored in **localStorage**
7️⃣ Token used to access protected APIs

---

# Environment Requirements

Node.js version

```
v16 or higher
```

Backend server must be running on

```
http://localhost:8080
```

---

# Author

**Pavan Veguru**

Frontend Developer
React | JavaScript | Web Development


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
