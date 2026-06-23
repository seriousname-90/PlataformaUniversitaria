import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Table } from '../../components/shared/Table';
import { Button } from '../../components/shared/Button';
import { Toast } from '../../components/shared/Toast';
import { ArrowLeft, Save, HelpCircle, Award } from 'lucide-react';

export default function GradeManager() {
  useDocumentTitle('Docente');
  const { courseId } = useParams();
  const { courses, students, grades, saveStudentGrade } = useData();

  const course = courses.find((c) => c.id === parseInt(courseId));
  
  const [localGrades, setLocalGrades] = useState([]);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [saving, setSaving] = useState(false);

  // Load students and their grades
  useEffect(() => {
    if (!course) return;

    // Filter students enrolled in this course
    const courseStudents = students.filter((s) => course.students.includes(s.id));

    // Get current grades
    const initialLocalGrades = courseStudents.map((student) => {
      const studentGrade = grades.find(
        (g) => g.studentId === student.id && g.courseId === course.id
      ) || {
        parcial1: 0,
        parcial2: 0,
        final: 0
      };

      const p1 = studentGrade.parcial1 || 0;
      const p2 = studentGrade.parcial2 || 0;
      const fin = studentGrade.final || 0;
      const finalGrade = Math.round((p1 * 0.3 + p2 * 0.3 + fin * 0.4) * 10) / 10;
      const status = finalGrade >= 70 ? 'Aprobado' : 'Reprobado';

      return {
        studentId: student.id,
        name: student.name,
        studentIdCode: student.studentId,
        parcial1: p1,
        parcial2: p2,
        final: fin,
        finalGrade,
        status
      };
    });

    setLocalGrades(initialLocalGrades);
  }, [courseId, course, students, grades]);

  if (!course) {
    return (
      <div className="p-6 text-center text-rose-600 font-bold">
        Curso no encontrado o no autorizado.
      </div>
    );
  }

  const handleGradeChange = (studentId, field, value) => {
    // Parse value to float/int
    let numValue = parseFloat(value);
    if (isNaN(numValue)) numValue = 0;
    if (numValue < 0) numValue = 0;
    if (numValue > 100) numValue = 100;

    setLocalGrades((prev) =>
      prev.map((item) => {
        if (item.studentId === studentId) {
          const updated = { ...item, [field]: numValue };
          // Recalculate average
          const p1 = updated.parcial1;
          const p2 = updated.parcial2;
          const fin = updated.final;
          updated.finalGrade = Math.round((p1 * 0.3 + p2 * 0.3 + fin * 0.4) * 10) / 10;
          updated.status = updated.finalGrade >= 70 ? 'Aprobado' : 'Reprobado';
          return updated;
        }
        return item;
      })
    );
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      localGrades.forEach((g) => {
        saveStudentGrade(g.studentId, course.id, g.parcial1, g.parcial2, g.final);
      });
      setSaving(false);
      setToast({
        show: true,
        message: 'Calificaciones actualizadas y guardadas con éxito.',
        type: 'success'
      });
    }, 800);
  };

  return (
    <div className="space-y-6">
      
      {/* Back button and header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/teacher/courses"
            className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 transition-colors"
          >
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Registro de Calificaciones</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {course.name} ({course.code})
            </p>
          </div>
        </div>
      </div>

      {/* Grade entry grid */}
      <Card
        title="Notas de Alumnos"
        subtitle="Los cambios modifican los promedios en tiempo real."
        actions={
          <Button
            variant="success"
            size="sm"
            loading={saving}
            onClick={handleSave}
            className="text-xs py-1.5 font-bold"
          >
            <Save size={14} className="mr-1" />
            Guardar Calificaciones
          </Button>
        }
      >
        {/* Table layout */}
        <Table
          headers={[
            'Carné',
            'Nombre Completo',
            'Parcial I (30%)',
            'Parcial II (30%)',
            'Examen Final (40%)',
            'Nota Final',
            'Estado'
          ]}
          data={localGrades}
          pagination={false}
          emptyMessage="No hay estudiantes inscritos en este curso."
          renderRow={(row) => (
            <tr key={row.studentId} className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-xs text-slate-500">{row.studentIdCode}</td>
              <td className="px-6 py-4 font-semibold text-slate-850">{row.name}</td>
              
              {/* Parcial 1 Input */}
              <td className="px-6 py-4">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={row.parcial1 || ''}
                  onChange={(e) => handleGradeChange(row.studentId, 'parcial1', e.target.value)}
                  className="w-20 bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-sm font-semibold text-center focus:bg-white focus:border-blue-500 outline-none"
                />
              </td>

              {/* Parcial 2 Input */}
              <td className="px-6 py-4">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={row.parcial2 || ''}
                  onChange={(e) => handleGradeChange(row.studentId, 'parcial2', e.target.value)}
                  className="w-20 bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-sm font-semibold text-center focus:bg-white focus:border-blue-500 outline-none"
                />
              </td>

              {/* Final Input */}
              <td className="px-6 py-4">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={row.final || ''}
                  onChange={(e) => handleGradeChange(row.studentId, 'final', e.target.value)}
                  className="w-20 bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-sm font-semibold text-center focus:bg-white focus:border-blue-500 outline-none"
                />
              </td>

              {/* Auto calculated Final Grade */}
              <td className="px-6 py-4 font-extrabold text-slate-800 text-sm">
                {row.finalGrade}
              </td>

              {/* Status approval highlight */}
              <td className="px-6 py-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ${
                  row.status === 'Aprobado'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    : 'bg-rose-50 text-rose-700 border border-rose-100'
                }`}>
                  {row.status}
                </span>
              </td>
            </tr>
          )}
        />
      </Card>

      {/* Grade breakdown widget */}
      <div className="bg-blue-50 border border-blue-150 p-4 rounded-xl text-xs text-blue-800 flex items-start gap-2.5 max-w-2xl shadow-xs">
        <Award size={18} className="text-blue-500 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block mb-0.5">Fórmula de Ponderación Oficial:</span>
          <span>(Parcial I × 30%) + (Parcial II × 30%) + (Examen Final × 40%) = Nota Final. Nota aprobatoria mínima: 70.</span>
        </div>
      </div>

      {/* Toast popup */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

    </div>
  );
}
