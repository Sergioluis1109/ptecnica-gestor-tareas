# 📋 Gestor de Tareas — Prueba Técnica Full Stack

**Autor:** Sergio Gómez

Aplicación Full Stack desarrollada como prueba técnica utilizando **Laravel 10 + PostgreSQL** para el backend y **Vue 3** para el frontend.
Permite crear, listar, actualizar, eliminar y gestionar tareas mediante una API REST moderna y una interfaz web clara y funcional.

---

# 🚀 Tecnologías Utilizadas

## 🔧 Backend

* Laravel 10
* PostgreSQL
* Eloquent ORM
* API REST JSON versionada
* FormRequest para validaciones
* Migraciones Laravel

## 🖥️ Frontend

* Vue 3 (Composition API)
* Axios para consumo de API
* Componentes reutilizables
* Manejo básico de estado
* CSS personalizado responsive

> Se evaluó integración con Docker y TailwindCSS. Debido a limitaciones de recursos del equipo se priorizó estabilidad funcional del proyecto.

---

# 📦 Funcionalidades Implementadas

## 🔧 Backend — Laravel + PostgreSQL

### API REST

| Método | Endpoint           | Acción           |
| ------ | ------------------ | ---------------- |
| GET    | /api/v1/tasks      | Listar tareas    |
| POST   | /api/v1/tasks      | Crear tarea      |
| PUT    | /api/v1/tasks/{id} | Actualizar tarea |
| DELETE | /api/v1/tasks/{id} | Eliminar tarea   |

### Características técnicas

✔ Validación de datos con FormRequest
✔ Uso correcto de Eloquent ORM
✔ Respuestas estructuradas en JSON
✔ PostgreSQL como base de datos principal
✔ Migraciones funcionales
✔ API versionada (`/api/v1`)

---

## 📂 Modelo Task

| Campo       | Tipo          | Descripción   |
| ----------- | ------------- | ------------- |
| id          | bigint        | Identificador |
| title       | string        | Título        |
| description | text nullable | Descripción   |
| completed   | boolean       | Estado        |
| created_at  | timestamp     | Automático    |
| updated_at  | timestamp     | Automático    |

---

## 🖥️ Frontend — Vue 3

Interfaz sencilla orientada a productividad:

✔ Crear tareas
✔ Editar tareas
✔ Eliminar tareas
✔ Marcar tareas completadas
✔ Listado dinámico desde API
✔ Filtros:

* Todas
* Pendientes
* Completadas

✔ Búsqueda por ID
✔ Validaciones básicas en formularios
✔ Mensajes temporales de éxito/error
✔ Componentes reutilizables separados

---

# ⚙️ Instalación del Proyecto

## 1️⃣ Backend (Laravel)

Abrir terminal (PowerShell o WSL):

```bash
cd ~/proyectos/gestor-tareas
composer install
cp .env.example .env
php artisan key:generate
```

Configurar PostgreSQL en `.env`:

```
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5433
DB_DATABASE=gestor_tareas
DB_USERNAME=postgres
DB_PASSWORD=postgres
```

Ejecutar migraciones:

```bash
php artisan migrate
```

Levantar servidor:

```bash
php artisan serve
```

Backend disponible en:

```
http://127.0.0.1:8000
```

---

## 2️⃣ Frontend (Vue 3)

Abrir nueva terminal:

```bash
cd ~/proyectos/gestor-tareas-frontend
npm install
npm run dev
```

Frontend disponible en:

```
http://localhost:5173
```

---

# 🐳 Docker (Opcional)

Se realizaron pruebas de integración con Docker para PostgreSQL y backend.
Debido a limitaciones de recursos del equipo se priorizó ejecución local estable.

El proyecto funciona correctamente sin Docker.

---

# 📁 Estructura del Proyecto

```
proyectos/
 ├── gestor-tareas           → Backend Laravel
 ├── gestor-tareas-frontend  → Frontend Vue 3
 └── README.md
```

---

# 🧠 Criterios Técnicos Cubiertos

✔ API REST funcional
✔ PostgreSQL integrado
✔ Laravel + Vue correctamente conectados
✔ Buenas prácticas básicas
✔ Código organizado y entendible
✔ Validaciones backend y frontend
✔ Componentización Vue

---

# 📌 Posibles Mejoras Futuras

* Autenticación de usuarios
* Implementación completa con Docker Compose
* Framework CSS profesional (Tailwind o Bootstrap)
* Tests automatizados
* Despliegue en servidor o nube

---

# 📬 Contacto

**Sergio Gómez**
Desarrollador Full Stack
Proyecto realizado como prueba técnica profesional.
