# TaskFlow - API REST de Gestión de Proyectos

![TaskFlow](https://img.shields.io/badge/TaskFlow-v1.0.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?logo=node.js)
![Express](https://img.shields.io/badge/Express-5.2.1-000000?logo=express)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql)
![TypeORM](https://img.shields.io/badge/TypeORM-0.3.28-FE0803?logo=typeorm)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)

API REST moderna para gestión de proyectos y tareas construida con Node.js, Express, TypeScript y PostgreSQL. Diseñada con arquitectura escalable, TypeORM y mejores prácticas de seguridad. Incluye Docker Compose para desarrollo local.

## 🌟 Características

### ✨ Arquitectura Robusta
- **API RESTful**: Endpoints bien estructurados siguiendo convenciones REST
- **Arquitectura MVC**: Separación clara de responsabilidades (Modelos, Controladores, Rutas)
- **Middleware Personalizado**: Autenticación, validación y manejo de errores centralizado
- **Seguridad**: Implementación de CORS, helmet, rate limiting y sanitización de datos

### 🚀 Funcionalidades Principales
- **Gestión de Proyectos**: CRUD completo de proyectos con validaciones
- **Sistema de Tareas**: Organización con estados y asignación de responsables
- **Dashboard**: Endpoints para estadísticas y métricas en tiempo real
- **Autenticación JWT**: Sistema seguro de registro, login y gestión de sesiones
- **Gestión de Equipos**: Asignación de miembros a proyectos con roles

### 🎨 Endpoints Destacados
- **POST /api/auth/register**: Registro de usuarios con hash de contraseñas
- **POST /api/auth/login**: Autenticación con tokens JWT
- **GET /api/projects**: Listado de proyectos con paginación y filtros
- **POST /api/projects**: Creación de proyectos con validación

## 🛠️ Tecnologías

### Backend
- **Node.js 20.x**: Runtime de JavaScript del lado del servidor
- **Express 5.2.1**: Framework web minimalista y flexible
- **TypeScript 5.9.3**: Tipado estático para mayor seguridad y productividad
- **Nodemon**: Hot reload durante desarrollo

### Base de Datos
- **PostgreSQL 16**: Base de datos relacional robusta y escalable
- **TypeORM 0.3.28**: ORM para TypeScript con soporte de migraciones
- **Docker Compose**: Contenedor de PostgreSQL para desarrollo local
- **pg**: Driver nativo de PostgreSQL para Node.js

### Autenticación y Seguridad
- **JWT (jsonwebtoken)**: Tokens para autenticación stateless
- **bcryptjs**: Hash seguro de contraseñas
- **Helmet**: Headers de seguridad HTTP
- **CORS**: Control de acceso entre orígenes
- **express-rate-limit**: Protección contra ataques de fuerza bruta

### Validación y Sanitización
- **express-validator**: Validación de datos de entrada
- **Joi**: Esquemas de validación alternativos
- **Validación de tipos**: TypeScript para prevención de errores en tiempo de compilación

### Desarrollo y DevOps
- **Docker & Docker Compose**: Contenedores para desarrollo y producción
- **ESLint**: Linting para código TypeScript consistente
- **Jest**: Framework de testing unitario e integración
- **Supertest**: Testing de endpoints HTTP
- **dotenv**: Gestión de variables de entorno
- **Winston**: Sistema de logging profesional

## 📦 Instalación

### Prerrequisitos
- Node.js 18+ 
- Docker y Docker Compose (recomendado)
- npm o yarn

**Nota:** Si usas Docker Compose, no necesitas instalar PostgreSQL localmente.

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/AlejandroBH/to-desarrollo-backend.git
cd to-desarrollo-backend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
# Editar .env con tus configuraciones
```

4. **Levantar base de datos con Docker Compose**
*(Ejecutar desde la raíz del proyecto `to-desarrollo-backend`)*
```bash
docker-compose up -d
```

5. **Ejecutar migraciones de base de datos**
```bash
cd backend
npm run db:migrate
```

6. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

## 🎯 Uso

### Variables de Entorno
```env
# Servidor
PORT=5000
NODE_ENV=development

# Base de Datos PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=desarrollo_backend

# JWT
JWT_SECRET=tu_secreto_super_seguro_cambialo_en_produccion
JWT_EXPIRE=7d
```

### Endpoints Principales

1. **Autenticación**
   - POST `/api/auth/register` - Registrar usuario
   - POST `/api/auth/login` - Iniciar sesión

2. **Proyectos**
   - GET `/api/projects` - Listar proyectos
   - POST `/api/projects` - Crear proyecto
   - GET `/api/projects/:id` - Obtener proyecto
   - PUT `/api/projects/:id` - Actualizar proyecto
   - DELETE `/api/projects/:id` - Eliminar proyecto

3. **Tareas**
   - GET `/api/tasks/project/:projectId` - Listar tareas
   - POST `/api/tasks` - Crear tarea
   - PUT `/api/tasks/:id` - Actualizar tarea
   - DELETE `/api/tasks/:id` - Eliminar tarea

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── controllers/         # Controladores de lógica de negocio
│   │   ├── authController.js    # Autenticación y usuarios
│   │   ├── projectController.js # Gestión de proyectos
│   │   ├── taskController.js    # Gestión de tareas
│   │   └── dashboardController.js # Estadísticas
│   │
│   ├── entities/            # Entidades de TypeORM
│   │   ├── User.ts          # Entidad de usuario
│   │   ├── Project.ts       # Entidad de proyecto
│   │   └── Task.ts          # Entidad de tarea
│   │
│   ├── routes/              # Definición de rutas
│   │   ├── authRoutes.ts    # Rutas de autenticación
│   │   ├── projectRoutes.ts # Rutas de proyectos
│   │   ├── taskRoutes.ts    # Rutas de tareas
│   │   └── dashboardRoutes.ts # Rutas de dashboard
│   │
│   ├── middleware/          # Middleware personalizado
│   │   ├── auth.ts          # Verificación de JWT
│   │   ├── errorHandler.ts  # Manejo de errores
│   │   ├── validator.ts     # Validaciones
│   │   └── rateLimiter.ts   # Rate limiting
│   │
│   ├── config/              # Configuraciones
│   │   ├── database.ts      # Conexión a PostgreSQL con TypeORM
│   │   ├── ormconfig.ts     # Configuración de TypeORM
│   │   └── constants.ts     # Constantes de la aplicación
│   │
│   ├── utils/               # Utilidades
│   │   ├── ApiError.ts      # Clase de errores personalizados
│   │   ├── asyncHandler.ts  # Wrapper para async/await
│   │   └── logger.ts        # Sistema de logs con Winston
│   │
│   ├── migrations/          # Migraciones de base de datos
│   │
│   ├── services/            # Servicios de lógica de negocio
│   │   ├── authService.ts   # Servicios de autenticación
│   │   └── projectService.ts # Servicios de proyectos
│   │
│   ├── validators/          # Validaciones de entrada (Joi)
│   │   ├── authValidators.ts # Validadores de auth
│   │   └── projectValidators.ts # Validadores de proyectos
│   │
│   ├── app.ts               # (Eliminado, integrado en index.ts)
│   └── index.ts             # Punto de entrada y configuración de Express
│
├── tests/                   # Tests unitarios e integración
├── .env.example             # Ejemplo de variables de entorno
├── .eslintrc.js             # Configuración de ESLint
├── tsconfig.json            # Configuración de TypeScript
├── .gitignore               # Archivos ignorados por Git
└── package.json             # Dependencias y scripts
```
```
docker-compose.yml           # Configuración de Docker (en raíz del proyecto)
```

## 🎨 Entidades de Base de Datos (TypeORM)

### User (Usuario)
```typescript
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  password: string; // hasheado con bcrypt

  @Column({ type: 'enum', enum: ['admin', 'user'], default: 'user' })
  role: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### Project (Proyecto)
```typescript
@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'owner_id' })
  owner: User;

  @ManyToMany(() => User)
  @JoinTable({ name: 'project_members' })
  members: User[];

  @Column({ type: 'enum', enum: ['active', 'completed', 'archived'], default: 'active' })
  status: string;

  @Column({ type: 'enum', enum: ['low', 'medium', 'high'], default: 'medium' })
  priority: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### Task (Tarea)
```typescript
@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 200 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @ManyToOne(() => Project, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'assigned_to' })
  assignedTo: User;

  @Column({ type: 'enum', enum: ['todo', 'in-progress', 'review', 'done'], default: 'todo' })
  status: string;

  @Column({ type: 'enum', enum: ['low', 'medium', 'high'], default: 'medium' })
  priority: string;

  @Column({ type: 'timestamp', nullable: true })
  dueDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

## 🔧 Scripts Disponibles

```bash
# Docker
docker-compose up -d      # Levantar PostgreSQL en Docker
docker-compose down       # Detener contenedores
docker-compose logs -f    # Ver logs de contenedores

# Desarrollo
npm run dev               # Inicia servidor con nodemon y TypeScript

# Producción
npm run build             # Compila TypeScript a JavaScript
npm start                 # Inicia servidor de producción

# Base de Datos (TypeORM)
npm run db:migrate        # Ejecutar migraciones pendientes
npm run db:generate -- -n <nombre> # Generar nueva migración basada en cambios de entidades
npm run db:revert         # Revertir última migración

# Calidad de Código
npm run lint              # Ejecuta ESLint
npm run lint:fix          # Corrige errores de ESLint automáticamente

# Testing
npm test                  # Ejecuta tests con Jest
npm run test:coverage     # Tests con reporte de cobertura
```

## 🌐 Características de Seguridad

La API implementa múltiples capas de seguridad:

- **Autenticación JWT**: Tokens firmados con expiración configurable
- **Hash de Contraseñas**: bcrypt con salt rounds configurables
- **Rate Limiting**: Límite de peticiones por IP
- **Sanitización**: Prevención de inyección SQL con TypeORM y validación de tipos
- **CORS Configurado**: Control de orígenes permitidos
- **Headers de Seguridad**: Helmet para headers HTTP seguros
- **Validación de Entrada**: Validación exhaustiva con express-validator

### Ejemplo de Autenticación

**Registro:**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "Password123!"
}
```

**Login:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "Password123!"
}
```

**Respuesta:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

## 🐳 Docker Compose

El proyecto incluye configuración de Docker Compose para levantar PostgreSQL fácilmente:

```yaml
services:
  postgres:
    image: postgres:16-alpine
    container_name: desarrollo-backend-db
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: desarrollo_backend
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
```

**Comandos útiles:**
```bash
# Iniciar base de datos
docker-compose up -d

# Ver logs
docker-compose logs -f postgres

# Conectar a PostgreSQL
docker exec -it desarrollo-backend-db psql -U postgres -d desarrollo_backend

# Detener y eliminar contenedores
docker-compose down

# Detener y eliminar volúmenes (CUIDADO: borra todos los datos)
docker-compose down -v
```

## 📝 Licencia

Este proyecto es parte de un proyecto académico para Talento Digital.

## 👨‍💻 Autor

**Alejandro BH**
- GitHub: [@AlejandroBH](https://github.com/AlejandroBH)
- Proyecto: Desarrollo Backend - Talento Digital

## 🙏 Agradecimientos

- Talento Digital por la formación
- Comunidad de Node.js, Express y TypeScript
- PostgreSQL y TypeORM por la excelente documentación
- Docker por facilitar el desarrollo local
- Comunidad open source por las librerías utilizadas

---

**Hecho con ❤️ para la gestión de proyectos**
