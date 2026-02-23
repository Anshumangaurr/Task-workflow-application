# Task Management App

A scalable web application with JWT authentication, a protected dashboard, and CRUD operations for tasks. Built for the Frontend Developer Intern assignment.

## Features
- **Frontend**: Next.js 15 (App Router), TailwindCSS, React Context for Auth.
- **Backend**: Node.js, Express, Prisma ORM, SQLite.
- **Security**: JWT-based authentication, bcrypt password hashing.
- **CRUD**: Full task management (Create, Read, Update, Delete) with search functionality.
- **Responsive**: Modern UI that works on mobile and desktop.

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

1. **Backend Setup**:
   ```bash
   cd backend
   npm install
   npx prisma db push
   ```

2. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   ```

### Running the App

1. **Start Backend**:
   ```bash
   cd backend
   npm run dev # or node src/index.js
   ```

2. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## API Documentation

### Auth Endpoints
- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Login and receive a JWT.
- `GET /api/auth/profile`: Get current user info (requires JWT).
- `PUT /api/auth/profile`: Update user info (requires JWT).

### Task Endpoints
- `GET /api/tasks`: List user tasks (supports `search`, `status`, `priority` query params).
- `POST /api/tasks`: Create a new task.
- `PUT /api/tasks/:id`: Update an existing task.
- `DELETE /api/tasks/:id`: Delete a task.

---

## Production Scaling Strategy

To scale this application for production, I would implement the following:

### 1. Backend & Database
- **Database Migration**: Switch from SQLite to a managed PostgreSQL or MongoDB for better concurrency and scaling.
- **Load Balancing**: Deploy multiple backend instances behind a load balancer (e.g., Nginx, AWS ALB).
- **Caching**: Implement Redis for session caching and frequently accessed task data.
- **Microservices**: As the app grows, split the auth and task management into separate microservices.

### 2. Frontend
- **CDN**: Serve the Next.js static assets via a CDN (e.g., Cloudflare, Vercel) for faster global access.
- **State Management**: Scale from React Context to Tandstack Query (SWR) for better server-state management and caching.
- **Edge Functions**: Use Edge middleware for faster authentication checks and redirects.

### 3. Infrastructure
- **Dockerization**: Containerize both frontend and backend using Docker for consistent deployments.
- **CI/CD**: Setup GitHub Actions for automated testing and deployment.
- **Monitoring**: Integrate Sentry for error tracking and Prometheus/Grafana for performance monitoring.
