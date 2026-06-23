
---

# Plataforma Universitaria

**Universidad Tecnológica La Mejor**

Sistema de gestión académica, administrativa y financiera integrado en una sola plataforma web moderna.

---

## Descripción del Proyecto

**Plataforma Universitaria** es una aplicación web frontend desarrollada en React que simula los principales procesos de una universidad. Fue creada como parte del curso **Administración de Proyectos (IC-4810)** del Instituto Tecnológico de Costa Rica.

El sistema integra cinco portales especializados:

| Portal | Rol | Funcionalidades |
|--------|-----|-----------------|
| **Estudiantil** | Estudiante | Matrícula, horarios, calificaciones, estado de cuenta, historial académico |
|  **Docente** | Profesor | Gestión de cursos, registro de asistencia, calificaciones |
|  **Administrativo** | Admin | CRUD de estudiantes, docentes, cursos y períodos académicos |
| **Financiero** | Finanzas | Registro de pagos, historial de transacciones, dashboard financiero |
| **Ejecutivo** | Directivo | KPIs estratégicos, gráficas de rendimiento académico y financiero |

**Características técnicas:**
- Datos simulados (mock data) para demostración
- Persistencia en `localStorage` (los cambios persisten al recargar)
- Interfaz moderna con diseño glassmorphism (naranja + azul)
- Gráficas interactivas con Recharts
- Responsive y optimizada para dispositivos móviles

---

## ¿Por qué existe este proyecto?

Este proyecto fue desarrollado para demostrar la aplicación práctica de los conocimientos de **Administración de Proyectos** bajo la metodología PMI. Sirve como evidencia de que se pueden planificar, ejecutar y entregar soluciones tecnológicas funcionales aplicando buenas prácticas de gestión:

- **Business Case** - Justificación del proyecto
- **Project Charter** - Acta de constitución
- **Planificación completa** - Alcance, WBS, cronograma, costos, riesgos, calidad, comunicaciones
- **Ejecución** - Desarrollo funcional del frontend
- **Monitoreo y Control** - KPIs, control de cambios
- **Cierre** - Informe ejecutivo, lecciones aprendidas

---

## Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **React** | 18+ | Framework principal |
| **Vite** | 5.x | Build tool y servidor de desarrollo |
| **React Router DOM** | 6+ | Enrutamiento y navegación |
| **Tailwind CSS** | 4.x | Estilizado y diseño |
| **Recharts** | 2.x | Gráficas y visualizaciones |
| **Lucide React** | 0.x | Iconos vectoriales |
| **Context API** | N/A | Gestión de estado global |

---

## Estructura del Proyecto

```
PlataformaUniversitaria/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Layout.jsx      # Layout principal (Navbar + Sidebar + contenido)
│   │   │   ├── Navbar.jsx      # Barra superior con usuario y logout
│   │   │   └── Sidebar.jsx     # Menú lateral dinámico según rol
│   │   └── shared/
│   │       ├── Button.jsx      # Botones reutilizables
│   │       ├── Card.jsx        # Tarjetas con glassmorphism
│   │       ├── Input.jsx       # Campos de formulario
│   │       ├── Modal.jsx       # Ventanas modales
│   │       ├── Table.jsx       # Tablas con paginación
│   │       ├── Toast.jsx       # Notificaciones
│   │       └── Spinner.jsx     # Indicador de carga
│   ├── contexts/
│   │   ├── AuthContext.jsx     # Autenticación y sesión
│   │   └── DataContext.jsx     # Datos globales (CRUDs, pagos, calificaciones)
│   ├── data/
│   │   └── mockData.js         # Datos de demostración
│   ├── hooks/
│   │   └── useDocumentTitle.js # Cambia el título de la pestaña
│   ├── modules/
│   │   ├── login/
│   │   │   └── Login.jsx       # Pantalla de inicio de sesión
│   │   ├── student/            # Portal Estudiantil (7 páginas)
│   │   ├── teacher/            # Portal Docente (4 páginas)
│   │   ├── admin/              # Portal Administrativo (5 páginas)
│   │   ├── finance/            # Portal Financiero (3 páginas)
│   │   └── executive/          # Portal Ejecutivo (1 página)
│   ├── App.jsx                 # Enrutamiento principal
│   ├── main.jsx                # Punto de entrada
│   └── index.css               # Estilos globales y Tailwind
└── package.json                # Dependencias y scripts
```

---

## Cómo Ejecutar el Proyecto

### Requisitos Previos

- **Node.js** (versión 18 o superior)
- **npm** (incluido con Node.js)

### Pasos para ejecutar

