# BHT QuickShare - Milestone 1

This repository contains the Milestone 1 authentication slice for **BHT QuickShare**, a campus emergency lending system for BHT students and staff.

The implementation follows the exercise requirements:

- Spring Boot backend
- React frontend
- First login with HTTP Basic Authentication
- Backend returns a JWT after successful login
- Passwords are stored as BCrypt hashes with salt
- JWT access token is kept only in React memory, not in Local Storage
- Protected endpoint: `GET /api/me`
- Frontend calls `/api/me` after login and displays the current user
- Secrets, database credentials and backend URL are configurable

## Project Structure

```text
backend/              Spring Boot REST API
frontend/             React application built with Vite
docker-compose.yml    PostgreSQL database for local development
```

## Requirements

- Java 17 or newer
- Maven
- Node.js 20 or newer
- Docker, if PostgreSQL should be started locally

## Start PostgreSQL

Create a local environment file if you want to override the defaults:

```bash
cp .env.example .env
```

Start the database:

```bash
docker compose up -d
```

Default database values:

```text
Database: quickshare
User: quickshare
Password: quickshare_dev_password
Port: 5432
```

## Start Backend

From the `backend` folder:

```bash
export DB_URL=jdbc:postgresql://localhost:5432/quickshare
export DB_USERNAME=quickshare
export DB_PASSWORD=quickshare_dev_password
export JWT_SECRET=replace-this-with-a-long-random-secret-of-at-least-32-bytes
export FRONTEND_ORIGIN=http://localhost:5173
mvn spring-boot:run
```

For a quick demo without PostgreSQL, the backend can also run with its default H2 in-memory database:

```bash
export JWT_SECRET=replace-this-with-a-long-random-secret-of-at-least-32-bytes
mvn spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

## Start Frontend

From the `frontend` folder:

```bash
cp .env.example .env
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

The backend URL is configured in `frontend/.env`:

```text
VITE_API_BASE_URL=http://localhost:8080
```

## Test Account

The backend creates one demo user on startup if it does not already exist:

```text
Email: student@bht-quickshare.local
Password: Password123!
Display name: Zijian Yao
Role: USER
```

These values can be changed with environment variables:

```text
SEED_USER_EMAIL
SEED_USER_PASSWORD
SEED_USER_DISPLAY_NAME
```

The password is not stored in plain text. `UserSeeder` stores it with `BCryptPasswordEncoder`.

## Manual API Test

Login with Basic Authentication:

```bash
curl -i -X POST http://localhost:8080/api/auth/login \
  -H "Authorization: Basic $(printf 'student@bht-quickshare.local:Password123!' | base64)"
```

Use the returned `accessToken` for the protected endpoint:

```bash
curl -i http://localhost:8080/api/me \
  -H "Authorization: Bearer <accessToken>"
```

## Explanation for Abnahme

The login flow is intentionally small:

1. The React form sends `POST /api/auth/login` with a standard Basic Auth header.
2. `AuthController` decodes the Basic Auth header and checks the password with BCrypt.
3. `JwtService` creates a signed JWT for the authenticated user.
4. React stores the JWT only in component state.
5. React calls `GET /api/me` with `Authorization: Bearer <token>`.
6. `JwtAuthenticationFilter` validates the JWT and authenticates the request.
7. `UserController` returns safe user data without the password hash.

Core classes contain short English comments so their purpose is easy to explain.
