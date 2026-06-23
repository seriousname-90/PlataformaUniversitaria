import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Table } from '../../components/shared/Table';
import { BookOpen, GraduationCap, Clipboard } from 'lucide-react';

export default function AcademicHistory() {
  useDocumentTitle('Estudiante');
  const { user } = useAuth();
  const { students, academicHistory } = useData();

  const student = students.find((s) => s.email === user.email);

  if (!student) {
    return (
      <div className="p-6 text-center text-slate-500">
        No se encontraron datos del estudiante.
      </div>
    );
  }

  // Get student academic history records
  const historyRecords = academicHistory.filter((h) => h.studentId === student.id);

  // Math calculations
  const approvedRecords = historyRecords.filter((h) => h.status === 'Aprobado');
  const totalCredits = approvedRecords.reduce((sum, r) => sum + r.credits, 0);

  const cumulativeGpa = historyRecords.length > 0
    ? Math.round((historyRecords.reduce((sum, r) => sum + r.finalGrade, 0) / historyRecords.length) * 10) / 10
    : 0;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Historial Académico (Kárdex)</h2>
          <p className="text-xs text-slate-500 mt-1">
            Registro consolidado de asignaturas aprobadas en ciclos anteriores.
          </p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-4">
          <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl shadow-sm flex items-center gap-3">
            <div className="bg-blue-100 text-blue-600 p-2 h-fit rounded-xl">
              <BookOpen size={18} />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Créditos Aprobados</span>
              <span className="text-base font-extrabold text-slate-800">{totalCredits}</span>
            </div>
          </div>

          <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl shadow-sm flex items-center gap-3">
            <div className="bg-amber-100 text-amber-600 p-2 h-fit rounded-xl">
              <GraduationCap size={18} />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Promedio Histórico</span>
              <span className="text-base font-extrabold text-slate-800">
                {cumulativeGpa > 0 ? cumulativeGpa : 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* History Records Table */}
      <Card title="Asignaturas Cursadas">
        <Table
          headers={['Código', 'Curso', 'Período Académico', 'Créditos', 'Nota Final', 'Estado']}
          data={historyRecords}
          pagination={true}
          itemsPerPage={8}
          emptyMessage="No se registran antecedentes académicos para este estudiante."
          renderRow={(row) => (
            <tr key={row.id} className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-xs text-slate-500">{row.code}</td>
              <td className="px-6 py-4 font-semibold text-slate-800">{row.course}</td>
              <td className="px-6 py-4 text-xs font-semibold text-slate-500">{row.period}</td>
              <td className="px-6 py-4 text-sm text-slate-600">{row.credits}</td>
              <td className="px-6 py-4 font-bold text-slate-700">{row.finalGrade}</td>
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

    </div>
  );
}
