#  Dockerized URL Shortener (Full-Stack Project)

![Architecture Diagram](docs/archi.png)

A **production-style, multi-service Docker application** built to deeply understand **Docker, Docker Compose, container networking, and service orchestration**.

This project is intentionally simple in features but **strong in architecture**, focusing on how real-world systems are built and deployed using Docker.

---

##  Project Overview

This is a **URL Shortener platform** with:

- A **React + Vite frontend**
- A **NestJS backend**
- **MongoDB** for persistent storage
- **Redis** for caching
- All services **containerized and orchestrated using Docker Compose**

The goal of this project is **learning Docker properly**, not just writing application code.

---

## ️ Architecture

The application consists of **4 independent services** running in a single Docker network.

### High-Level Architecture

- Browser → Frontend (Nginx)
- Frontend → Backend (REST APIs)
- Backend → MongoDB (database)
- Backend → Redis (cache)

> All containers communicate using **Docker service names**, not `localhost`.

---

##  Request Flow

1. User opens the frontend in the browser (`localhost:8080`)
2. Frontend sends API requests to backend (`localhost:3000`)
3. Backend:
   - Stores URLs in MongoDB
   - Uses Redis to cache frequently accessed URLs
4. Redirect requests are served quickly from Redis cache when available

---

##  Services & Tech Stack

| Service   | Technology |
|----------|------------|
| Frontend | Vite + React + Nginx |
| Backend  | NestJS (Node.js) |
| Database | MongoDB |
| Cache    | Redis |
| DevOps   | Docker, Docker Compose |

---

##  Docker & DevOps Concepts Covered

- Multi-stage Docker builds
- Docker networking & service discovery
- Environment variables (build-time vs runtime)
- Docker volumes for persistence
- Redis caching strategy
- CORS handling
- Containerized frontend & backend
- Orchestration using Docker Compose

---

##  Project Structure
docker-url-shortener/
├── frontend/
│ ├── Dockerfile
│ ├── .dockerignore
│ ├── src/
│ └── .env.example
│
├── backend/
│ ├── Dockerfile
│ ├── .dockerignore
│ ├── src/
│ └── .env.example
│
├── docker-compose.yml
├── docs/
│ └── architecture.png
│
├── README.md
└── .gitignore


---

##  How to Run the Project

### Prerequisites

- Docker
- Docker Compose

### Run everything with one command

```bash
docker compose up --build
```
### Access the Application
- Frontend: http://localhost:8080
- Backend API: http://localhost:3000

### Key learnings
- Container do not use localhost to talk to each others
- Frontend env vars ≠ backend env vars
- Redis is a cache, not a database
- Docker compose simplifies complex multiservice systems

