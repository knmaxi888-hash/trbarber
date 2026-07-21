# TR Barber - Tu estilo comienza aquí

Barbería premium - Full Stack Application

## Requisitos

- Node.js 18+
- Docker (para PostgreSQL) o PostgreSQL local
- npm o yarn

## Setup Rápido

### 1. Levantar la base de datos

```bash
docker-compose up -d
```

### 2. Instalar dependencias

```bash
npm run install:all
```

### 3. Configurar variables de entorno

```bash
# Backend (ya viene configurado)
cp backend/.env backend/.env.local

# Frontend
cp frontend/.env.local frontend/.env.local
```

### 4. Ejecutar migraciones y seed

```bash
npm run db:migrate
npm run db:seed
```

### 5. Iniciar el proyecto

```bash
npm run dev
```

## URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **Admin Panel**: http://localhost:3000/admin

## Credenciales Admin

- **Email**: admin@trbarber.com
- **Password**: TRBarber2026!

## Estructura

```
trbarber/
├── backend/          Express + Prisma + PostgreSQL
│   ├── src/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   └── prisma/
├── frontend/         Next.js + TailwindCSS + Framer Motion
│   ├── src/
│   │   ├── app/
│   │   │   └── admin/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── sections/
│   │   │   └── ui/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── types/
└── docker-compose.yml
```
