<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" /></a>
</p>


# Todo App - Backend

API REST para gestión de tareas (To-Do App) desarrollada con NestJS, Prisma y PostgreSQL.

## Tecnologías

- **Node.js** 20.19.4
- **NestJS** - Framework backend
- **TypeScript** - Lenguaje de programación
- **Prisma** - ORM para base de datos
- **PostgreSQL** - Base de datos
- **JWT** - Autenticación (tokens válidos por 24 horas)
- **Docker & Docker Compose** - Containerización

## Requisitos Previos

### Opción 1: Con Docker (Recomendado)
- Docker instalado
- Docker Compose instalado

### Opción 2: Sin Docker
- Node.js 20.19.4 o superior
- PostgreSQL instalado y corriendo
- npm o yarn

## Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/DPlacito/todo-app-backend.git
cd todo-app-backend
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita el archivo .env con tus valores (Ya viene configurado en Docker)

### Opción 1: Ejecución con Docker

```bash
# Iniciar (detached)
docker-compose up --build -d

# Ver logs en tiempo real
docker-compose logs -f app

# Detener los servicios
docker-compose down

# Detener y eliminar volúmenes (limpieza completa de la BD)
docker-compose down -v
```

### Opción 2: Ejecución en desarrollo (Sin Docker)

#### 1. Instalar dependencias

```bash
npm install

```

#### 2. Iniciar PostgreSQL

Importante actualizar el `DATABASE_URL` en el archivo `.env`

```bash
DATABASE_URL="postgresql://tu_usuario:tu_password@localhost:5432/nombre_db?schema=public"
```

#### 3. Ejecutar migraciones

```bash
npx prisma generate
npx prisma migrate dev
```

#### 4. Iniciar el backend

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

# Endpoints principales

## Auth
### Registrar usuario
POST /v1/register
### Iniciar sesión  
POST /v1/login  

## Tasks (requieren JWT)
Todos los endpoints requieren el header:
Authorization: Bearer <token>

### Crear una tarea
POST /v1/todo

### Actualizar una tarea
PATCH /v1/todo/update/:id

### Listado de tareas
GET /v1/todo/list

#### Query params (opcionales)

| Parámetro   | Tipo    | Descripción                          |
|------------|---------|--------------------------------------|
| page       | number  | Página a consultar (default: 1)      |
| limit      | number  | Cantidad de registros (default: 10)  |
| finalizada | boolean | Filtra por estado de la tarea        |

Ejemplo:
GET /v1/todo/list?page=1&limit=10&finalizada=false

### Obtener una tarea por ID
GET /v1/todo/list/:id

### Eliminar una tarea
DELETE /v1/todo/list/:id

**Nota: Los endpoints siguen la estructura solicitada en la prueba técnica.**