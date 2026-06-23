import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Table } from '../../components/shared/Table';
import { Button } from '../../components/shared/Button';
import { Toast } from '../../components/shared/Toast';
import { ArrowLeft, Calendar, Save, Check, X, AlertCircle } from 'lucide-react';

export default function Attendance() {
  useDocumentTitle('Docente');
  const { courseId } = useParams();
  const { courses, students, attendance, saveAttendanceList } = useData();

  const course = courses.find((c) => c.id === parseInt(courseId));
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [records, setRecords] = useState([]);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [saving, setSaving] = useState(false);

  // Load students and their attendance records for the selected course and date
  useEffect(() => {
    if (!course) return;

    // Filter students enrolled in this course
    const courseStudents = students.filter((s) => course.students.includes(s.id));

    // Get recorded attendance entries for this course and date
    const dateAttendance = attendance.filter(
      (a) => a.courseId === course.id && a.date === selectedDate
    );

    // Initialize attendance record state
    const initialRecords = courseStudents.map((s) => {
      const existingRecord = dateAttendance.find((a) => a.studentId === s.id);
      return {
        studentId: s.id,
        name: s.name,
        studentIdCode: s.studentId,
        status: existingRecord ? existingRecord.status : 'Presente' // Default status is Presente
      };
    });

    setRecords(initialRecords);
  }, [courseId, selectedDate, courses, students, attendance]);

  if (!course) {
    return (
      <div className="p-6 text-center text-rose-600 font-bold">
        Curso no encontrado o no autorizado.
      </div>
    );
  }

  const handleStatusChange = (studentId, newStatus) => {
    setRecords((prev) =>
      prev.map((r) => (r.studentId === studentId ? { ...r, status: newStatus } : r))
    );
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      saveAttendanceList(course.id, selectedDate, records);
      setSaving(false);
      setToast({
        show: true,
        message: 'Registro de asistencia guardado correctamente.',
        type: 'success'
      });
    }, 700);
  };

  return (
    <div className="space-y-6">
      
      {/* Back button and title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/teacher/courses"
            className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 transition-colors"
          >
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Registro de Asistencia</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {course.name} ({course.code})
            </p>
          </div>
        </div>

        {/* Date picker */}
        <div className="flex items-center gap-2 bg-white border border-slate-100 px-3 py-1.5 rounded-xl shadow-xs w-fit">
          <Calendar size={15} className="text-slate-400" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="text-xs font-semibold text-slate-700 outline-none cursor-pointer bg-transparent"
          />
        </div>
      </div>

      {/* Attendance Sheet */}
      <Card
        title={`Lista de Estudiantes - Grupo 01`}
        subtitle={`Fecha seleccionada: ${selectedDate}`}
        actions={
          <Button
            variant="success"
            size="sm"
            loading={saving}
            onClick={handleSave}
            className="text-xs py-1.5 font-bold"
          >
            <Save size={14} className="mr-1" />
            Guardar Asistencia
          </Button>
        }
      >
        <Table
          headers={['Carné', 'Nombre Completo', 'Presente', 'Ausente', 'Justificado']}
          data={records}
          pagination={false}
          emptyMessage="No hay estudiantes registrados en este curso."
          renderRow={(row) => (
            <tr key={row.studentId} className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-xs text-slate-500">{row.studentIdCode}</td>
              <td className="px-6 py-4 font-semibold text-slate-800">{row.name}</td>
              
              {/* Radio buttons for Presente */}
              <td className="px-6 py-4">
                <button
                  type="button"
                  onClick={() => handleStatusChange(row.studentId, 'Presente')}
                  className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                    row.status === 'Presente'
                      ? 'bg-emerald-500 border-emerald-500 text-white font-bold'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-transparent'
                  }`}
                >
                  <Check size={12} strokeWidth={3} />
                </button>
              </td>

              {/* Radio buttons for Ausente */}
              <td className="px-6 py-4">
                <button
                  type="button"
                  onClick={() => handleStatusChange(row.studentId, 'Ausente')}
                  className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                    row.status === 'Ausente'
                      ? 'bg-rose-500 border-rose-500 text-white font-bold'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-transparent'
                  }`}
                >
                  <X size={12} strokeWidth={3} />
                </button>
              </td>

              {/* Radio buttons for Justificado */}
              <td className="px-6 py-4">
                <button
                  type="button"
                  onClick={() => handleStatusChange(row.studentId, 'Justificado')}
                  className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                    row.status === 'Justificado'
                      ? 'bg-amber-500 border-amber-500 text-white font-bold'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-transparent'
                  }`}
                >
                  <AlertCircle size={12} strokeWidth={3} />
                </button>
              </td>
            </tr>
          )}
        />
      </Card>

      {/* Toast Alert */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

    </div>
  );
}