```bash
# 1. Clonar el repositorio (o descargar los archivos)
git clone <url-del-repositorio>
cd PlataformaUniversitaria

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

### Acceder a la aplicación

Una vez ejecutado `npm run dev`, abre tu navegador y ve a:

```
http://127.0.0.1:5173/
```

---

## Credenciales de Prueba

Puedes iniciar sesión con cualquiera de estos 5 usuarios:

| Rol | Email | Contraseña |
|-----|-------|------------|
|Estudiante | `estudiante@utm.com` | `123456` |
| Docente | `docente@utm.com` | `123456` |
| Administrativo | `admin@utm.com` | `123456` |
|Finanzas | `finanzas@utm.com` | `123456` |
|Ejecutivo | `ejecutivo@utm.com` | `123456` |

**Nota:** Puedes usar el selector de rol en el login para pruebas más rápidas.

---

## Módulos y Funcionalidades

### Portal Estudiantil (`/student/*`)

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/student/dashboard` | Dashboard | Resumen de cursos, clases del día, estado de cuenta |
| `/student/profile` | Perfil | Datos personales del estudiante |
| `/student/enrollment` | Matrícula | Cursos disponibles y matriculados |
| `/student/schedule` | Horarios | Grilla semanal de clases |
| `/student/grades` | Calificaciones | Notas por curso y promedio general |
| `/student/account` | Estado de Cuenta | Balance y historial de pagos |
| `/student/history` | Historial Académico | Kárdex completo y GPA acumulado |

### Portal Docente (`/teacher/*`)

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/teacher/dashboard` | Dashboard | Resumen de cursos asignados |
| `/teacher/courses` | Cursos | Lista de cursos y acceso a gestión |
| `/teacher/course/:id/attendance` | Asistencia | Registro de asistencia por fecha |
| `/teacher/course/:id/grades` | Calificaciones | Registro y cálculo de notas |

### Portal Administrativo (`/admin/*`)

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/admin/dashboard` | Dashboard | KPIs globales y actividad reciente |
| `/admin/students` | Estudiantes | CRUD de estudiantes |
| `/admin/teachers` | Docentes | CRUD de docentes |
| `/admin/courses` | Cursos | CRUD de cursos |
| `/admin/periods` | Períodos | CRUD de períodos académicos |

### Portal Financiero (`/finance/*`)

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/finance/dashboard` | Dashboard | KPIs financieros y gráficas |
| `/finance/payments` | Registrar Pago | Buscar estudiante y registrar pago |
| `/finance/history` | Historial | Reporte de transacciones con filtros |

### Portal Ejecutivo (`/executive/*`)

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/executive/dashboard` | Dashboard Ejecutivo | KPIs estratégicos y gráficas de rendimiento |

---

## Sistema de Diseño

### Paleta de Colores

| Color | Uso |
|-------|-----|
| `#f97316` (Naranja) | Acciones principales, botones primarios, acentos |
| `#3b82f6` (Azul) | Acciones secundarias, estructuras, enlaces |
| `#0c1220` (Azul noche) | Fondo principal |
| `#1e2d45` (Azul oscuro) | Superficies secundarias |
| `#f1f5f9` (Blanco) | Texto principal |
| `#10b981` (Esmeralda) | Estados aprobados, pagados |
| `#f43f5e` (Rosa) | Estados reprobados, errores |

### Efectos Visuales

- **Glassmorphism:** Fondos transparentes con `backdrop-blur`
- **Tarjetas con hover:** Efecto de elevación y borde naranja
- **Gradientes:** Botones con degradado naranja → azul
- **Gráficas:** Estilo moderno con tooltips glassmorphism

---

## Pruebas Realizadas

El sistema ha sido probado manualmente cubriendo:

- **Autenticación:** 5 roles, redirección correcta, persistencia de sesión
- **Matrícula:** Control de cupos, actualización en tiempo real
- **Calificaciones:** Cálculo automático de promedios ponderados
- **Pagos:** Registro, persistencia, reflejo en estado de cuenta
- **CRUD:** Estudiantes, docentes, cursos, períodos
- **Persistencia:** Todos los cambios se guardan en `localStorage`
- **Gráficas:** Visualización correcta en ejecutivo y finanzas

---

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo (hot reload) |
| `npm run build` | Genera versión de producción en `/dist` |
| `npm run preview` | Vista previa de la versión compilada |
| `npm run lint` | Ejecuta ESLint para revisar código |

---

## Contexto Académico

Este proyecto fue desarrollado como parte del curso **IC-4810 - Administración de Proyectos** del Instituto Tecnológico de Costa Rica, I Semestre 2026.

**Equipo:**
- **Carlos José Ávalos Mendieta** (2024207640) - Project Manager
- **Santiago Espinoza Rendón** (2024156530) - Lead Developer

**Entregables asociados:**
- Business Case
- Project Charter
- Registro de Stakeholders
- Definición de Alcance
- WBS
- Cronograma (MS Project)
- Matriz RACI
- Organigrama
- Plan de Recursos
- Estimación de Costos
- Plan de Calidad
- Plan de Comunicaciones
- Plan de Gestión de Riesgos
- Registro de Riesgos
- Matriz Probabilidad e Impacto
- Plan de Adquisiciones
- KPIs del Proyecto
- Proceso de Control de Cambios
- Solicitudes de Cambio (2)
- Evaluación de Cambios
- Dashboard Ejecutivo del Proyecto
- Informe Ejecutivo
- Acta de Cierre
- Reflexiones y Recomendaciones

---

**¡Gracias por visitar la Plataforma Universitaria!** 