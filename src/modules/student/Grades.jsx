import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Table } from '../../components/shared/Table';
import { Award, BookOpen, AwardIcon } from 'lucide-react';

export default function Grades() {
  useDocumentTitle('Estudiante');
  const { user } = useAuth();
  const { students, courses, grades } = useData();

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

  // Get student grades
  const studentGrades = grades.filter((g) => g.studentId === student.id);

  // Map courses to their grades
  const courseGradesData = enrolledCourses.map((course) => {
    const gradeInfo = studentGrades.find((g) => g.courseId === course.id) || {
      parcial1: null,
      parcial2: null,
      final: null,
      finalGrade: null,
      status: 'Pendiente'
    };
    return {
      id: course.id,
      code: course.code,
      name: course.name,
      credits: course.credits,
      ...gradeInfo
    };
  });

  // Calculate current semester average (only count courses with grades entered, or simple average)
  const gradedCourses = courseGradesData.filter(c => c.status !== 'Pendiente' && typeof c.finalGrade === 'number');
  const semesterAverage = gradedCourses.length > 0
    ? Math.round((gradedCourses.reduce((sum, c) => sum + c.finalGrade, 0) / gradedCourses.length) * 10) / 10
    : 0;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Mis Calificaciones</h2>
          <p className="text-xs text-slate-500 mt-1">
            Notas de evaluaciones parciales y nota final del Semestre Activo.
          </p>
        </div>

        {/* GPA Summary widget */}
        <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex items-center gap-3">
          <div className="bg-amber-100 text-amber-600 p-2.5 rounded-xl">
            <Award size={22} className="stroke-[2.5]" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Promedio General</span>
            <span className="text-xl font-extrabold text-slate-800">
              {semesterAverage > 0 ? semesterAverage : 'N/A'}
            </span>
          </div>
        </div>
      </div>

      {/* Grades Table */}
      <Card title="Calificaciones del Período I Semestre 2026">
        <Table
          headers={['Código', 'Curso', 'Créditos', 'Parcial 1 (30%)', 'Parcial 2 (30%)', 'Examen Final (40%)', 'Nota Final', 'Estado']}
          data={courseGradesData}
          pagination={false}
          emptyMessage="No hay cursos matriculados para mostrar calificaciones."
          renderRow={(row) => (
            <tr key={row.id} className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-xs text-slate-500">{row.code}</td>
              <td className="px-6 py-4 font-semibold text-slate-800">{row.name}</td>
              <td className="px-6 py-4 text-center font-medium text-slate-700">{row.credits || '-'}</td>
              <td className="px-6 py-4 text-center font-medium">{row.parcial1 ?? '-'}</td>
              <td className="px-6 py-4 text-center font-medium">{row.parcial2 ?? '-'}</td>
              <td className="px-6 py-4 text-center font-medium">{row.final ?? '-'}</td>
              <td className="px-6 py-4 text-center font-bold text-slate-800">
                {row.finalGrade !== null && row.finalGrade !== undefined ? row.finalGrade.toFixed(1) : '-'}
              </td>
              <td className="px-6 py-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ${
                  row.status === 'Aprobado'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    : row.status === 'Reprobado'
                    ? 'bg-rose-50 text-rose-700 border border-rose-100'
                    : 'bg-slate-100 text-slate-500 border border-slate-200'
                }`}>
                  {row.status}
                </span>
              </td>
            </tr>
          )}
        />
      </Card>

      {/* Note about Grading weights */}
      <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl text-xs text-slate-500 flex items-start gap-2 max-w-2xl">
        <BookOpen size={16} className="text-slate-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-slate-700 block mb-0.5">Nota sobre la ponderación:</span>
          <span>Las asignaturas se evalúan con dos exámenes parciales del 30% cada uno y un examen final del 40%. La nota mínima de aprobación es de 70.0.</span>
        </div>
      </div>

    </div>
  );
}
