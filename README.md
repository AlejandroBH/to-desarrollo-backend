# TaskFlow - Sistema de Gestión de Proyectos

![TaskFlow](https://img.shields.io/badge/TaskFlow-v1.0.0-blue)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38B2AC?logo=tailwind-css)

Sistema moderno de gestión de proyectos y tareas construido con React, TypeScript y Tailwind CSS. Diseñado con una interfaz visual atractiva y experiencia de usuario fluida.

## 🌟 Características

### ✨ Interfaz Moderna
- **Diseño Visual Atractivo**: Gradientes vibrantes, glassmorphism y animaciones suaves
- **Tema Profesional**: Paleta de colores azul-púrpura con efectos visuales premium
- **Animaciones**: Transiciones fluidas, efectos hover y animaciones de entrada
- **Responsive**: Diseño adaptable para móvil, tablet y desktop

### 🚀 Funcionalidades Principales
- **Gestión de Proyectos**: Crear, editar y eliminar proyectos
- **Sistema de Tareas**: Organización con estados (Todo, En Progreso, Revisión, Completado)
- **Dashboard**: Estadísticas en tiempo real y actividad reciente
- **Autenticación**: Sistema de login/registro con datos mock
- **Gestión de Equipos**: Agregar miembros a proyectos

### 🎨 Componentes Destacados
- **ProjectCard**: Tarjetas de proyecto con hover effects y gradientes
- **DashboardStats**: Estadísticas animadas con iconos y tendencias
- **ProjectForm**: Modal moderno con glassmorphism y validación
- **Layout**: Navbar sticky con gradientes y estados activos
- **RecentActivity**: Timeline de actividades del equipo

## 🛠️ Tecnologías

### Frontend
- **React 19.2.0**: Biblioteca de UI con hooks modernos
- **TypeScript 5.6.2**: Tipado estático para mayor seguridad
- **Vite 6.0.11**: Build tool ultrarrápido
- **React Router DOM 7.1.3**: Navegación y rutas protegidas

### Estado y Datos
- **Zustand 5.0.10**: Gestión de estado ligera y eficiente
- **Zustand Persist**: Persistencia de sesión en localStorage
- **Mock Data**: Datos de prueba para desarrollo frontend-only

### Estilos
- **Tailwind CSS 3.4.1**: Framework CSS utility-first
- **PostCSS**: Procesamiento de CSS
- **Autoprefixer**: Compatibilidad cross-browser
- **Custom Animations**: Animaciones personalizadas (blob, fadeIn, scaleIn)

### Iconos y UI
- **Lucide React 0.562.0**: Iconos SVG modernos y ligeros

### Desarrollo
- **ESLint**: Linting con TypeScript ESLint
- **Vite Plugin React**: SWC para compilación rápida

## 📦 Instalación

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/AlejandroBH/to-desarrollo-frontend.git
cd to-desarrollo-frontend
```

2. **Instalar dependencias**
```bash
cd frontend
npm install
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

## 🎯 Uso

### Credenciales de Prueba
```
Email: admin@example.com
Contraseña: admin123
```

### Flujo de Usuario

1. **Login**: Iniciar sesión con las credenciales de prueba
2. **Dashboard**: Ver estadísticas y actividad reciente
3. **Proyectos**: Explorar proyectos existentes o crear nuevos
4. **Crear Proyecto**: 
   - Click en "Nuevo Proyecto"
   - Completar formulario (nombre, descripción, miembros)
   - Guardar

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── AuthForm.tsx     # Formulario de autenticación
│   │   ├── AuthProvider.tsx # Proveedor de autenticación
│   │   ├── DashboardStats.tsx # Estadísticas del dashboard
│   │   ├── Layout.tsx       # Layout principal con navbar
│   │   ├── ProjectCard.tsx  # Tarjeta de proyecto
│   │   ├── ProjectForm.tsx  # Formulario de proyecto
│   │   ├── RecentActivity.tsx # Actividad reciente
│   │   ├── TaskBoard.tsx    # Tablero Kanban
│   │   └── TaskColumn.tsx   # Columna de tareas
│   │
│   ├── pages/               # Páginas de la aplicación
│   │   ├── dashboard.tsx    # Panel de control
│   │   ├── Login.tsx        # Página de login
│   │   ├── Register.tsx     # Página de registro
│   │   └── Projects.tsx     # Lista de proyectos
│   │
│   ├── stores/              # Estado global (Zustand)
│   │   ├── authStore.ts     # Estado de autenticación
│   │   ├── projectStore.ts  # Estado de proyectos
│   │   └── taskStore.ts     # Estado de tareas
│   │
│   ├── data/                # Datos mock
│   │   └── mockData.ts      # Usuarios, proyectos, tareas
│   │
│   ├── styles/              # Estilos globales
│   │   └── globals.css      # CSS personalizado + Tailwind
│   │
│   ├── App.tsx              # Componente raíz con rutas
│   └── main.tsx             # Punto de entrada
│
├── public/                  # Archivos estáticos
├── index.html               # HTML base
├── vite.config.ts           # Configuración de Vite
├── tailwind.config.js       # Configuración de Tailwind
├── tsconfig.json            # Configuración de TypeScript
└── package.json             # Dependencias y scripts
```

## 🎨 Sistema de Diseño

### Paleta de Colores
- **Primario**: Azul (#3b82f6) → Púrpura (#8b5cf6)
- **Secundario**: Rosa (#ec4899)
- **Éxito**: Verde (#10b981)
- **Advertencia**: Ámbar (#f59e0b)
- **Error**: Rojo (#ef4444)

### Gradientes
- **Primary**: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- **Secondary**: `linear-gradient(135deg, #f093fb 0%, #f5576c 100%)`
- **Success**: `linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)`

### Animaciones
- **fadeIn**: Entrada con fade y desplazamiento vertical
- **slideIn**: Entrada lateral
- **scaleIn**: Entrada con escala
- **blob**: Animación orgánica para fondos (7s loop)

### Tipografía
- **Fuente**: Inter (Google Fonts)
- **Headings**: Font-weight 700, letter-spacing -0.025em
- **Body**: Line-height 1.6

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Construye para producción
npm run preview      # Preview de build de producción

# Calidad de Código
npm run lint         # Ejecuta ESLint
```

## 🌐 Modo Frontend-Only

El proyecto está configurado para funcionar completamente sin backend:

- **Datos Mock**: Usuarios, proyectos y tareas predefinidos
- **Autenticación Simulada**: Login/registro con delays simulados
- **Persistencia Local**: Sesión guardada en localStorage
- **CRUD Simulado**: Operaciones con delays de red simulados

### Datos de Prueba

**Usuarios:**
- Usuario Admin (admin@example.com)
- Juan Pérez (juan@example.com)
- María García (maria@example.com)
- Carlos López (carlos@example.com)

**Proyectos:**
- Rediseño de Sitio Web
- Desarrollo de App Móvil
- Integración de APIs
- Migración de Base de Datos

## 🚀 Próximas Mejoras

- [ ] Integración con backend real
- [ ] Drag & drop para tareas
- [ ] Modo oscuro

## 📝 Licencia

Este proyecto es parte de un proyecto académico para Talento Digital.

## 👨‍💻 Autor

**Alejandro BH**
- GitHub: [@AlejandroBH](https://github.com/AlejandroBH)
- Proyecto: Desarrollo Frontend - Talento Digital

## 🙏 Agradecimientos

- Talento Digital por la formación
- Comunidad de React y TypeScript
- Lucide Icons por los iconos
- Tailwind CSS por el framework

---

**Hecho con ❤️ para la gestión de proyectos**
