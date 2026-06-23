# ✅ CHECKLIST COMPLETO - PLATAFORMA UNIVERSITARIA

Aquí tienes el checklist de **TODO** lo que debes revisar y probar, con los problemas que ya detectaste y lo que debería funcionar.

---

## 📋 PARTE 1: COBERTURA DEL ALCANCE (Front-End)

### ¿Qué tan complejo debe ser?

| Aspecto | Nivel Requerido | Explicación |
|---------|-----------------|-------------|
| **Validaciones de campos** | ✅ Mínimo: campos obligatorios, formatos básicos | No necesitas validaciones avanzadas (ej. expresiones regulares complejas), pero sí: campos vacíos, números negativos, selecciones inválidas |
| **Mensajes al usuario** | ✅ Mínimo: Toast/notificaciones para acciones importantes | Matrícula, guardar calificaciones, registrar pagos, eliminar registros. No necesitas mensajes para cada interacción |
| **Navegación** | ✅ Completamente funcional | Todas las rutas deben llevar a donde dicen. Los botones deben navegar correctamente |
| **Datos mock** | ✅ Suficientes para demostrar todas las funcionalidades | Mínimo 5 estudiantes, 5 cursos, 3 períodos, 10 transacciones |
| **Persistencia** | ✅ LocalStorage | Los cambios (matrícula, pagos, calificaciones) deben persistir al recargar |

---

## 🔍 PARTE 2: CHECKLIST DE REVISIÓN POR MÓDULO

### 1. Login / Autenticación

| # | Prueba | Estado |
|---|--------|--------|
| 1.1 | Los 5 usuarios inician sesión correctamente | Si |
| 1.2 | Redirección al dashboard correcto según rol | Si |
| 1.3 | Cerrar sesión funciona y redirige al login | Si |
| 1.4 | La sesión persiste al recargar la página | Si |

---

### 2. Portal Estudiantil

| # | Prueba | Estado |
|---|--------|--------|
| **Dashboard** | | |
| 2.1 | Muestra el nombre del estudiante correcto | Si |
| 2.2 | Resumen de cursos actuales visible | Si |
| 2.3 | Próximas clases del día se muestran | Si |
| | | |
| **Perfil** | | |
| 2.4 | Muestra todos los datos personales del estudiante | Si |
| | | |
| **Matrícula** | | |
| 2.5 | Lista de cursos disponibles se muestra | Si |
| 2.6 | Cupos disponibles se actualizan al matricular | Si |
| 2.7 | Curso matriculado aparece en "Matriculados" | Si |
| 2.8 | No permite matricular si cupo es 0 | Si |
| 2.9 | No permite matricular si ya está matriculado | Si |
| 2.10 | Confirmación (Toast) al matricular | Si |
| | | |
| **Horarios** | | |
| 2.11 | Grilla semanal muestra cursos matriculados | Si |
| 2.12 | Día actual está resaltado | Si |
| 2.13 | Al matricular un curso, el horario se actualiza | Si |
| | | |
| **Calificaciones** | ⚠️ **PROBLEMAS DETECTADOS** | |
| 2.14 | Columna "Créditos" debe existir y estar poblada | **FALLA** |
| 2.15 | La tabla debe estar alineada correctamente (no corrida) | **FALLA** |
| 2.16 | Las notas parciales deben tener valores numéricos | Si |
| 2.17 | La nota final debe ser el promedio ponderado correcto | Si |
| 2.18 | El estado "Aprobado/Reprobado" debe ser correcto (≥70 = Aprobado) | Si |
| 2.19 | El promedio general debe calcularse correctamente | Si |
| 2.20 | Cursos con "Pendiente" no deben tener nota final | Si |
| | | |
| **Estado de Cuenta** | | |
| 2.21 | Resumen de balance (pagado/adeudado) correcto | Si |
| 2.22 | Historial de transacciones se muestra | Si |
| 2.23 | Botón "Simular Pago" funciona y actualiza el balance | Si |
| | | |
| **Historial Académico** | | |
| 2.24 | Lista de todos los cursos cursados se muestra | Si
| 2.25 | Créditos aprobados suman correctamente | Si
| 2.26 | Promedio acumulado (GPA) es correcto | Si

---

### 3. Portal Docente

