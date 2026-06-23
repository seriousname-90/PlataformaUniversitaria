import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Table } from '../../components/shared/Table';
import { Button } from '../../components/shared/Button';
import { Link } from 'react-router-dom';
import { Calendar, Users, Award, BookOpen } from 'lucide-react';

export default function CourseManagement() {
  useDocumentTitle('Docente');
  const { user } = useAuth();
  const { teachers, courses } = useData();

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

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Mis Materias Asignadas</h2>
        <p className="text-xs text-slate-500 mt-1">
          Gestiona las listas de alumnos, asistencia y calificaciones de tus cursos.
        </p>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assignedCourses.length > 0 ? (
          assignedCourses.map((c) => (
            <Card
              key={c.id}
              title={c.name}
              subtitle={`Código: ${c.code} • Créditos: ${c.credits}`}
              actions={
                <span className="text-[10px] font-bold bg-slate-100 border border-slate-200 text-slate-600 px-2 py-0.5 rounded-full uppercase">
                  Grupo 01
                </span>
              }
            >
              <div className="space-y-4">
                {/* Course Metadata */}
                <div className="grid grid-cols-2 gap-4 text-xs text-slate-600 font-medium py-2 border-b border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={15} className="text-slate-400" />
                    <span>{c.schedule}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users size={15} className="text-slate-400" />
                    <span>{c.students.length} estudiantes</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <Link to={`/teacher/course/${c.id}/attendance`} className="flex-1">
                    <Button variant="secondary" size="sm" className="w-full">
                      Asistencia
                    </Button>
                  </Link>
                  <Link to={`/teacher/course/${c.id}/grades`} className="flex-1">
                    <Button variant="primary" size="sm" className="w-full">
                      Calificaciones
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="md:col-span-2 text-center py-12 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
            <BookOpen size={36} className="text-slate-300 mx-auto mb-2" />
            <p className="text-sm text-slate-500 font-medium">No tienes cursos asignados en el período lectivo actual.</p>
          </div>
        )}
      </div>

    </div>
  );
}
