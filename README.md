# Mindware POS – Showcasing Website

A fullstack Next.js app with PostgreSQL (Prisma), JWT-auth Admin panel, Three.js demo, Barba.js transitions, dynamic content, and a "Book Demo" form.

## Quick Start
1) cp .env.example .env
2) Edit DATABASE_URL / JWT_SECRET / APP_URL / WHATSAPP_PHONE
3) npm i
4) npx prisma migrate dev --name init
5) npm run seed
6) npm run dev

Open http://localhost:3000
Admin login: admin@mindware.local / Admin@12345

## Docker
docker compose up --build

## Notes
- Replace secrets in production, enable HTTPS, secure cookies.
- This demo implements CRUD for features, industries, testimonials; and persists demo requests.

## Note 

we can not give good style but give all feture and all good function
