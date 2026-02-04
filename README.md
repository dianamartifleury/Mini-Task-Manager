# 📝 Mini Task Manager

Mini aplicación de gestión de tareas (CRUD) desarrollada con **Angular** en el frontend y **Node.js + Express + SQLite** en el backend.

Permite crear, listar, actualizar y eliminar tareas de forma sencilla.

---

## 🚀 Tecnologías utilizadas

### Frontend
- Angular (standalone components)
- TypeScript
- Angular Router
- Angular Forms
- HttpClient

### Backend
- Node.js
- Express
- SQLite3
- CORS

---

## 📦 Funcionalidades

- ✅ Listar tareas
- ➕ Crear nuevas tareas
- ☑️ Marcar tareas como completadas
- ❌ Eliminar tareas
- 🔒 Validación básica en backend (no se permiten tareas vacías)

---

## 🗂️ Estructura del proyecto

Mini-Task-Manager/
├── backend/
│ ├── index.js
│ ├── tasks.db
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── app/
│ │ │ ├── tasks/
│ │ │ ├── services/
│ │ │ └── models/
│ │ └── main.ts
│ └── angular.json
│
└── README.md

---

## ⚙️ Instalación y ejecución

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/mini-task-manager.git
cd mini-task-manager
2️⃣ Backend
cd backend
npm install
node index.js


El backend se ejecuta en:

http://localhost:3000

3️⃣ Frontend
cd frontend
npm install
ng serve

La base de datos SQLite se crea automáticamente al iniciar el servidor.

La aplicación estará disponible en:

http://localhost:4200

🔗 Endpoints de la API
Método	Endpoint	Descripción
GET	/tasks	Obtener todas las tareas
POST	/tasks	Crear una nueva tarea
PUT	/tasks/:id	Actualizar una tarea
DELETE	/tasks/:id	Eliminar una tarea
🧠 Notas técnicas

El frontend consume la API mediante HttpClient

La validación principal se realiza en el backend

Arquitectura simple pensada para aprendizaje

Uso de componentes standalone en Angular

📌 Mejoras futuras

✨ Mensajes de error más amigables

🎨 Mejorar estilos (CSS)

🔐 Persistencia con autenticación

🧪 Tests unitarios

👩‍💻 Autora

Diana Marti Fleury

Pequeño proyecto  personal de aprendizaje con Angular + Node.js