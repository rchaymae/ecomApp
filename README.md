# ecomApp
Full Stack E-commerce application built with Spring Boot, React, PostgreSQL, Docker, and AWS.

## E-commerce mini app (React + Spring Boot)

### Stack
- **Backend**: Spring Boot REST API, Spring Security, JWT, JPA (H2 in-memory DB)
- **Frontend**: React (Vite), React Router, Axios, Tailwind (clean UI)

### Features
- **Auth**: Register + Login using JWT (Role: `USER`, `ADMIN`)
- **CRUD**: Products (admin can create/update/delete; anyone can list/view)
- **Orders**: Create order (authenticated) + view own orders

---

## Run the backend

### Prereqs
- **Java 17+**
- **Maven** (`mvn -v`)

### Start
```bash
cd backend
mvn spring-boot:run
```

Backend runs at `http://localhost:8080`.

H2 Console: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:ecomdb`
- User: `sa`
- Password: (blank)

---

## Run the frontend

### Prereqs
- **Node 18+**

### Start
```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

The API base URL defaults to `http://localhost:8080`; override it with `VITE_API_URL` (e.g. `VITE_API_URL=http://localhost:8103 npm run dev`).

---

## Demo accounts
- **Admin**: `admin@demo.com` / `admin123`
- **User**: register any email + password (min 6 chars)

## Seeded demo products
- On first backend start (empty DB), the app auto-creates a small catalog of women’s t‑shirt products.

## API endpoints (quick)
- **POST** `/api/auth/register` → `{ email, password }` → `{ accessToken, tokenType }`
- **POST** `/api/auth/login` → `{ email, password }` → `{ accessToken, tokenType }`
- **GET** `/api/products` (public)
- **POST/PUT/DELETE** `/api/products` (admin only; `Authorization: Bearer <token>`)
- **GET/POST** `/api/orders` (auth required; order `total` is computed server-side)
