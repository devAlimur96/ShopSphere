# ShopSphere

ShopSphere is a modern full‑stack e-commerce demo built with React (Vite + TypeScript), Tailwind CSS, Node.js (Express + TypeScript), and Razorpay integration for payments. It's designed as a resume-friendly project for freshers.

Features
- Responsive product listing
- Shopping cart with local state
- Secure checkout flow (server-side Razorpay order creation stub)
- Authentication pages (UI + simple stubbed endpoints)
- Clean folder structure and README for quick setup

Tech stack
- Frontend: React, TypeScript, Vite, Tailwind CSS, Axios
- Backend: Node.js, Express, TypeScript, Razorpay

Getting started (development)

1) Clone workspace (already in this folder).

2) Server: install and run

```powershell
cd server
npm install
cp .env.example .env
# set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env if you want real Razorpay
npm run dev
```

3) Client: install and run

```powershell
cd client
npm install
npm run dev
```

4) Open the client app at the URL Vite prints (default http://localhost:5173) and the server runs on http://localhost:4000

Razorpay notes
- The server supports real Razorpay order creation if you populate `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in `server/.env`.
- Without credentials the server returns a mocked order to exercise the client flow.

Next steps
- Add persistent DB (MongoDB/Postgres)
- Add user sessions / JWT auth
- Add admin dashboard and product CRUD
