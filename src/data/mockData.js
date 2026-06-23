export const INITIAL_USERS = [
  { id: 1, email: 'estudiante@utm.com', password: '123456', role: 'student', name: 'Ana Student' },
  { id: 2, email: 'docente@utm.com', password: '123456', role: 'teacher', name: 'Carlos Teacher' },
  { id: 3, email: 'admin@utm.com', password: '123456', role: 'admin', name: 'Maria Admin' },
  { id: 4, email: 'finanzas@utm.com', password: '123456', role: 'finance', name: 'Jose Finance' },
  { id: 5, email: 'ejecutivo@utm.com', password: '123456', role: 'executive', name: 'Rosa Executive' }
];

export const INITIAL_PERIODS = [
  { id: 1, name: 'I-2026', startDate: '2026-01-15', endDate: '2026-06-30', isActive: true },
  { id: 2, name: 'II-2025', startDate: '2025-07-15', endDate: '2025-12-15', isActive: false },
  { id: 3, name: 'I-2025', startDate: '2025-01-15', endDate: '2025-06-30', isActive: false },
  { id: 4, name: 'II-2024', startDate: '2024-07-15', endDate: '2024-12-15', isActive: false }
];

export const INITIAL_TEACHERS = [
  { id: 1, name: 'Carlos Teacher', teacherId: 'TCH-001', specialty: 'Ingeniería de Software', email: 'docente@utm.com', phone: '+506 7011-1111' },
  { id: 2, name: 'Dr. Roberto Méndez', teacherId: 'TCH-002', specialty: 'Matemáticas y Física', email: 'roberto.mendez@utm.com', phone: '+506 7022-2222' },
  { id: 3, name: 'Dra. Elena Rostova', teacherId: 'TCH-003', specialty: 'Administración de Proyectos', email: 'elena.rostova@utm.com', phone: '+506 7033-3333' },
  { id: 4, name: 'MSc. Alberto Gómez', teacherId: 'TCH-004', specialty: 'Programación Orientada a Objetos', email: 'alberto.gomez@utm.com', phone: '+506 7044-4444' },
  { id: 5, name: 'Ing. Sandra López', teacherId: 'TCH-005', specialty: 'Bases de Datos', email: 'sandra.lopez@utm.com', phone: '+506 7055-5555' }
];

export const INITIAL_COURSES = [
  { id: 101, code: 'IC-4810', name: 'Administración de Proyectos', credits: 4, schedule: 'Lunes 6-9pm', weekday: 'monday', time: '18:00 - 21:00', classroom: 'A-101', teacherId: 3, periodId: 1, available: 20, enrolled: 1, students: [1] },
  { id: 102, code: 'IC-4601', name: 'Ingeniería de Software', credits: 4, schedule: 'Martes 6-9pm', weekday: 'tuesday', time: '18:00 - 21:00', classroom: 'A-102', teacherId: 1, periodId: 1, available: 15, enrolled: 1, students: [1] },
  { id: 103, code: 'MA-1002', name: 'Álgebra Lineal', credits: 3, schedule: 'Miércoles 2-5pm', weekday: 'wednesday', time: '14:00 - 17:00', classroom: 'A-201', teacherId: 2, periodId: 1, available: 25, enrolled: 1, students: [1] },
  { id: 104, code: 'PR-3001', name: 'Programación II', credits: 4, schedule: 'Viernes 2-5pm', weekday: 'friday', time: '14:00 - 17:00', classroom: 'Lab-3', teacherId: 4, periodId: 1, available: 18, enrolled: 1, students: [1] },
  { id: 105, code: 'BD-2201', name: 'Bases de Datos I', credits: 3, schedule: 'Jueves 6-9pm', weekday: 'thursday', time: '18:00 - 21:00', classroom: 'Lab-1', teacherId: 5, periodId: 1, available: 22, enrolled: 0, students: [] },
  { id: 106, code: 'IC-5000', name: 'Arquitectura de Computadores', credits: 4, schedule: 'Miércoles 6-9pm', weekday: 'wednesday', time: '18:00 - 21:00', classroom: 'A-103', teacherId: 1, periodId: 1, available: 12, enrolled: 0, students: [] },
  { id: 107, code: 'IC-3000', name: 'Estructuras de Datos', credits: 4, schedule: 'Lunes 2-5pm', weekday: 'monday', time: '14:00 - 17:00', classroom: 'Lab-2', teacherId: 4, periodId: 1, available: 10, enrolled: 0, students: [] },
  { id: 108, code: 'HU-1001', name: 'Ética Profesional', credits: 2, schedule: 'Jueves 2-5pm', weekday: 'thursday', time: '14:00 - 17:00', classroom: 'A-105', teacherId: 3, periodId: 1, available: 30, enrolled: 0, students: [] }
];

