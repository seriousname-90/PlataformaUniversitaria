import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Table } from '../../components/shared/Table';
import { Button } from '../../components/shared/Button';
import { Toast } from '../../components/shared/Toast';
import { BookOpen, PlusCircle, Trash2, CheckCircle } from 'lucide-react';

export default function Enrollment() {
  useDocumentTitle('Estudiante');
  const { user } = useAuth();
  const { students, courses, enrollCourse, unenrollCourse } = useData();

  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [loadingId, setLoadingId] = useState(null);

  const student = students.find((s) => s.email === user.email);

  if (!student) {
    return (
      <div className="p-6 text-center text-slate-500">
        No se encontraron datos del estudiante.
      </div>
    );
  }

  // Enrolled courses
  const enrolledCourses = courses.filter((c) => student.enrolledCourses.includes(c.id));

  // Available courses (not enrolled yet)
  const availableCourses = courses.filter((c) => !student.enrolledCourses.includes(c.id));

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  const handleEnroll = (courseId, courseName) => {
    setLoadingId(courseId);
    setTimeout(() => {
      const res = enrollCourse(student.id, courseId);
      setLoadingId(null);
      if (res.success) {
        showToast(`Te has matriculado en: ${courseName} con éxito.`, 'success');
      } else {
        showToast(res.message, 'error');
      }
    }, 600);
  };

  const handleUnenroll = (courseId, courseName) => {
    setLoadingId(courseId);
    setTimeout(() => {
      const res = unenrollCourse(student.id, courseId);
      setLoadingId(null);
      if (res.success) {
        showToast(`Has desmatriculado: ${courseName} con éxito.`, 'info');
      } else {
        showToast(res.message, 'error');
      }
    }, 600);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Proceso de Matrícula</h2>
        <p className="text-xs text-slate-500 mt-1">
          Inscribe las asignaturas disponibles para el Semestre I-2026.
        </p>
      </div>

      {/* Enrolled Courses */}
      <Card
        title="Mis Cursos Matriculados"
        subtitle={`Total créditos: ${enrolledCourses.reduce((sum, c) => sum + c.credits, 0)}`}
        actions={
          <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-lg flex items-center gap-1">
            <CheckCircle size={14} /> Matriculados
          </span>
        }
      >
        <Table
          headers={['Código', 'Curso', 'Créditos', 'Horario', 'Aula', 'Acción']}
          data={enrolledCourses}
          pagination={false}
          emptyMessage="No tienes cursos matriculados actualmente."
          renderRow={(course) => (
            <tr key={course.id} className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-xs text-slate-600">{course.code}</td>
              <td className="px-6 py-4 font-semibold text-slate-800">{course.name}</td>
              <td className="px-6 py-4">{course.credits}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{course.schedule}</td>
              <td className="px-6 py-4 text-xs text-slate-600 font-semibold">{course.classroom}</td>
              <td className="px-6 py-4">
                <Button
                  variant="danger"
                  size="sm"
                  loading={loadingId === course.id}
                  onClick={() => handleUnenroll(course.id, course.name)}
                  className="px-2.5 py-1 text-xs"
                >
                  <Trash2 size={13} className="mr-1" />
                  Retirar
                </Button>
              </td>
            </tr>
          )}
        />
      </Card>

      {/* Available Courses */}
      <Card title="Cursos Disponibles para Inscribir">
        <Table
          headers={['Código', 'Curso', 'Créditos', 'Horario', 'Cupo Disp.', 'Acción']}
          data={availableCourses}
          itemsPerPage={5}
          emptyMessage="No hay más cursos disponibles para matricular."
          renderRow={(course) => (
            <tr key={course.id} className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-xs text-slate-600">{course.code}</td>
              <td className="px-6 py-4 font-semibold text-slate-800">{course.name}</td>
              <td className="px-6 py-4">{course.credits}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{course.schedule}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                  course.available > 5
                    ? 'bg-emerald-50 text-emerald-700'
                    : course.available > 0
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-rose-50 text-rose-700'
                }`}>
                  {course.available} / 30
                </span>
              </td>
              <td className="px-6 py-4">
                <Button
                  variant="primary"
                  size="sm"
                  loading={loadingId === course.id}
                  disabled={course.available <= 0}
                  onClick={() => handleEnroll(course.id, course.name)}
                  className="px-2.5 py-1 text-xs"
                >
                  <PlusCircle size={13} className="mr-1" />
                  Matricular
                </Button>
              </td>
            </tr>
          )}
        />
      </Card>

      {/* Toast feedback */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

    </div>
  );
}
