# Internship Applicant Management API

A NestJS backend API for managing internship applications. Administrators can authenticate, manage applicants, update statuses, add notes, and view dashboard statistics.

## Technologies

- NestJS
- TypeScript
- Prisma ORM
- SQLite
- JWT Authentication
- Swagger/OpenAPI
- Class Validator

## Features

- Admin login with JWT authentication
- Get current admin information
- Create, view, update, and soft-delete applicants
- Search applicants by name/email
- Filter applicants by status and internship track
- Pagination and sorting
- Update applicant status
- Add internal notes
- Dashboard summary statistics
- Swagger API documentation

## Installation

Clone the repository:

```bash
git clone <repository-link>
```

Install dependencies:

```bash
npm install
```

## Environment Setup

Create a `.env` file in the project root:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET=your_secret_here
```

## Database Setup

Generate Prisma client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

## Running the Application

Start the development server:

```bash
npm run start:dev
```

The API will run on:

```text
http://localhost:3000
```

## Swagger Documentation

Swagger API documentation is available at:

```text
http://localhost:3000/api
```

## Authentication

Login:

```http
POST /auth/login
```

After login, copy the returned access token.

For protected endpoints, add:

```http
Authorization: Bearer <your_token>
```

## Main Endpoints

### Authentication

```http
POST /auth/login
GET /auth/me
```

### Applicants

```http
POST /applicants
GET /applicants
GET /applicants/:id
PATCH /applicants/:id
DELETE /applicants/:id
PATCH /applicants/:id/status
PATCH /applicants/:id/notes
```

### Dashboard

```http
GET /dashboard/summary
```

## Business Rules

- Applicant email addresses must be unique.
- Applicants are soft deleted and never permanently removed.
- Deleted applicants are excluded from normal lists and dashboard statistics.
- Notes cannot exceed 1000 characters.
- Applicants cannot move directly from Rejected to Accepted.
- Only authenticated administrators can manage applicants.

## Project Structure

```text
src
├── auth
├── applicants
├── dashboard
├── prisma
└── main.ts
```
## Architecture

The project follows the standard NestJS architecture using modules, controllers, services, DTOs, and Prisma.

- Controllers handle HTTP requests and responses.
- Services contain the business logic.
- Prisma ORM manages database access.
- DTOs validate incoming requests.
- JWT authentication protects all administrator endpoints.

## Testing

Run tests using:

```bash
npm run test
```

## Notes

- SQLite is used for local development.
- The application currently supports an administrator role.