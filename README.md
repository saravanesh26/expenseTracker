# Personal Expense Tracker

A simple full-stack expense tracking system built for a single user. The project keeps the architecture intentionally small so it is easy to understand, explain, and extend.

## Features

- Simple Spring Security login with one configurable user
- Add, edit, delete, and view expenses
- Search expenses and filter by category
- Dashboard summary with total spending, this month, today, category totals, and remaining budget
- Bean validation and global error handling
- React frontend with a clean dashboard and table-based expense list

## Technology Stack

- Frontend: React, Vite, JavaScript, React Router, Fetch API, CSS
- Backend: Java, Spring Boot, Spring Web, Spring Data JPA, Hibernate, Spring Security, Bean Validation
- Database: MySQL

## Architecture

```mermaid
flowchart TD
  UI[React UI] -->|REST / login| API[Spring Boot Controllers]
  API --> SVC[Service Layer]
  SVC --> REPO[Spring Data JPA Repository]
  REPO --> DB[(MySQL)]
```

## Request Flow

1. The user logs in from the React login page.
2. Spring Security authenticates the configured user and creates a session.
3. React calls `/api/**` endpoints using the session cookie.
4. Controllers forward requests to services.
5. Services handle business logic and call repositories.
6. Repositories read and write data in MySQL.

## Project Structure

```text
expense-tracker/
├── backend/
│   └── src/main/java/com/example/expensetracker/
│       ├── config/
│       ├── controller/
│       ├── dto/
│       ├── entity/
│       ├── exception/
│       ├── repository/
│       └── service/
└── frontend/
    └── src/
        ├── components/
        ├── context/
        ├── pages/
        └── services/
```

## Database Setup

Create a MySQL database named `expense_tracker`, or let the JDBC URL create it automatically if your MySQL user has permission.

Example environment variables:

```bash
export DB_URL="jdbc:mysql://localhost:3306/expense_tracker?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC"
export DB_USERNAME="root"
export DB_PASSWORD="your_password"
```

## Backend Setup

The backend configuration lives in [backend/src/main/resources/application.properties](backend/src/main/resources/application.properties).

Default login configuration:

- Username: `admin`
- Password: `admin123`

You can override them with environment variables or by editing `application.properties`.

Run the backend:

```bash
cd backend
mvn spring-boot:run
```

## Frontend Setup

The frontend uses Vite and proxies API/login requests to the backend during development.

Run the frontend:

```bash
cd frontend
npm install
npm run dev
```

## Configuration

Backend properties include:

- `spring.datasource.url`
- `spring.datasource.username`
- `spring.datasource.password`
- `spring.jpa.hibernate.ddl-auto`
- `spring.security.user.name`
- `spring.security.user.password`
- `app.monthly-budget`

## API Endpoints

Expense APIs:

- `GET /api/expenses`
- `GET /api/expenses/{id}`
- `POST /api/expenses`
- `PUT /api/expenses/{id}`
- `DELETE /api/expenses/{id}`

Dashboard summary:

- `GET /api/expenses/summary`

## Sample Data

The backend seeds a few sample expenses on startup when the database is empty.

## Run It

1. Start MySQL.
2. Start the backend.
3. Start the frontend.
4. Open the Vite URL and log in with the configured user.
