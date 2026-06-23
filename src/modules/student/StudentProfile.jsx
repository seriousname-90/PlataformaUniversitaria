import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { User, Mail, Phone, Book, Calendar, Shield } from 'lucide-react';

export default function StudentProfile() {
  useDocumentTitle('Estudiante');
  const { user } = useAuth();
  const { students } = useData();

  const student = students.find((s) => s.email === user.email);

  if (!student) {
    return (
      <div className="p-6 text-center text-slate-500">
        No se encontraron datos del estudiante.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Header title */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Mi Perfil Académico</h2>
        <p className="text-xs text-slate-500 mt-1">
          Información general e institucional del estudiante matriculado.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Card Summary */}
        <Card className="lg:col-span-1" bodyClassName="flex flex-col items-center text-center p-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-3xl font-extrabold shadow-md mb-4 border-4 border-slate-100">
            {student.name.charAt(0)}
          </div>
          <h3 className="text-lg font-bold text-slate-800">{student.name}</h3>
          <p className="text-xs bg-slate-100 border border-slate-200 text-slate-500 font-semibold px-2.5 py-0.5 rounded-full mt-2">
            Carné: {student.studentId}
          </p>
          <div className="w-full border-t border-slate-100 mt-6 pt-6 text-left space-y-4">
            <div className="flex items-center gap-3 text-slate-600">
              <Book size={18} className="text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Carrera</span>
                <span className="text-sm font-semibold text-slate-700">{student.career}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Calendar size={18} className="text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Nivel Académico</span>
                <span className="text-sm font-semibold text-slate-700">{student.year}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Shield size={18} className="text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Estado Matrícula</span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md">
                  Activo
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Detailed Information */}
        <Card className="lg:col-span-2" title="Detalles del Alumno">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Nombre Completo
              </label>
              <div className="flex items-center gap-2.5 text-slate-700 bg-slate-50 border border-slate-100 px-3 py-2 rounded-lg">
                <User size={16} className="text-slate-400" />
                <span className="text-sm font-semibold">{student.name}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Carné Estudiantil
              </label>
              <div className="text-slate-700 bg-slate-50 border border-slate-100 px-3 py-2 rounded-lg text-sm font-semibold">
                {student.studentId}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Correo Electrónico
              </label>
              <div className="flex items-center gap-2.5 text-slate-700 bg-slate-50 border border-slate-100 px-3 py-2 rounded-lg">
                <Mail size={16} className="text-slate-400" />
                <span className="text-sm font-semibold">{student.email}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Teléfono de Contacto
              </label>
              <div className="flex items-center gap-2.5 text-slate-700 bg-slate-50 border border-slate-100 px-3 py-2 rounded-lg">
                <Phone size={16} className="text-slate-400" />
                <span className="text-sm font-semibold">{student.phone}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Universidad
              </label>
              <div className="text-slate-700 bg-slate-50 border border-slate-100 px-3 py-2 rounded-lg text-sm font-semibold">
                Universidad Tecnológica La Mejor (UTM)
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Campus
              </label>
              <div className="text-slate-700 bg-slate-50 border border-slate-100 px-3 py-2 rounded-lg text-sm font-semibold">
                Sede Central, San José
              </div>
            </div>

          </div>
        </Card>

      </div>

    </div>
  );
}
