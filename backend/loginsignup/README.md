# LoginSignupApplication (Spring Boot Backend)

## Overview

This project is a **Spring Boot REST API** for a **Login and Signup Authentication System**.

It allows users to:

* Register a new account
* Login using email and password
* Secure passwords using **BCrypt encryption**
* Generate **JWT authentication tokens**
* Access protected APIs using the JWT token
* Handle authentication errors using **custom exceptions**

This backend is designed to work with a **React frontend application**.

---

# Tech Stack

* Java 17
* Spring Boot
* Spring Data JPA
* MySQL
* JWT (JSON Web Token)
* BCrypt Password Encoder
* Maven

---

# Project Structure

```text
loginsignup
│
├── src/main/java/com/pavan/loginsignup
│
│   ├── LoginSignupApplication.java
│
│   ├── config
│   │   └── SecurityConfig.java
│
│   ├── controller
│   │   └── AuthController.java
│
│   ├── dto
│   │   ├── LoginRequest.java
│   │   ├── LoginResponse.java
│   │   └── SignupRequest.java
│
│   ├── entity
│   │   └── User.java
│
│   ├── repository
│   │   └── UserRepository.java
│
│   ├── service
│   │   └── AuthService.java
│
│   ├── security
│   │   └── JwtUtil.java
│
│   ├── exception
│   │   ├── InvalidEmailException.java
│   │   └── InvalidPasswordException.java
│
│   ├── exceptionhandler
│   │   └── GlobalExceptionHandler.java
│
│   └── response
│       └── ApiResponse.java
│
├── src/main/resources
│   ├── application.properties
│   ├── static
│   └── templates
│
├── pom.xml
└── README.md
```

---

# Features

* User Signup
* User Login
* BCrypt password encryption
* JWT authentication
* Protected API endpoints
* Custom exception handling
* Global error handling
* MySQL database integration

---

# Installation

Clone the repository

```bash
git clone https://github.com/yourusername/login-signup-backend.git
```

Navigate to project

```bash
cd loginsignup
```

Build project

```bash
mvn clean install
```

Run Spring Boot application

```bash
mvn spring-boot:run
```

Server runs on

```
http://localhost:8080
```

---

# Database Configuration

Update **application.properties**

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/loginsignup
spring.datasource.username=root
spring.datasource.password=yourpassword

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

# JWT Configuration

The application uses **JWT (JSON Web Token)** for authentication.

Add the following properties in **application.properties**.

```properties
jwt.secret=pavan-secret-key-pavan-secret-key-123456
jwt.expiration=86400000
```

### jwt.secret

Secret key used to **sign and verify JWT tokens**.

The key should be **at least 32 characters long**.

Example

```
pavan-secret-key-pavan-secret-key-123456
```

---

### jwt.expiration

Defines the **token expiration time in milliseconds**.

Example

```
86400000
```

Meaning

```
86400000 ms = 24 hours
```

You can change it if required.

| Time     | Value    |
| -------- | -------- |
| 1 hour   | 3600000  |
| 12 hours | 43200000 |
| 24 hours | 86400000 |

---

# API Endpoints

## 1️⃣ User Signup

Endpoint

```
POST /api/auth/signup
```

Request Body

```json
{
  "name": "Pavan",
  "email": "pavan@gmail.com",
  "password": "password123"
}
```

Response

```json
{
  "success": true,
  "message": "Signup successful",
  "data": "pavan@gmail.com"
}
```

---

## 2️⃣ User Login

Endpoint

```
POST /api/auth/login
```

Request Body

```json
{
  "email": "pavan@gmail.com",
  "password": "password123"
}
```

Response

```json
{
  "token": "jwt_token_here",
  "name": "Pavan",
  "email": "pavan@gmail.com"
}
```

---

## 3️⃣ Get Profile (Protected API)

Endpoint

```
GET /profile
```

Headers

```
Authorization: Bearer JWT_TOKEN
```

Example Response

```
Logged in user: pavan@gmail.com
```

---

# Authentication Flow

1. User registers using signup API
2. Password is encrypted using **BCrypt**
3. User logs in with credentials
4. Backend validates password
5. JWT token is generated
6. Token is returned to frontend
7. Frontend stores token in **localStorage**
8. Token is used to access protected APIs

---

# Security

Passwords are encrypted using **BCryptPasswordEncoder** before storing in the database.

JWT tokens are generated during login and used to authenticate protected API requests.

---

# Author

**Pavan Veguru**

Backend Developer
Java | Spring Boot | REST APIs