export const INITIAL_STUDENTS = [
  { id: 1, name: 'Ana Student', studentId: '20240001', career: 'Ingeniería en Computación', year: '3er año', email: 'estudiante@utm.com', phone: '+506 8888-8888', enrolledCourses: [101, 102, 103, 104, 105] },
  { id: 2, name: 'Pedro Picapiedra', studentId: '20240002', career: 'Ingeniería en Computación', year: '2do año', email: 'pedro@utm.com', phone: '+506 8888-1111', enrolledCourses: [102, 103] },
  { id: 3, name: 'Lucía Fernández', studentId: '20240003', career: 'Ingeniería Electrónica', year: '3er año', email: 'lucia@utm.com', phone: '+506 8888-2222', enrolledCourses: [103] },
  { id: 4, name: 'Mateo Sandoval', studentId: '20230045', career: 'Ingeniería Civil', year: '4to año', email: 'mateo@utm.com', phone: '+506 8888-3333', enrolledCourses: [101] },
  { id: 5, name: 'Sofía Herrera', studentId: '20250012', career: 'Ingeniería Industrial', year: '1er año', email: 'sofia@utm.com', phone: '+506 8888-4444', enrolledCourses: [] },
  { id: 6, name: 'Diego Torres', studentId: '20230089', career: 'Ingeniería Mecánica', year: '4to año', email: 'diego@utm.com', phone: '+506 8888-5555', enrolledCourses: [101, 102] },
  { id: 7, name: 'Camila Rojas', studentId: '20240102', career: 'Ingeniería en Computación', year: '2do año', email: 'camila@utm.com', phone: '+506 8888-6666', enrolledCourses: [104, 105] },
  { id: 8, name: 'Tomás Vargas', studentId: '20240143', career: 'Ingeniería Electrónica', year: '2do año', email: 'tomas@utm.com', phone: '+506 8888-7777', enrolledCourses: [102, 103, 105] },
  { id: 9, name: 'Valeria Castro', studentId: '20250210', career: 'Ingeniería Industrial', year: '1er año', email: 'valeria@utm.com', phone: '+506 8888-9999', enrolledCourses: [103] },
  { id: 10, name: 'Daniel Jiménez', studentId: '20230155', career: 'Ingeniería Civil', year: '3er año', email: 'daniel@utm.com', phone: '+506 8888-0000', enrolledCourses: [101, 105] }
];

export const INITIAL_GRADES = [
  // Ana Student Grades
  { id: 1, studentId: 1, courseId: 101, parcial1: 85, parcial2: 90, final: 88, finalGrade: 87.8, status: 'Aprobado' },
  { id: 2, studentId: 1, courseId: 102, parcial1: 75, parcial2: 80, final: 78, finalGrade: 77.7, status: 'Aprobado' },
  { id: 3, studentId: 1, courseId: 103, parcial1: 95, parcial2: 85, final: 90, finalGrade: 89.8, status: 'Aprobado' },
  { id: 4, studentId: 1, courseId: 104, parcial1: 60, parcial2: 68, final: 70, finalGrade: 66.4, status: 'Reprobado' }, // Reprobado para probar colores
  { id: 5, studentId: 1, courseId: 105, parcial1: null, parcial2: null, final: null, finalGrade: null, status: 'Pendiente' },
  
  // Other students
  { id: 6, studentId: 2, courseId: 102, parcial1: 90, parcial2: 92, final: 95, finalGrade: 92.6, status: 'Aprobado' },
  { id: 7, studentId: 2, courseId: 103, parcial1: 80, parcial2: 70, final: 75, finalGrade: 75.0, status: 'Aprobado' },
  { id: 8, studentId: 3, courseId: 103, parcial1: 50, parcial2: 60, final: 55, finalGrade: 55.0, status: 'Reprobado' },
  { id: 9, studentId: 4, courseId: 101, parcial1: 85, parcial2: 85, final: 85, finalGrade: 85.0, status: 'Aprobado' }
];

