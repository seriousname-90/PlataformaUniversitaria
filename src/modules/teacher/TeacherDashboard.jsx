import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { BookOpen, Users, Calendar, Award, Bell, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TeacherDashboard() {
  useDocumentTitle('Docente');
  const { user } = useAuth();
  const { teachers, courses, students } = useData();

  // Find corresponding teacher
  const teacher = teachers.find((t) => t.email === user.email);

  if (!teacher) {
    return (
      <div className="p-6 text-center text-slate-500">
        No se encontraron datos del docente.
      </div>
    );
  }

  // Get courses assigned to teacher
  const assignedCourses = courses.filter((c) => c.teacherId === teacher.id);

  // Total students managed (unique students enrolled in teacher's courses)
  const totalStudentsEnrolled = new Set(
    assignedCourses.flatMap((c) => c.students)
  ).size;

  // Simple day list to simulate upcoming classes
  const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const todayName = daysOfWeek[new Date().getDay()];
  const classesToday = assignedCourses.filter((c) => c.weekday === todayName);

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-md border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight">¡Bienvenido, {teacher.name}!</h2>
          <p className="text-xs md:text-sm text-slate-300 mt-1 font-medium">
            Registro Docente: {teacher.teacherId} • Especialidad: {teacher.specialty}
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-2 rounded-xl text-center">
          <span className="text-[10px] uppercase font-bold text-amber-500 tracking-wider">Período Activo</span>
          <p className="text-sm font-bold mt-0.5">I Semestre 2026</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Total Courses */}
        <Card bodyClassName="flex items-center gap-4">
          <div className="bg-blue-100 text-blue-600 p-3.5 rounded-xl">
            <BookOpen size={24} />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Cursos Asignados</span>
            <span className="text-2xl font-extrabold text-slate-800">{assignedCourses.length}</span>
            <Link to="/teacher/courses" className="text-xs text-blue-600 font-medium block mt-1 hover:underline">
              Gestionar cursos →
            </Link>
          </div>
        </Card>

        {/* Total Students */}
        <Card bodyClassName="flex items-center gap-4">
          <div className="bg-emerald-100 text-emerald-600 p-3.5 rounded-xl">
            <Users size={24} />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Alumnos a Cargo</span>
            <span className="text-2xl font-extrabold text-slate-800">{totalStudentsEnrolled}</span>
            <span className="text-xs text-slate-500 block mt-1">En todos los cursos activos</span>
          </div>
        </Card>

        {/* Class status */}
        <Card bodyClassName="flex items-center gap-4">
          <div className="bg-amber-100 text-amber-600 p-3.5 rounded-xl">
            <Calendar size={24} />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Clases de Hoy</span>
            <span className="text-2xl font-extrabold text-slate-800">{classesToday.length}</span>
            <span className="text-xs text-slate-500 block mt-1">Programadas para hoy</span>
          </div>
        </Card>

      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Schedule */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Clock className="text-blue-600" size={20} />
            Mis Clases de Hoy
          </h3>

          <div className="grid gap-4">
            {classesToday.length > 0 ? (
              classesToday.map((c) => (
                <div
                  key={c.id}
                  className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs flex items-center justify-between"
                >
                  <div>
                    <span className="text-[10px] bg-slate-100 border border-slate-200 text-slate-500 px-2.5 py-0.5 rounded-full font-bold uppercase">
                      {c.code}
                    </span>
                    <h4 className="font-bold text-slate-800 text-sm mt-1.5">{c.name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Sección {c.section || '01'} • Aula {c.classroom} • Estudiantes: {c.students.length}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/teacher/course/${c.id}/attendance`}
                      className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors"
                    >
                      Asistencia
                    </Link>
                    <Link
                      to={`/teacher/course/${c.id}/grades`}
                      className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors"
                    >
                      Calificaciones
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white border border-dashed border-slate-200 p-8 rounded-xl text-center text-slate-500">
                <p className="text-sm font-medium">No tienes lecciones programadas para hoy.</p>
                <Link to="/teacher/courses" className="text-xs text-blue-600 hover:underline mt-1.5 inline-block">
                  Ver todas mis materias
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Notices and Grade Delivery Calendar */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Bell className="text-amber-500" size={20} />
            Fechas de Cierre
          </h3>

          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex gap-3">
              <div className="bg-amber-50 text-amber-600 p-2 h-fit rounded-lg">
                <Award size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Corte de Notas: Parcial I</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  El período límite para ingresar calificaciones del Parcial I expira este viernes.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="bg-blue-50 text-blue-600 p-2 h-fit rounded-lg">
                <Calendar size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Registro de Asistencia Diaria</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Recuerde registrar la asistencia dentro de los primeros 15 minutos de clase.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
