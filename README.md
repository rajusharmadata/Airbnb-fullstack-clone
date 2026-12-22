# Airbnb Full-Stack Clone

A full-stack Airbnb-style web application clone with a separate React client and a Node.js/Express server, built for learning end-to-end web development.

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express, TypeScript (ts-node-dev)
- **Database:** MongoDB with Mongoose
- **Auth:** JWT (jsonwebtoken), bcryptjs

## 📁 Project Structure

```text
Client/   # React + Vite frontend
Server/   # Express + TypeScript API
```

## 🚀 Getting Started

```bash
# Backend
cd Server && npm install && npm run dev

# Frontend (new terminal)
cd Client && npm install && npm run dev
```

> Copy `Server/.env.example` to `Server/.env` and fill `MONGODB_URL` / `JWT_SECRET`.
> Without MongoDB the API still starts and serves clearly-labelled sample listings,
> and the client falls back to the same samples if the API is unreachable — so a
> fresh clone shows content immediately. Auth (register/login) needs MongoDB + `JWT_SECRET`.

## API
- `GET /api/health` · `GET /api/listings` · `GET /api/listings/:id` · `POST /api/listings/create`
- `POST /api/users/register` · `POST /api/users/login`

## Deploy
- Client: Vercel, root directory `Client`, framework Vite, env `VITE_API_URL` = deployed API URL + `/api`.
- Server: Render via `render.yaml` (Docker, `Server/Dockerfile`), env `MONGODB_URL`, `JWT_SECRET`.

## 👤 Author

**Raju Sharma** — B.Tech CSE '27, Delhi, India

- LinkedIn: [linkedin.com/in/rajukumarlinkd](https://www.linkedin.com/in/rajukumarlinkd)
- Portfolio: [devraju.netlify.app](https://devraju.netlify.app)
- GitHub: [@rajusharmadata](https://github.com/rajusharmadata)
