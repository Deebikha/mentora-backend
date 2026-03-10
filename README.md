# Mentora Backend

## Overview

This project is the backend API for **Mentora**, a platform where mentors can create lessons and sessions while parents manage students and book those sessions.

The backend handles authentication, role-based access control, lesson management, student management, and an AI feature that summarizes lesson content.

---

## Tech Stack

This project is built using the following technologies:

- Node.js – JavaScript runtime  
- Express.js – Backend web framework  
- PostgreSQL – Relational database  
- Prisma ORM – Database toolkit  
- JWT (JSON Web Tokens) – Authentication  
- Hugging Face API – AI text summarization  
- Express Rate Limit – Protects the AI endpoint from abuse  

---

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd mentora-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file

Add the following environment variables:

```env
PORT=5000
DATABASE_URL="postgresql://postgres:password@localhost:5432/mentora"
JWT_SECRET=your_jwt_secret
HUGGINGFACE_API_KEY=your_api_key
HUGGINGFACE_MODEL_URL=https://router.huggingface.co/hf-inference/models/facebook/bart-large-cnn
```

---

## Running the Server

Start the development server:

```bash
npx nodemon src/server.js
```

If everything is configured correctly, you should see:

```
Database connected successfully
Server running on port 5000
```

---

## API Endpoints

### Authentication

```
POST /auth/register
POST /auth/login
GET  /auth/me
```

---

### Students (Parent Only)

Parents can create and manage their own students.

```
POST /students/create
GET  /students
GET  /students/:id
```

Parents can only access students that belong to them.

---

### Lessons (Mentor Only)

Mentors are responsible for creating lessons.

```
POST /lessons/create
GET  /lessons
GET  /lessons/:id
```

---

### Sessions

Sessions represent scheduled lesson times.

```
POST   /sessions/create
GET    /sessions
GET    /sessions/lesson/:lessonId
DELETE /sessions/:id
```

---

### Bookings

Parents can book sessions for their students.

```
POST   /bookings/create
GET    /bookings
DELETE /bookings/:id
```

---

### Dashboard

Provides an overview of a parent’s activity.

```
GET /dashboard/:parentId
```

---

### AI Feature

Mentora includes an AI endpoint that summarizes lesson text using the Hugging Face API.

```
POST /llm/summarize
```

---

## Security Features

The backend includes several security measures:

- JWT authentication for protected routes  
- Role-based access control for mentors and parents  
- Parent data isolation (parents only see their own students)  
- Rate limiting on AI endpoints to prevent abuse  
- Input validation for incoming requests  

---

## Database

This project uses **Prisma** for database schema management.

Run database migrations:

```bash
npx prisma migrate dev
```

Open Prisma Studio:

```bash
npx prisma studio
```

---

## Testing

The API can be tested using:

- Postman  
- Thunder Client  
- Curl  

Most protected routes require a JWT token in the request header:

```
Authorization: Bearer <token>
```

---

## Author

Developed by **Deebikha M**

This project was built as a backend practice project to demonstrate skills in:

- API development with Node.js and Express
- Database management with PostgreSQL and Prisma
- Authentication using JWT
- Role-based access control
- Integration with external AI APIs (Hugging Face)