// Academic History (Kárdex) for Ana Student (past semesters)
export const INITIAL_ACADEMIC_HISTORY = [
  { id: 201, studentId: 1, period: 'I-2025', code: 'MA-1001', course: 'Cálculo I', credits: 4, finalGrade: 95, status: 'Aprobado' },
  { id: 202, studentId: 1, period: 'I-2025', code: 'IC-1100', course: 'Introducción a la Computación', credits: 3, finalGrade: 88, status: 'Aprobado' },
  { id: 203, studentId: 1, period: 'I-2025', code: 'HU-1000', course: 'Seminario de Comunicación', credits: 2, finalGrade: 90, status: 'Aprobado' },
  { id: 204, studentId: 1, period: 'II-2025', code: 'MA-1002', course: 'Física I', credits: 4, finalGrade: 82, status: 'Aprobado' },
  { id: 205, studentId: 1, period: 'II-2025', code: 'IC-2101', course: 'Programación I', credits: 4, finalGrade: 91, status: 'Aprobado' },
  { id: 206, studentId: 1, period: 'II-2025', code: 'IC-2000', course: 'Fundamentos de Redes', credits: 3, finalGrade: 78, status: 'Aprobado' },
  { id: 207, studentId: 1, period: 'II-2025', code: 'HU-2000', course: 'Inglés I', credits: 2, finalGrade: 96, status: 'Aprobado' },
  { id: 208, studentId: 1, period: 'I-2026', code: 'BD-2201', course: 'Bases de Datos I', credits: 3, finalGrade: 85, status: 'Aprobado' }
];

export const INITIAL_PAYMENTS = [
  // Ana Student payments
  { id: 1, studentId: 1, concept: 'Matrícula', amount: 850000, date: '2026-03-15', method: 'Tarjeta', status: 'Pagado' },
  { id: 2, studentId: 1, concept: 'Parcial', amount: 400000, date: '2026-04-15', method: 'Transferencia', status: 'Pagado' },
  { id: 3, studentId: 1, concept: 'Otro', amount: 250000, date: '2026-05-30', method: 'Efectivo', status: 'Pendiente' },
  
  // Other students
  { id: 4, studentId: 2, concept: 'Matrícula', amount: 850000, date: '2026-03-16', method: 'Tarjeta', status: 'Pagado' },
  { id: 5, studentId: 2, concept: 'Parcial', amount: 400000, date: '2026-04-16', method: 'Tarjeta', status: 'Pagado' },
  { id: 6, studentId: 3, concept: 'Matrícula', amount: 850000, date: '2026-03-17', method: 'Transferencia', status: 'Pagado' },
  { id: 7, studentId: 3, concept: 'Parcial', amount: 400000, date: '2026-04-20', method: 'Transferencia', status: 'Pendiente' },
  { id: 8, studentId: 4, concept: 'Matrícula', amount: 850000, date: '2026-03-18', method: 'Efectivo', status: 'Pagado' },
  { id: 9, studentId: 5, concept: 'Matrícula', amount: 850000, date: '2026-03-19', method: 'Transferencia', status: 'Pendiente' }
];

export const INITIAL_ATTENDANCE = [
  // Ana Student attendance for Course 102 (Ingeniería de Software)
  { id: 1, studentId: 1, courseId: 102, date: '2026-06-15', status: 'Presente' },
  { id: 2, studentId: 1, courseId: 102, date: '2026-06-17', status: 'Presente' },
  { id: 3, studentId: 1, courseId: 101, date: '2026-06-15', status: 'Presente' },
  { id: 4, studentId: 1, courseId: 101, date: '2026-06-18', status: 'Ausente' },
  { id: 5, studentId: 1, courseId: 101, date: '2026-06-22', status: 'Justificado' }
];
