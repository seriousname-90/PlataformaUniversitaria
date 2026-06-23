import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Calendar, Clock, MapPin, User } from 'lucide-react';

export default function Schedule() {
  useDocumentTitle('Estudiante');
  const { user } = useAuth();
  const { students, courses, teachers } = useData();

  const student = students.find((s) => s.email === user.email);

  if (!student) {
    return (
      <div className="p-6 text-center text-slate-500">
        No se encontraron datos del estudiante.
      </div>
    );
  }

  // Get enrolled courses
  const enrolledCourses = courses.filter((c) => student.enrolledCourses.includes(c.id));

  // Weekdays mapping
  const weekdays = [
    { key: 'monday', label: 'Lunes', index: 1 },
    { key: 'tuesday', label: 'Martes', index: 2 },
    { key: 'wednesday', label: 'Miércoles', index: 3 },
    { key: 'thursday', label: 'Jueves', index: 4 },
    { key: 'friday', label: 'Viernes', index: 5 }
  ];

  // Get today's day index (1 = Monday, ..., 5 = Friday, 0/6 = Weekend)
  const currentDayIndex = new Date().getDay();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Mi Horario Semanal</h2>
          <p className="text-xs text-slate-500 mt-1">
            Distribución de cursos matriculados por días y horas de clase.
          </p>
        </div>
        <div className="text-xs bg-slate-100 border border-slate-200 text-slate-600 font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 w-fit">
          <Calendar size={14} className="text-slate-400" />
          <span>Semana Académica Activa</span>
        </div>
      </div>

      {/* Grid Calendario */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {weekdays.map((day) => {
          const coursesForDay = enrolledCourses.filter((c) => c.weekday === day.key);
          const isToday = currentDayIndex === day.index;

          return (
            <div
              key={day.key}
              className={`flex flex-col rounded-2xl border transition-all ${
                isToday
                  ? 'bg-blue-50/50 border-blue-200 ring-2 ring-blue-500/20'
                  : 'bg-white border-slate-100 shadow-xs'
              }`}
            >
              {/* Day Header */}
              <div
                className={`px-4 py-3 rounded-t-2xl border-b font-bold text-center text-sm ${
                  isToday
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-100'
                }`}
              >
                {day.label}
                {isToday && (
                  <span className="block text-[9px] uppercase tracking-wider font-extrabold text-amber-300 mt-0.5">
                    Hoy
                  </span>
                )}
              </div>

              {/* Day Classes */}
              <div className="p-3 flex-grow space-y-3 min-h-[300px]">
                {coursesForDay.length > 0 ? (
                  coursesForDay.map((course) => {
                    const teacher = teachers.find((t) => t.id === course.teacherId);
                    return (
                      <div
                        key={course.id}
                        className="bg-white border border-slate-100 rounded-xl p-3 shadow-xs hover:shadow-sm transition-all text-left"
                      >
                        <span className="text-[9px] font-bold bg-slate-100 border border-slate-200 text-slate-500 px-2 py-0.5 rounded-full uppercase">
                          {course.code}
                        </span>
                        
                        <h4 className="font-bold text-slate-800 text-xs mt-1.5 leading-snug truncate-2-lines">
                          {course.name}
                        </h4>

                        <div className="mt-3 space-y-1.5 text-[11px] text-slate-500 font-medium">
                          <div className="flex items-center gap-1.5">
                            <Clock size={12} className="text-slate-400 shrink-0" />
                            <span>{course.time}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin size={12} className="text-slate-400 shrink-0" />
                            <span>Aula: {course.classroom}</span>
                          </div>
                          {teacher && (
                            <div className="flex items-center gap-1.5">
                              <User size={12} className="text-slate-400 shrink-0" />
                              <span className="truncate">{teacher.name}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="h-full flex items-center justify-center py-12 text-slate-300 text-center">
                    <span className="text-xs font-semibold uppercase tracking-wider">Libre</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
