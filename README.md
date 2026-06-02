# Bookstore Users API

A simple NestJS project built to practice the core concepts of NestJS and REST APIs.

---

## Features

- Create User
- Get All Users
- Get User By ID
- Update User
- Delete User
- Search Users By Name

---

## Technologies Used

- NestJS
- TypeScript
- Node.js
- Express

---

## Concepts Practiced

- Nest CLI
- Modules
- Controllers
- Services
- Dependency Injection
- CRUD Operations
- Route Parameters (@Param)
- Query Parameters (@Query)
- Request Body (@Body)
- Exception Handling (NotFoundException)
- TypeScript Models

---

## API Endpoints

| Method | Endpoint | Description |
|----------|----------|----------|
| GET | /users | Get all users |
| GET | /users/:id | Get user by id |
| POST | /users | Create a new user |
| PATCH | /users/:id | Update user |
| DELETE | /users/:id | Delete user |
| GET | /users/search?name=value | Search users |

---

## Request Examples

### Create User

POST /users

```json
{
  "name": "Razan",
  "email": "razan@test.com",
  "age": 22
}
```

### Update User

PATCH /users/:id

```json
{
  "name": "New Razan"
}
```

---

## Running the Project

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run start:dev
```

Server URL:

```text
http://localhost:5000
```

---

## Project Structure

```text
src/
│
├── users/
│   ├── user.model.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
│
├── app.module.ts
└── main.ts
```

---

## Author

Developed as a learning project to practice NestJS fundamentals.