| # | Prueba | Estado |
|---|--------|--------|
| **Dashboard** | | |
| 3.1 | Resumen de cursos asignados se muestra | sI |
| 3.2 | Cantidad de estudiantes por curso es correcta | sI |
| | | |
| **Gestión de Cursos** | | |
| 3.3 | Lista de cursos asignados al docente se muestra | sI |
| 3.4 | Botón "Ver Curso" existe para cada curso | No |
| 3.5 | **Botón de Asistencia** navega a `/teacher/course/:id/attendance` |  **FALLA** y lleva al dashboard|
| 3.6 | **Botón de Calificaciones** navega a `/teacher/course/:id/grades` | **FALLA** y lleva al dashboard|
| | | |
| **Registro de Asistencia** | | |
| 3.7 | Lista de estudiantes del curso se muestra | No |
| 3.8 | Selector de fecha funciona | No |
| 3.9 | Botones "Presente", "Ausente", "Justificado" cambian estado | No |
| 3.10 | Guardar asistencia confirma con Toast | No |
| 3.11 | Al recargar, la asistencia persiste | No |
| | | |
| **Registro de Calificaciones** | | |
| 3.12 | Lista de estudiantes se muestra | No |
| 3.13 | Campos de notas (Parcial 1, 2, Final) son editables | No |
| 3.14 | Nota final se calcula automáticamente con ponderación correcta | No |
| 3.15 | Estado (Aprobado/Reprobado) se actualiza automáticamente | No |
| 3.16 | Guardar calificaciones confirma con Toast | No |
| 3.17 | Al recargar, las calificaciones persisten | No |
| 3.18 | No permite notas < 0 o > 100 | No |

---

### 4. Portal Administrativo

| # | Prueba | Estado |
|---|--------|--------|
| **Dashboard** | | |
| 4.1 | KPIs (estudiantes, docentes, cursos, períodos) son correctos | Si |
| 4.2 | Gráfica de distribución por carrera se muestra | Si |
| 4.3 | Actividad reciente se muestra | Si |
| | | |
| **Gestión de Estudiantes** | | |
| 4.4 | Tabla muestra todos los estudiantes | Si |
| 4.5 | Buscador filtra por nombre o ID | Si |
| 4.6 | Agregar estudiante (modal) guarda correctamente | Si |
| 4.7 | Editar estudiante (modal) guarda correctamente | Si |
| 4.8 | Eliminar estudiante pide confirmación y funciona | Si |
| 4.9 | Validación: campos obligatorios no vacíos | Si |
| 4.10 | Los cambios persisten al recargar | Si |
| | | |
| **Gestión de Docentes** | | |
| 4.11 | CRUD completo funciona (igual que estudiantes) | ⬜ |
| | | |
| **Gestión de Cursos** | | |
| 4.12 | CRUD completo funciona (igual que estudiantes) | ⬜ |
| | | |
| **Gestión de Períodos** | | |
| 4.13 | CRUD completo funciona | ⬜ |
| 4.14 | Botón Activar/Desactivar período funciona | ⬜ |
| 4.15 | No permite activar un período con fechas inválidas | ⬜ |

---

### 5. Portal Financiero

| # | Prueba | Estado |
|---|--------|--------|
| **Dashboard** | | |
| 5.1 | KPIs financieros (ingresos, pendientes, morosidad) correctos | ⬜ |
| 5.2 | Gráfica de ingresos por período se muestra | ⬜ |
| 5.3 | Transacciones recientes se muestran | ⬜ |
| | | |
| **Registrar Pago** | | |
| 5.4 | Buscador de estudiante por nombre o ID funciona | ⬜ |
| 5.5 | Al seleccionar, muestra información del estudiante | ⬜ |
| 5.6 | Estado de cuenta del estudiante se muestra | ⬜ |
| 5.7 | Modal de pago tiene campos: monto, método, concepto | ⬜ |
| 5.8 | **VALIDACIÓN:** El concepto debe ser un SELECT (no texto libre) | ⬜ **FALLA** |
| 5.9 | **VALIDACIÓN:** Método de pago debe ser SELECT (no texto libre) | ⬜ |
| 5.10 | Confirmación de pago con Toast | ⬜ |
| 5.11 | El balance del estudiante se actualiza | ⬜ |
| 5.12 | La transacción aparece en el historial | ⬜ |
| 5.13 | El pago se refleja en el Portal Estudiantil (Estado de Cuenta) | ⬜ |
| | | |
| **Historial de Pagos** | | |
| 5.14 | Tabla muestra todos los pagos | ⬜ |
| 5.15 | Filtros por estudiante, fecha y concepto funcionan | ⬜ |
| 5.16 | Paginación funciona | ⬜ |

---

### 6. Portal Ejecutivo

| # | Prueba | Estado |
|---|--------|--------|
| 6.1 | KPIs estratégicos se muestran correctamente | ⬜ |
| 6.2 | Gráfica de tendencia mensual de estudiantes (líneas) | ⬜ |
| 6.3 | Gráfica de ingresos por período (barras) | ⬜ |
| 6.4 | Gráfica de distribución por carrera (pastel) | ⬜ |
| 6.5 | Todos los datos son consistentes con otros módulos | ⬜ |

---

## 🧩 PARTE 3: VALIDACIONES REQUERIDAS

| # | Validación | Aplica a |
|---|------------|----------|
| 7.1 | Campos numéricos (notas, montos) solo aceptan números | Calificaciones, Pagos |
| 7.2 | Notas ≥ 0 y ≤ 100 | Calificaciones |
| 7.3 | Montos ≥ 0 | Pagos |
| 7.4 | Campos obligatorios no vacíos | Todos los formularios |
| 7.5 | Fechas válidas | Períodos |
| 7.6 | Conceptos con opciones predefinidas (SELECT, no texto libre) | Pagos |
| 7.7 | Roles: solo pueden ver su módulo | Todas las rutas |

