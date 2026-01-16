# 🛍️ Products CRUD – Frontend Technical Test

Este proyecto corresponde a una **prueba técnica frontend** que implementa un **CRUD completo de productos**, integrando un frontend moderno con una API REST, siguiendo buenas prácticas de arquitectura, UX y organización de código.

---

## 🧱 Stack Tecnológico

### Frontend
- **React + TypeScript**
- **Vite**
- **Tailwind CSS**
- **shadcn/ui**
- **Zustand**
- **Axios**
- **Sonner**
- **ESLint + Prettier**

### Backend
- **Hono**
- **Drizzle ORM**
- **PostgreSQL (Neon)**
- **Bun**

---

## 📦 Funcionalidades

- CRUD completo de productos
- Vista tipo **e-commerce**
- Visualización de imágenes de productos
- Buscador por **ID, nombre, descripción y categoría**
- Filtro por categoría
- Confirmación al eliminar productos
- Notificaciones visuales
- Scroll optimizado para listas grandes
- UI moderna y responsive

---
## 🧪 Testing

El proyecto incluye **pruebas unitarias** enfocadas en:

### Frontend
- Renderizado de vistas principales
- Comportamiento del store global (Zustand)
- Filtros y búsqueda de productos


#### Ejecutar tests

```bash
cd frontend
npm run test
```

> Se utiliza **Vitest** junto con **@testing-library/react** para pruebas rápidas y confiables.


## ▶️ Ejecución del Proyecto

### Frontend

```bash
cd frontend
npm install
npm run dev
```

📍 Disponible en:
`http://localhost:5173`

### Backend

```bash
cd backend
bun install
bun run db:push
bun run db:seed
bun run dev
```

📍 API:
`http://localhost:3001/api/products`

---

## 🔧 Variables de Entorno

### Backend

>Colocar URL de Neon o Superbase
```env
DATABASE_URL=postgresql://...
```

---

## 📁 Estructura del Proyecto

### Frontend

```
frontend/
 ├─ public/
 ├─ src/
 │  ├─ api/            # Llamadas HTTP al backend
 │  ├─ components/     # Componentes reutilizables UI
 │  ├─ hooks/          # Custom hooks
 │  ├─ pages/          # Vistas principales
 │  ├─ store/          # Estado global (Zustand)
 │  ├─ test/           # Archivos de pruebas
 │  ├─ App.tsx
 │  ├─ main.tsx
 │  └─ index.css
 ├─ .env
 ├─ eslint.config.js
 ├─ prettier.config.js
 ├─ index.html
 └─ vite.config.ts
```

### Backend

```
backend/
 ├─ src/
 │  ├─ db/
 │  ├─ routes/
 │  └─ index.ts
 ├─ drizzle.config.ts
 └─ package.json
```

---

## 🧠 Decisiones Técnicas

- **Zustand** para manejo de estado global simple y escalable
- **Tailwind + shadcn/ui** para consistencia visual y rapidez
- Arquitectura desacoplada frontend/backend
- UX enfocada en claridad y experiencia tipo tienda
- Código modular, tipado y mantenible

---

## 🚀 Deploy

El proyecto fue preparado para deploy en:

- **Frontend:** Vercel
- **Backend:** Cloudflare Workers

> El deploy no fue obligatorio para esta prueba técnica y no se pudo lograr
>por motivo de tiempo .

---

## 🏁 Estado del Proyecto

✅ Funcional  
✅ Completo  
✅ Documentado  
✅ Listo para producción

---

## 👤 Autor

**David Rodríguez**  
Frontend Developer  
Prueba Técnica – 2026
