# 📚 Library Management System (Biblioteca)

A modern, full-stack Library Management System designed to streamline the process of book cataloging, user management, and loan tracking. The application features a robust role-based access control system split between **Library Administrators** and **Clients**.

## 🚀 Features

### 🔐 Authentication & Security
* **JWT Authentication:** Secure stateless communication between Frontend and Backend using JSON Web Tokens.
* **Role-Based Access Control (RBAC):** Distinct permissions and views for `ADMIN` and `USER` roles.

### 👑 Admin Dashboard (`/api/admin`)
* **User Management:** View all registered library users, with the ability to **Block/Unblock** accounts dynamically (with self-blocking protection).
* **Loan Operations:** Track user loans, **extend due dates** by +7 days, or toggle status between `ACTIVE` and `RETURNED` via a modern contextual modal window.
* **Catalog Management:** Add new books to the library with centralized, standardized genre selection via dropdowns.

### 📖 Client Features
* **Interactive Catalog:** Browse available books with a **real-time client-side search bar** filtering by title or author instantly.
* **Borrowing System:** One-click book borrowing with automatic stock verification and real-time UI updates.

## 🛠️ Tech Stack

### Backend
* **Java 17** / **Spring Boot 3**
* **Spring Security** (with JWT & BCrypt Password Hashing)
* **Spring Data JPA**
* **Microsoft SQL Server** (Relational Database)
* **Lombok** (for clean, boilerplate-free code)

### Frontend
* **React.js** (Vite wrapper)
* **Axios** (Centralized API HTTP client service)
* **Bootstrap 5 & Bootstrap Icons** (Responsive modern UI)

## 📁 Project Structure

```text
com.ubb.issbiblioteca/
│
├── config/          # Security, JWT, and OpenAPI configuration
├── controller/      # REST API Endpoints (Admin, Auth, Book, Loan)
├── dtos/            # Data Transfer Objects (Requests/Responses)
├── entity/          # JPA Hibernate Entities (User, Book, Loan)
├── enums/           # Database Enumerations (UserRole, LoanStatus)
├── repository/      # Spring Data Data-Access Interfaces
└── service/         # Core Business Logic Layer