---

## 🔧 PARTE 4: PROBLEMAS DETECTADOS (A CORREGIR)

### Prioridad Alta (Rompe funcionalidad)

| # | Problema | Módulo | Solución |
|---|----------|--------|----------|
| P1 | **Botones de Asistencia y Calificaciones** navegan a Dashboard, no a la ruta correcta | Docente | Arreglar los Links en `CourseManagement.jsx` |
| P2 | **Conceptos de pago son texto libre**, creando duplicados ("Matrícula" vs "MATRÍCULA") | Finanzas | Cambiar a `<select>` con opciones fijas |
| P3 | **Tabla de calificaciones:** columna Créditos ausente, datos corridos | Estudiante | Revisar la estructura de la tabla en `Grades.jsx` |
| P4 | **Tabla de calificaciones:** "Pendiente" mostrado como "-" en lugar de valor | Estudiante | Verificar que `finalGrade` sea `null` en el mock |

### Prioridad Media (Experiencia de usuario)

| # | Problema | Módulo | Solución |
|---|----------|--------|----------|
| P5 | No hay validación de notas > 100 o < 0 | Docente | Agregar validación en `GradeManager.jsx` |
| P6 | No hay confirmación para eliminar estudiantes/cursos | Admin | Agregar Modal de confirmación |
| P7 | No se muestra mensaje cuando no hay resultados en búsquedas | Admin, Finanzas | Agregar estado "empty" en Tablas |

### Prioridad Baja (Estética)

| # | Problema | Módulo | Solución |
|---|----------|--------|----------|
| P8 | Tabla de calificaciones visualmente corrida | Estudiante | Ajustar `grid-template-columns` o `min-width` |
| P9 | Algunos textos en español con tildes mal codificadas | Global | Revisar encoding de archivos |

---

## 📊 PARTE 5: PRUEBAS DE INTEGRACIÓN (Flujos Cruzados)

| # | Flujo | Pasos | Estado |
|---|-------|-------|--------|
| I1 | **Matrícula → Horario** | Matricular curso → verificar que aparece en horario | ⬜ |
| I2 | **Docente → Estudiante** | Docente guarda calificación → Estudiante ve actualizada | ⬜ |
| I3 | **Docente → Asistencia** | Docente registra asistencia → Persiste al recargar | ⬜ |
| I4 | **Finanzas → Estudiante** | Registrar pago → Estudiante ve actualizado en Estado de Cuenta | ⬜ |
| I5 | **Admin → Estudiante** | Crear estudiante → Aparece en lista y puede matricular | ⬜ |
| I6 | **Admin → Cursos** | Crear curso → Aparece disponible para matrícula | ⬜ |
| I7 | **Admin → Docentes** | Asignar docente a curso → Docente lo ve en su lista | ⬜ |

---

## 🔄 PARTE 6: PERSISTENCIA (LocalStorage)

| # | Prueba | Estado |
|---|--------|--------|
| 9.1 | Matrícula persiste al recargar | ⬜ |
| 9.2 | Calificaciones persisten al recargar | ⬜ |
| 9.3 | Asistencia persiste al recargar | ⬜ |
| 9.4 | Pagos persisten al recargar | ⬜ |
| 9.5 | CRUD (estudiantes, docentes, cursos, períodos) persiste al recargar | ⬜ |

---

## 📝 PARTE 7: CÓDIGO - ARCHIVOS A REVISAR

### Archivos con problemas detectados

| Archivo | Problema | Acción |
|---------|----------|--------|
| `src/modules/teacher/CourseManagement.jsx` | Botones navegan mal | Revisar `Link` `to` prop |
| `src/modules/finance/PaymentProcessor.jsx` | Conceptos son texto libre | Cambiar a `<select>` |
| `src/modules/student/Grades.jsx` | Tabla corrida, falta columna | Revisar estructura y datos |
| `src/data/mockData.js` | `finalGrade: null` para "Pendiente" | Verificar que existe |

---

## ✅ RESUMEN DE CORRECCIONES PRIORITARIAS

| # | Corrección | Urgencia | Tiempo estimado |
|---|------------|----------|-----------------|
| 1 | Arreglar navegación de botones en CourseManagement | 🔴 Alta | 5 min |
| 2 | Cambiar conceptos de pago a SELECT | 🔴 Alta | 10 min |
| 3 | Arreglar tabla de calificaciones (columnas y alineación) | 🔴 Alta | 15 min |
| 4 | Validar notas > 100 y < 0 | 🟡 Media | 10 min |
| 5 | Agregar confirmación para eliminar | 🟡 Media | 10 min |
| 6 | Agregar estado "sin resultados" en tablas | 🟢 Baja | 10 min |

**Tiempo total estimado de correcciones: ~1 hora**

---

**¿Quieres que te ayude a corregir alguno de estos problemas?**