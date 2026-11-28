# 🏦 OnlineBankSystemProject — DIGITALBANK

A full-stack online banking application built with **React + Vite** on the frontend and **Java Spring Boot + MySQL** on the backend. The application includes customer banking workflows and an administrative area for managing customers and viewing transactions.

> **Educational/demo project:** This application is not intended for real banking or production use without a thorough security review and additional safeguards.

## ✨ Features

### Public pages
- Home
- About
- Services
- Contact form

### Customer features
- Customer registration and login
- Customer dashboard
- Balance inquiry
- Deposit and withdrawal
- Transaction history
- Customer profile

### Admin features
- Admin login
- Admin dashboard
- View all customers
- Customer details
- Update customer information/account status
- View transactions
- Search customers

### UI and application features
- React Router navigation
- Protected customer and admin routes
- Authentication and theme contexts
- Responsive layouts and UI components
- Axios API requests
- Animated UI elements
- SweetAlert2 notifications

## 🧰 Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React 18, JavaScript, Vite |
| Routing | React Router DOM |
| HTTP client | Axios |
| UI/styling | Bootstrap, CSS |
| Animations | Framer Motion |
| Icons | React Icons |
| Alerts | SweetAlert2 |
| Backend | Java 17, Spring Boot |
| Persistence | Spring Data JPA / Hibernate |
| API | REST endpoints |
| Database | MySQL |
| Build tool | Maven |

## 📁 Project Structure

```text
OnlineBankSystemProject/
├── OnlineBankSystemBackend/
│   ├── src/main/java/com/bank/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── entity/
│   │   ├── repository/
│   │   ├── service/
│   │   └── OnlineBankSystemBackendApplication.java
│   ├── src/main/resources/application.properties
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── OnlineBankSystemFrontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Prerequisites

Install the following before running the application:

- Java JDK 17
- Node.js and npm
- MySQL
- Git

## 🗄️ Database Setup

1. Start your MySQL server.
2. Create the database used by the application:

```sql
CREATE DATABASE onlinebank_db;
```

3. Configure the connection details in:

`OnlineBankSystemBackend/src/main/resources/application.properties`

The current project configuration uses:

```properties
spring.datasource.url=jdbc:mysql://localhost:3308/onlinebank_db
spring.datasource.username=root
spring.datasource.password=root
server.port=8080
```

Adjust the port, username, and password for your own MySQL installation. **Do not publish real credentials.** Consider replacing committed credentials with environment variables before publishing this repository publicly.

Hibernate is configured with `spring.jpa.hibernate.ddl-auto=update` in the current configuration.

## ▶️ Run the Backend

1. Open a terminal in the backend folder:

```bash
cd OnlineBankSystemBackend
```

2. Run the Spring Boot application using the Maven wrapper:

**Windows:**

```powershell
.\mvnw.cmd spring-boot:run
```

**macOS/Linux:**

```bash
./mvnw spring-boot:run
```

Or, if Maven is installed:

```bash
mvn spring-boot:run
```

The backend is configured to run at:

`http://localhost:8080`

## ▶️ Run the Frontend

1. Open a second terminal in the frontend folder:

```bash
cd OnlineBankSystemFrontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the Vite URL shown in the terminal (typically `http://localhost:5173`).

## 🔌 Backend API Overview

The backend controller exposes endpoints including:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/register` | Create a customer account |
| GET | `/login/{username}/{password}` | Customer login |
| GET | `/account/{accno}` | Get account information |
| GET | `/balance/{accno}` | Check account balance |
| GET | `/viewTransactionById/{id}` | View customer transactions |
| DELETE | `/delete/{id}` | Delete customer |
| POST | `/deposite/{balance}/{accno}` | Deposit funds |
| POST | `/withdrawal/{balance}/{accno}` | Withdraw funds |
| GET | `/admin/login/{username}/{password}` | Admin login |
| GET | `/admin/viewAllCustomer` | List customers |
| GET | `/admin/viewTransaction` | List transactions |
| PUT | `/admin/update/{id}` | Update customer |
| GET | `/admin/viewContactMessage` | View contact messages |
| GET | `/search?query=...` | Search customers |
| POST | `/api/contact` | Submit a contact message |

## 🔐 Security Notes

This is an academic/demo banking application. Before any real-world use, it would require a security review and changes such as:

- Secure password hashing and authentication (for example, Spring Security)
- Authorization checks on protected backend endpoints
- Avoid sending credentials in URL paths
- HTTPS and secure session/token handling
- Input validation and error handling
- Transaction integrity, concurrency controls, and audit logging
- Secrets management and removal of credentials from source control

Do not use real customer data or real funds with this project.

## 🧑‍💻 Clone the Repository

After publishing the project to GitHub, clone it using:

```bash
git clone https://github.com/YOUR-USERNAME/OnlineBankSystemProject.git
```

Replace `YOUR-USERNAME` with your GitHub username.

## 📌 Project Purpose

Created as a full-stack online banking project to demonstrate frontend development with React, backend REST API development with Spring Boot, and database integration with MySQL.

## 📄 License

No license has been added yet. If you intend to allow reuse or redistribution, add a license file.
